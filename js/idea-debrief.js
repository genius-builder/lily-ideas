/**
 * Idea debrief — reuses debrief-panel.css, debrief-format.js, debrief-chat.
 * Thread IDs persist in Supabase (idea_debriefs) keyed by idea_slug + day_date.
 */
(function(global) {
  'use strict';

  var JACKIE_BOT_ID = '1477895765698547844';
  var POLL_MS = 3000;
  var LENSES = [
    { id: 'jackie', name: 'Jackie', title: 'Career Guardian Angel' },
    { id: 'mira', name: 'Mira Murati', title: 'CEO, Thinking Machines Lab' },
    { id: 'cat', name: 'Cat Wu', title: 'Head of Product, Claude Code' }
  ];
  var MONTHS = ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];

  var config = {};
  var threadId = null;
  var messages = [];
  var lastMessageId = null;
  var pollInterval = null;
  var activeLens = 'jackie';
  var waitingForReply = false;
  var pendingUserMessage = null;
  var pendingUserAttachments = null;
  var showingLensPicker = false;

  function escHtml(s) {
    return (global.DebriefFormat && DebriefFormat.escHtml(s)) || s;
  }

  function formatContent(raw) {
    return (global.DebriefFormat && DebriefFormat.formatContent(raw)) || escHtml(raw);
  }

  function authHeaders() {
    var h = { 'Content-Type': 'application/json' };
    if (typeof SUPABASE_ANON_KEY !== 'undefined') {
      h.apikey = SUPABASE_ANON_KEY;
      h.Authorization = 'Bearer ' + SUPABASE_ANON_KEY;
    }
    return h;
  }

  function parseJsonResponse(r) {
    return r.json().then(function(data) {
      if (!r.ok && !data.error) {
        data.error = data.message || ('HTTP ' + r.status);
      }
      return data;
    });
  }

  function localTodayIso() {
    var n = new Date();
    return n.getFullYear() + '-' +
      String(n.getMonth() + 1).padStart(2, '0') + '-' +
      String(n.getDate()).padStart(2, '0');
  }

  function parseDebriefDate() {
    var p = new URLSearchParams(window.location.search).get('date');
    if (p && /^\d{4}-\d{2}-\d{2}$/.test(p)) return p;
    return localTodayIso();
  }

  function fmtShortDate(iso) {
    var parts = iso.split('-');
    var d = new Date(+parts[0], +parts[1] - 1, +parts[2]);
    return MONTHS[d.getMonth()] + ' ' + d.getDate() + ', ' + d.getFullYear();
  }

  function shiftIsoDate(iso, delta) {
    var parts = iso.split('-');
    var d = new Date(+parts[0], +parts[1] - 1, +parts[2]);
    d.setDate(d.getDate() + delta);
    return d.getFullYear() + '-' +
      String(d.getMonth() + 1).padStart(2, '0') + '-' +
      String(d.getDate()).padStart(2, '0');
  }

  function setUrlDate(iso) {
    var url = new URL(window.location.href);
    url.searchParams.set('date', iso);
    window.history.replaceState({}, '', url);
  }

  function updateDateDisplay() {
    var label = document.getElementById('debrief-date-label');
    var next = document.getElementById('debrief-date-next');
    if (label) {
      var suffix = config.date === localTodayIso() ? ' · today' : '';
      label.textContent = fmtShortDate(config.date) + suffix;
    }
    if (next) next.disabled = config.date >= localTodayIso();
  }

  function storageSlug() {
    return 'idea:' + config.slug;
  }

  function loadThreadId() {
    if (typeof supaRest === 'undefined') return Promise.resolve(null);
    return supaRest.get('warroom_company_debriefs', {
      company_slug: 'eq.' + storageSlug(),
      day_date: 'eq.' + config.date,
      select: 'debrief_thread_id,lens'
    }).then(function(rows) {
      var row = rows && rows[0];
      global._ideaDebriefThreadId = row ? row.debrief_thread_id : null;
      if (row && row.lens) activeLens = row.lens;
      var lensEl = document.getElementById('lens-name-display');
      if (lensEl) {
        lensEl.textContent = (LENSES.find(function(l) { return l.id === activeLens; }) || LENSES[0]).name;
      }
      updateDateDisplay();
      return global._ideaDebriefThreadId;
    }).catch(function() {
      global._ideaDebriefThreadId = null;
      return null;
    });
  }

  function clearStoredThread() {
    global._ideaDebriefThreadId = null;
    threadId = null;
    if (typeof supaRest !== 'undefined') {
      supaRest.patch('warroom_company_debriefs', {
        company_slug: storageSlug(),
        day_date: config.date
      }, { debrief_thread_id: null }).catch(function() {});
    }
  }

  function resetSessionState() {
    stopPolling();
    messages = [];
    lastMessageId = null;
    pendingUserMessage = null;
    pendingUserAttachments = null;
    waitingForReply = false;
  }

  function connectOrCreateThread() {
    return loadThreadId().then(function(id) {
      if (id) {
        threadId = id;
        connectThread();
      } else {
        createThread();
      }
    });
  }

  function shiftDebriefDate(delta) {
    var next = shiftIsoDate(config.date, delta);
    if (delta > 0 && next > localTodayIso()) return;
    config.date = next;
    setUrlDate(next);
    updateDateDisplay();
    resetSessionState();
    var container = document.getElementById('debrief-messages');
    if (container) {
      container.innerHTML = '<div class="debrief-creating">Loading debrief...</div>';
    }
    document.getElementById('debrief-send-btn').disabled = true;
    setStatus('');
    connectOrCreateThread();
  }

  function injectPanel() {
    if (document.getElementById('debrief-panel')) return;

    var page = document.querySelector('.page');
    if (!page) return;

    var wrap = document.getElementById('page-wrap');
    if (!wrap) {
      wrap = document.createElement('div');
      wrap.id = 'page-wrap';
      wrap.className = 'page-wrap';
      page.parentNode.insertBefore(wrap, page);
      wrap.appendChild(page);
    }

    var panel = document.createElement('div');
    panel.className = 'debrief-panel';
    panel.id = 'debrief-panel';
    panel.style.display = 'none';
    panel.innerHTML =
      '<div class="debrief-resize" id="debrief-resize"></div>' +
      '<div class="debrief-header">' +
        '<div class="debrief-header-left">' +
          '<h3>Debrief</h3>' +
          '<span class="debrief-date-nav" id="debrief-date-nav">' +
            '<button type="button" class="debrief-date-btn" id="debrief-date-prev" aria-label="Previous day">&#9664;</button>' +
            '<span class="debrief-date-label" id="debrief-date-label"></span>' +
            '<button type="button" class="debrief-date-btn" id="debrief-date-next" aria-label="Next day">&#9654;</button>' +
          '</span>' +
          '<span class="debrief-connected" id="debrief-status"></span>' +
        '</div>' +
        '<button type="button" class="debrief-close" aria-label="Close debrief">&times;</button>' +
      '</div>' +
      '<div class="debrief-messages" id="debrief-messages">' +
        '<div class="debrief-empty">Talk through this idea with the team. @Bill @Lucy @Andrej to pull them in.</div>' +
      '</div>' +
      '<div class="debrief-input-card">' +
        '<div class="debrief-input-inner">' +
          '<div class="debrief-attach-preview" id="debrief-attach-preview"></div>' +
          '<textarea class="debrief-textarea" id="debrief-input" placeholder="Message Jackie… @Bill @Lucy @Andrej" rows="1"></textarea>' +
          '<div class="debrief-input-bar">' +
            '<div class="debrief-lens-picker" id="debrief-lens-picker">' +
              '<button type="button" class="debrief-lens-btn" id="debrief-lens-btn">' +
                '<span class="lens-name" id="lens-name-display">Jackie</span>' +
                '<span style="font-size:9px">&#9662;</span>' +
              '</button>' +
              '<div class="debrief-lens-menu" id="debrief-lens-menu" style="display:none"></div>' +
            '</div>' +
            '<div style="flex:1"></div>' +
            '<button type="button" class="debrief-send" id="debrief-send-btn" disabled>&#9654;</button>' +
          '</div>' +
        '</div>' +
      '</div>';

    wrap.appendChild(panel);

    panel.querySelector('.debrief-close').addEventListener('click', function() {
      toggle(false);
    });
    document.getElementById('debrief-date-prev').addEventListener('click', function() {
      shiftDebriefDate(-1);
    });
    document.getElementById('debrief-date-next').addEventListener('click', function() {
      shiftDebriefDate(1);
    });
    document.getElementById('debrief-lens-btn').addEventListener('click', toggleLensPicker);
    document.getElementById('debrief-send-btn').addEventListener('click', sendMessage);
    document.getElementById('debrief-input').addEventListener('keydown', function(e) {
      if (e.key === 'Enter' && !e.shiftKey) {
        e.preventDefault();
        sendMessage();
      }
    });
    document.getElementById('debrief-input').addEventListener('input', function(e) {
      e.target.style.height = 'auto';
      e.target.style.height = Math.min(e.target.scrollHeight, 200) + 'px';
      updateSendEnabled();
    });

    if (global.DebriefAttach) {
      DebriefAttach.wireAttachUi({ escHtml: escHtml, onChange: updateSendEnabled });
    }

    if (global.DebriefResize) DebriefResize.setup();
    renderLensMenu();
    updateDateDisplay();
  }

  function updateSendEnabled() {
    var btn = document.getElementById('debrief-send-btn');
    if (!btn) return;
    if (!threadId) {
      btn.disabled = true;
      return;
    }
    var input = document.getElementById('debrief-input');
    var text = input ? input.value.trim() : '';
    var hasAttach = global.DebriefAttach && DebriefAttach.getPending();
    btn.disabled = !(text || hasAttach);
  }

  function renderAttachmentHtml(attachments) {
    if (!attachments || !attachments.length || !global.DebriefAttach) return '';
    return DebriefAttach.renderAttachmentImages(attachments, escHtml);
  }

  function setStatus(text) {
    var el = document.getElementById('debrief-status');
    if (el) el.textContent = text;
  }

  function flashPartsSent(parts) {
    if (!parts || parts <= 1) return;
    var el = document.getElementById('debrief-status');
    if (!el) return;
    var suffix = el.textContent || 'connected';
    el.textContent = 'sent as ' + parts + ' parts · ' + suffix;
    setTimeout(function() { setStatus('connected'); }, 4000);
  }

  function isThreadGone(data) {
    return data && (data.status === 'thread_gone' ||
      (data.error && /thread_gone|Unknown Channel|10003/i.test(data.error)));
  }

  function isTriggerMsg(msg) {
    return !msg.content.startsWith('📱 **Lily:**') &&
      msg.author_id !== JACKIE_BOT_ID &&
      msg.content.indexOf('debrief requested') !== -1;
  }

  function isLensSwitchMsg(msg) {
    return msg.content.indexOf('🔄 **Lens:') === 0;
  }

  function isModeSwitchMsg(msg) {
    return msg.content.indexOf('🔄 **Mode') === 0 || msg.content.indexOf('🔄 **Evaluate') === 0;
  }

  function modeSwitchLabel(msg) {
    if (msg.content.indexOf('Evaluate requested') !== -1) return 'Evaluate — wrap-up';
    if (msg.content.indexOf('Mode: Auto') !== -1) return 'Auto (intent)';
    if (msg.content.indexOf('Wrap-up') !== -1) return 'Wrap-up';
    if (msg.content.indexOf('Planning') !== -1) return 'Plan';
    return 'Mode switch';
  }

  function isLilyMsg(msg) {
    return msg.content.indexOf('📱 **Lily:**') === 0;
  }

  function cleanContent(msg) {
    var c = msg.content;
    if (isLilyMsg(msg)) c = c.replace(/^📱 \*\*Lily:\*\* /, '');
    if (global.DebriefFormat && DebriefFormat.normalizeMentions) {
      return DebriefFormat.normalizeMentions(c);
    }
    c = c.replace(/\n\n(?:<@\d+>\s*)+$/g, '');
    return c.trim();
  }

  function isOnboardMsg(msg) {
    return global.DebriefFormat && DebriefFormat.isOnboardMsg && DebriefFormat.isOnboardMsg(msg);
  }

  function isAgentReply(msg) {
    return !isLilyMsg(msg) && !isTriggerMsg(msg) &&
      !isLensSwitchMsg(msg) && !isModeSwitchMsg(msg) && !isOnboardMsg(msg);
  }

  function formatTime(ts) {
    return new Date(ts).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  }

  function renderMessages() {
    var container = document.getElementById('debrief-messages');
    if (!container) return;
    var html = '';
    var displayMessages = (global.DebriefFormat && DebriefFormat.mergeSplitMessages)
      ? DebriefFormat.mergeSplitMessages(messages) : messages;

    displayMessages.forEach(function(msg) {
      if (isTriggerMsg(msg)) return;
      if (isOnboardMsg(msg)) return;
      if (isLensSwitchMsg(msg)) {
        var lensName = (msg.content.match(/\*\*Lens: (.+?)\*\*/) || [])[1] || 'Unknown';
        html += '<div class="debrief-lens-switch">Switched to ' + escHtml(lensName) + '</div>';
        return;
      }
      if (isModeSwitchMsg(msg)) {
        html += '<div class="debrief-lens-switch">' + escHtml(modeSwitchLabel(msg)) + '</div>';
        return;
      }
      var lily = isLilyMsg(msg);
      var content = cleanContent(msg);
      var attachmentHtml = renderAttachmentHtml(msg.attachments);
      if (!content && !attachmentHtml) return;
      var side = lily ? 'user' : 'agent';
      var lensMeta = LENSES.find(function(l) { return l.id === activeLens; }) || LENSES[0];
      var teamName = DebriefFormat.agentDisplayName(msg.author_id, JACKIE_BOT_ID, lensMeta.name);
      var name = lily ? 'Lily' : (teamName || msg.author_name);
      html += '<div class="debrief-bubble-wrap ' + side + '">';
      html += '<div class="debrief-bubble ' + side + '">';
      html += '<div class="debrief-bubble-header">';
      html += '<span class="debrief-bubble-name">' + escHtml(name) + '</span>';
      html += '<span class="debrief-bubble-time">' + formatTime(msg.timestamp) + '</span>';
      html += '</div>';
      html += '<div class="debrief-bubble-text">' + (content ? formatContent(content) : '') + attachmentHtml + '</div>';
      html += '</div></div>';
    });

    if (pendingUserMessage || pendingUserAttachments) {
      html += '<div class="debrief-bubble-wrap user">';
      html += '<div class="debrief-bubble user">';
      html += '<div class="debrief-bubble-header">';
      html += '<span class="debrief-bubble-name">Lily</span>';
      html += '<span class="debrief-bubble-time">' + formatTime(new Date().toISOString()) + '</span>';
      html += '</div>';
      html += '<div class="debrief-bubble-text">' +
        (pendingUserMessage ? formatContent(pendingUserMessage) : '') +
        renderAttachmentHtml(pendingUserAttachments) + '</div>';
      html += '</div></div>';
    }

    if (waitingForReply) {
      html += '<div class="debrief-bubble-wrap agent">';
      html += '<div class="debrief-bubble agent">';
      html += '<div class="debrief-thinking-text">thinking ...</div>';
      html += '</div></div>';
    }

    if (!html) {
      html = '<div class="debrief-empty">Talk through this idea with the team. @Bill @Lucy @Andrej to pull them in.</div>';
    }

    container.innerHTML = html;
    container.scrollTop = container.scrollHeight;
  }

  function startPolling() {
    pollMessages();
    if (!pollInterval) pollInterval = setInterval(pollMessages, POLL_MS);
  }

  function stopPolling() {
    if (pollInterval) {
      clearInterval(pollInterval);
      pollInterval = null;
    }
  }

  function pollMessages() {
    if (!threadId || typeof SUPABASE_URL === 'undefined') return;
    var after = lastMessageId ? '&after=' + lastMessageId : '';
    fetch(SUPABASE_URL + '/functions/v1/debrief-chat?thread_id=' + threadId + after, {
      headers: authHeaders()
    })
      .then(parseJsonResponse)
      .then(function(data) {
        if (isThreadGone(data)) {
          clearStoredThread();
          createThread();
          return;
        }
        if (data.status !== 'ok' || !data.messages.length) return;
        var existing = {};
        messages.forEach(function(m) { existing[m.id] = true; });
        var newMsgs = data.messages.filter(function(m) { return !existing[m.id]; });
        if (!newMsgs.length) return;
        messages = messages.concat(newMsgs);
        lastMessageId = data.messages[data.messages.length - 1].id;
        if (newMsgs.some(isLilyMsg)) {
          pendingUserMessage = null;
          pendingUserAttachments = null;
        }
        if (newMsgs.some(isAgentReply)) waitingForReply = false;
        renderMessages();
      })
      .catch(function() {});
  }

  function connectThread() {
    setStatus('connecting...');
    document.getElementById('debrief-send-btn').disabled = true;
    fetch(SUPABASE_URL + '/functions/v1/debrief-chat?thread_id=' + threadId, {
      headers: authHeaders()
    })
      .then(parseJsonResponse)
      .then(function(data) {
        if (isThreadGone(data)) {
          clearStoredThread();
          createThread();
          return;
        }
        if (data.status !== 'ok') {
          clearStoredThread();
          createThread();
          return;
        }
        document.getElementById('debrief-send-btn').disabled = false;
        updateSendEnabled();
        setStatus('connected');
        if (data.messages.length) {
          messages = data.messages;
          lastMessageId = data.messages[data.messages.length - 1].id;
        }
        renderMessages();
        startPolling();
      })
      .catch(function() { createThread(); });
  }

  function createThread() {
    var container = document.getElementById('debrief-messages');
    container.innerHTML = '<div class="debrief-creating">Starting debrief thread...</div>';
    document.getElementById('debrief-send-btn').disabled = true;

    fetch(SUPABASE_URL + '/functions/v1/trigger-idea-debrief', {
      method: 'POST',
      headers: authHeaders(),
      body: JSON.stringify({
        slug: config.slug,
        title: config.title,
        date: config.date,
        lens: activeLens,
        kinds: config.kinds || [],
        stage: config.stage || ''
      })
    })
      .then(parseJsonResponse)
      .then(function(data) {
        if (data.ok && data.thread_id) {
          threadId = data.thread_id;
          global._ideaDebriefThreadId = threadId;
          document.getElementById('debrief-send-btn').disabled = false;
          updateSendEnabled();
          setStatus('connected');
          if (!data.existing) waitingForReply = true;
          messages = [];
          lastMessageId = null;
          renderMessages();
          startPolling();
        } else {
          container.innerHTML = '<div class="debrief-empty">Failed: ' + escHtml(data.error || 'unknown') + '</div>';
        }
      })
      .catch(function(err) {
        container.innerHTML = '<div class="debrief-empty">Error: ' + escHtml(err.message) + '</div>';
      });
  }

  function sendMessage() {
    var input = document.getElementById('debrief-input');
    var text = input.value.trim();
    var attachment = global.DebriefAttach && DebriefAttach.getPending();
    if (!threadId || (!text && !attachment)) return;
    input.value = '';
    input.style.height = 'auto';
    pendingUserMessage = text || null;
    pendingUserAttachments = attachment ? [{
      url: attachment.preview_url,
      proxy_url: attachment.preview_url,
      filename: attachment.filename,
      content_type: attachment.content_type
    }] : null;
    waitingForReply = true;
    renderMessages();

    fetch(SUPABASE_URL + '/functions/v1/debrief-chat', {
      method: 'POST',
      headers: authHeaders(),
      body: JSON.stringify(DebriefAttach.buildPayload(threadId, text))
    })
      .then(parseJsonResponse)
      .then(function(data) {
        if (isThreadGone(data)) {
          pendingUserMessage = null;
          pendingUserAttachments = null;
          DebriefAttach.resetAfterSend();
          clearStoredThread();
          createThread();
          return;
        }
        if (data.status === 'ok') {
          DebriefAttach.resetAfterSend();
          flashPartsSent(data.parts);
          setTimeout(pollMessages, 500);
        } else {
          pendingUserMessage = null;
          pendingUserAttachments = null;
          waitingForReply = false;
          renderMessages();
        }
      })
      .catch(function() {
        pendingUserMessage = null;
        pendingUserAttachments = null;
        waitingForReply = false;
        renderMessages();
      });
    updateSendEnabled();
    input.focus();
  }

  function switchLens(lens) {
    if (!threadId || lens === activeLens) return;
    activeLens = lens;
    showingLensPicker = false;
    document.getElementById('debrief-lens-menu').style.display = 'none';
    document.getElementById('lens-name-display').textContent =
      (LENSES.find(function(l) { return l.id === lens; }) || LENSES[0]).name;
    waitingForReply = true;
    renderMessages();
    renderLensMenu();

    fetch(SUPABASE_URL + '/functions/v1/debrief-chat', {
      method: 'POST',
      headers: authHeaders(),
      body: JSON.stringify({ thread_id: threadId, switch_lens: lens })
    })
      .then(parseJsonResponse)
      .then(function(data) {
        if (data.status === 'ok') setTimeout(pollMessages, 500);
      })
      .catch(function() {});
  }

  function renderLensMenu() {
    var menu = document.getElementById('debrief-lens-menu');
    if (!menu) return;
    var html = '';
    LENSES.forEach(function(lens) {
      var cls = lens.id === activeLens ? ' active' : '';
      html += '<button type="button" class="debrief-lens-option' + cls + '" data-lens="' + lens.id + '">';
      html += '<div class="debrief-lens-option-name">' + escHtml(lens.name) + '</div>';
      html += '<div class="debrief-lens-option-title">' + escHtml(lens.title) + '</div>';
      html += '</button>';
    });
    menu.innerHTML = html;
    menu.querySelectorAll('[data-lens]').forEach(function(btn) {
      btn.addEventListener('click', function() {
        switchLens(btn.getAttribute('data-lens'));
      });
    });
  }

  function toggleLensPicker() {
    showingLensPicker = !showingLensPicker;
    document.getElementById('debrief-lens-menu').style.display =
      showingLensPicker ? 'block' : 'none';
  }

  function toggle(open) {
    var wrap = document.getElementById('page-wrap');
    var panel = document.getElementById('debrief-panel');
    if (!wrap || !panel) return;

    if (open) {
      if (global.DebriefResize) DebriefResize.restore();
      wrap.classList.add('with-debrief');
      panel.style.display = 'flex';

      resetSessionState();
      connectOrCreateThread();
      setTimeout(function() {
        document.getElementById('debrief-input').focus();
      }, 100);
    } else {
      wrap.classList.remove('with-debrief');
      wrap.style.removeProperty('--debrief-width');
      panel.style.display = 'none';
      stopPolling();
    }
  }

  function addTriggerButton() {
    if (document.getElementById('idea-debrief-trigger')) return;
    var actions = document.getElementById('idea-header-actions');
    if (!actions) return;

    var btn = document.createElement('button');
    btn.type = 'button';
    btn.id = 'idea-debrief-trigger';
    btn.className = 'idea-debrief-trigger';
    btn.textContent = 'Debrief';
    btn.addEventListener('click', function() { toggle(true); });
    actions.appendChild(btn);
  }

  function init(opts) {
    if (!opts || !opts.slug || !opts.title) {
      console.error('IdeaDebrief.init requires slug and title');
      return;
    }
    config = opts;
    config.date = parseDebriefDate();
    injectPanel();
    addTriggerButton();
    loadThreadId();
  }

  global.IdeaDebrief = { init: init, toggle: toggle };
})(window);
