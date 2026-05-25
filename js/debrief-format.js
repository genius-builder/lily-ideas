/**
 * Shared debrief message formatting (from day.html).
 */
(function(global) {
  'use strict';

  var MENTION_ID_TO_NAME = {
    '1477895765698547844': 'Jackie',
    '1484381532201156658': 'Bill',
    '1484459231624302673': 'Lucy',
    '1485446312798457866': 'Andrej'
  };

  function escHtml(s) {
    var div = document.createElement('div');
    div.textContent = s;
    return div.innerHTML;
  }

  function fmtBold(s) {
    return s.replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>');
  }

  function wrapMentionSpans(s) {
    return s.replace(/@(Jackie|Bill|Lucy|Andrej)\b/g, '<span class="debrief-mention">@$1</span>');
  }

  function joinSplitContent(a, b) {
    a = a || '';
    b = b || '';
    if (/[a-zA-Z]$/.test(a) && /^[a-z]/.test(b)) return a + b;
    if (/[-–—]$/.test(a) && /^\w/.test(b)) return a + b;
    return a + (a && b ? '\n\n' : '') + b;
  }

  function normalizeMentions(text) {
    var mentionNames = [];
    var body = text.replace(/<@(\d+)>/g, function(_match, id) {
      var name = MENTION_ID_TO_NAME[id];
      if (name && mentionNames.indexOf(name) === -1) mentionNames.push(name);
      return '';
    });
    // Preserve paragraph breaks — only collapse horizontal whitespace per line
    body = body.split('\n').map(function(line) {
      return line.replace(/[ \t]+/g, ' ').trim();
    }).join('\n');
    body = body.replace(/\n{3,}/g, '\n\n').trim();
    if (!mentionNames.length) return body;
    var hadInline = mentionNames.some(function(name) {
      return new RegExp('@' + name + '\\b', 'i').test(body);
    });
    if (hadInline) return body;
    var tags = mentionNames.map(function(n) { return '@' + n; }).join(' ');
    return tags + (body ? ' ' + body : '');
  }

  function preprocessStructure(text) {
    var s = text;
    s = s.replace(/\s(\d+[.)]\s+\*\*)/g, '\n\n$1');
    s = s.replace(/\s(\d+[.)]\s+[A-Z])/g, '\n\n$1');
    s = s.replace(/([.!?])\s+(\d+[.)]\s+)/g, '$1\n\n$2');
    s = s.replace(/(\*\*[^*]+?\*\*)\s+(\d+[.)]\s+)/g, '$1\n\n$2');
    s = s.replace(/([.!?])\s+([-•]\s+)/g, '$1\n\n$2');
    return s;
  }

  /** Discord splits long replies; merge consecutive same-author fragments. */
  function mergeSplitMessages(messages) {
    var out = [];
    messages.forEach(function(msg) {
      var prev = out[out.length - 1];
      if (prev &&
          prev.author_id === msg.author_id &&
          Math.abs(new Date(msg.timestamp) - new Date(prev.timestamp)) < 15000) {
        prev.content = joinSplitContent(prev.content, msg.content);
        if (msg.attachments && msg.attachments.length) {
          prev.attachments = (prev.attachments || []).concat(msg.attachments);
        }
        return;
      }
      out.push({
        id: msg.id,
        content: msg.content,
        author_id: msg.author_id,
        author_name: msg.author_name,
        timestamp: msg.timestamp,
        attachments: msg.attachments || []
      });
    });
    return out;
  }

  function agentDisplayName(authorId, jackieBotId, lensName) {
    if (authorId === jackieBotId) return lensName;
    return MENTION_ID_TO_NAME[authorId] || null;
  }

  function fmtInline(line) {
    var labelMatch = line.match(/^(Pipeline|Signal|Leverage|Blindspot|Question|Context|TL;DR|Summary|Next|Why|Fit|Decision|Role|Gap|正反馈)(\s*[:：])\s*/i);
    if (labelMatch) {
      var rest = line.slice(labelMatch[0].length);
      return wrapMentionSpans('<span class="label-tag">' + labelMatch[1] + '</span>' + fmtBold(rest));
    }
    var punchMatch = line.match(/^\*\*(.+?)\*\*\s*(.*)/);
    if (punchMatch) {
      var punch = '<span class="punchline">' + punchMatch[1] + '</span>';
      var detail = punchMatch[2] ? '<span class="detail">' + fmtBold(punchMatch[2]) + '</span>' : '';
      return wrapMentionSpans(punch + detail);
    }
    return wrapMentionSpans(fmtBold(line));
  }

  function formatContent(raw) {
    raw = preprocessStructure(raw);
    var safe = escHtml(raw);
    safe = safe.replace(/`([^`]+)`/g, '<code>$1</code>');
    safe = safe.replace(/(https?:\/\/[^\s<]+)/g, '<a href="$1" target="_blank" rel="noopener">$1</a>');
    var lines = safe.split('\n'), html = '', inUl = false, inOl = false;
    for (var i = 0; i < lines.length; i++) {
      var line = lines[i];
      if (line.trim() === '---') {
        if (inUl) { html += '</ul>'; inUl = false; }
        if (inOl) { html += '</ol>'; inOl = false; }
        html += '<hr>';
        continue;
      }
      var bullet = line.match(/^[-•]\s+(.*)/);
      var numbered = line.match(/^\d+[.)]\s+(.*)/);
      if (bullet) {
        if (inOl) { html += '</ol>'; inOl = false; }
        if (!inUl) { html += '<ul>'; inUl = true; }
        html += '<li>' + fmtInline(bullet[1]) + '</li>';
      } else if (numbered) {
        if (inUl) { html += '</ul>'; inUl = false; }
        if (!inOl) { html += '<ol>'; inOl = true; }
        html += '<li>' + fmtInline(numbered[1]) + '</li>';
      } else {
        if (inUl) { html += '</ul>'; inUl = false; }
        if (inOl) { html += '</ol>'; inOl = false; }
        var trimmed = line.trim();
        if (!trimmed) continue;
        html += '<p>' + fmtInline(trimmed) + '</p>';
      }
    }
    if (inUl) html += '</ul>';
    if (inOl) html += '</ol>';
    return html;
  }

  function isOnboardMsg(msg) {
    var c = msg.content || '';
    return c.indexOf('📋 **Warroom debrief — formatting') === 0 ||
      /debrief-onboard:\d+/.test(c);
  }

  global.DebriefFormat = {
    escHtml: escHtml,
    fmtBold: fmtBold,
    fmtInline: fmtInline,
    formatContent: formatContent,
    normalizeMentions: normalizeMentions,
    mergeSplitMessages: mergeSplitMessages,
    agentDisplayName: agentDisplayName,
    isOnboardMsg: isOnboardMsg,
    MENTION_ID_TO_NAME: MENTION_ID_TO_NAME
  };
})(window);
