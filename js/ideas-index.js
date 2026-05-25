(function() {
  'use strict';

  var SUPABASE_URL = 'https://pocpfmzwybulxadirddl.supabase.co';
  var SUPABASE_KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InBvY3BmbXp3eWJ1bHhhZGlyZGRsIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjUyNTE3NjUsImV4cCI6MjA4MDgyNzc2NX0.9zcYNkPFTXWelahlOnSftzyCEHw-4vA5Bsl4ZGpHG28';

  var KIND_COLORS = {
    'product': '#A35C47',
    'skill/tool': '#3C5A75',
    'research': '#6B5470',
    'conviction': '#B08254',
    'thought': '#6B8E6E',
    'inspiration': '#C4756E'
  };

  var IDEA_CODE_URLS = {
    '20251101-micdrop-interview-performance-platform': 'https://github.com/lilyzhng/MicDrop',
    '20260201-sofagenius-ml-research-assistant': 'https://github.com/lilyzhng/SofaGenius',
    '20260305-compoundbench-meta-skill-training-via-professional-tasks': 'https://github.com/lilyzhng/OpenEnv',
    '20260306-progressive-teaching-method-good-teacher-good-agent': 'https://github.com/lilyzhng/hand-draw',
    '20260227-voice-first-idea-generation-with-proactive-ai': 'https://github.com/lilyzhng/walkie-talkie',
    '20260215-vibe-editing-tool': 'https://github.com/lilyzhng/Acta',
    '20260327-wavemind-thought-capture': 'https://github.com/lilyzhng/WaveMind',
    '20260401-builder-digest-evening-feed': 'https://github.com/lilyzhng/follow-builders',
    '20260315-momclawd-wellness-checkin': 'https://github.com/lilyzhng/momclawd',
    '20260402-career-angel-resume-warroom': 'https://github.com/lilyzhng/career-angel',
    '20260310-frontend-slides-html-decks': 'https://github.com/zarazhangrui/frontend-slides',
    '20260412-skillclaw-robot-skill-composition': 'https://github.com/lilyzhng/SkillClaw',
    '20260426-soft-coach-mock-interview-coach': 'https://github.com/lilyzhng/GeniusTeam/tree/main/skills/soft-coach',
    '20260428-podcast-replay-watch-along': 'https://github.com/lilyzhng/GeniusTeam/tree/main/skills/podcast-replay',
    '20260330-sesame-agent-key-vault': 'https://github.com/lilyzhng/GeniusTeam/tree/main/skills/sesame'
  };

  var IDEA_PROJECT_URLS = {
    '20251101-micdrop-interview-performance-platform': 'https://micdrop-eight.vercel.app/',
    '20260201-sofagenius-ml-research-assistant': 'http://sofagenius.ai/',
    '20260305-compoundbench-meta-skill-training-via-professional-tasks': 'https://supergeneral.vercel.app/',
    '20260227-voice-first-idea-generation-with-proactive-ai': 'https://lily-walkie-talkie.vercel.app/',
    '20260327-wavemind-thought-capture': 'https://github.com/lilyzhng/WaveMind',
    '20260401-builder-digest-evening-feed': 'https://builder-digest-ui.vercel.app/',
    '20260315-momclawd-wellness-checkin': 'file:///Users/lilyzhang/Documents/lily-memory/Warroom/Goal_3_Wellness/momclawd.html',
    '20260402-career-angel-resume-warroom': 'https://github.com/lilyzhng/career-angel',
    '20260310-frontend-slides-html-decks': 'https://github.com/zarazhangrui/frontend-slides',
    '20260412-skillclaw-robot-skill-composition': 'https://skill-claw.vercel.app/',
    '20260426-soft-coach-mock-interview-coach': 'https://github.com/lilyzhng/GeniusTeam/tree/main/skills/soft-coach',
    '20260428-podcast-replay-watch-along': 'https://lily-pod.vercel.app/',
    '20260330-sesame-agent-key-vault': 'https://github.com/lilyzhng/GeniusTeam/tree/main/skills/sesame'
  };

  var IDEAS_BY_SLUG = {};

  /** Fallback when Supabase icon_svg is empty — matches scripts/sync_icon_svg.py */
  var SLUG_ICON_FILES = {
    '20260524-autoresearch-parameter-golf': 'golf-flag.svg',
    '20260524-autoresearch-negative-space-compression': 'shrink-rings.svg',
    '20260524-autoresearch-modal-parallel-sandboxes': 'sandbox-parallel.svg',
    '20260524-autoresearch-dual-model-coordinator': 'dual-nodes.svg',
    '20260524-autoresearch-fork-opencode': 'fork-path.svg',
    '20260524-autoresearch-infra-route': 'infra-stack.svg',
    '20260524-autoresearch-website-rl-environment': 'browser-frame.svg',
    '20260524-autoresearch-pharma-route': 'pharma-flask.svg',
    '20260524-gamified-paper-benchmark': 'trophy-star.svg',
    '20260524-tool-use-eval-harness': 'eval-checklist.svg',
    '20260524-composer-25-design-capability-benchmark': 'design-grid.svg',
    '20260524-autoresearch-3d-physics-simulations': 'cube-outline.svg',
    '20260505-1631-terminal-bubbles': 'bubble-terminal.svg'
  };

  async function resolveIconSvg(idea) {
    if (idea && idea.icon_svg) return idea.icon_svg;
    var file = (idea && idea.icon) || SLUG_ICON_FILES[idea.slug];
    if (!file || !/\.svg$/i.test(file)) return null;
    try {
      var res = await fetch('images/icons/' + file);
      if (res.ok) return await res.text();
    } catch (err) {
      console.warn('Icon fetch failed:', file, err);
    }
    return null;
  }

  async function attachIcons(rows) {
    await Promise.all(rows.map(async function(idea) {
      if (!idea.icon_svg) {
        var svg = await resolveIconSvg(idea);
        if (svg) idea.icon_svg = svg;
      }
    }));
  }

  function escapeHtml(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function(c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }

  function formatDate(dateStr) {
    if (!dateStr) return '';
    var d = new Date(dateStr + 'T00:00:00');
    var months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
    return months[d.getMonth()] + ' ' + d.getDate() + ', ' + d.getFullYear();
  }

  function resolveActivityMs(idea) {
    var capture = idea.date;
    var captureMs = capture ? new Date(capture + 'T12:00:00').getTime() : 0;
    if (!idea.updated_at) return captureMs;
    var updated = new Date(idea.updated_at);
    var updatedMs = updated.getTime();
    if (isNaN(updatedMs)) return captureMs;
    var created = idea.created_at ? new Date(idea.created_at) : null;
    if (created && captureMs && created.getTime() - captureMs > 86400000) {
      if (updatedMs - created.getTime() < 86400000) return captureMs;
    }
    return updatedMs;
  }

  function formatActivityDate(idea) {
    var ms = resolveActivityMs(idea);
    if (!ms) return '';
    var d = new Date(ms);
    return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
  }

  function formatActivityDateShort(idea) {
    var ms = resolveActivityMs(idea);
    if (!ms) return '';
    var d = new Date(ms);
    var months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
    return months[d.getMonth()] + ' ' + d.getDate();
  }

  function ideaOneLiner(idea) {
    return (idea.title || idea.punchline || idea.slug || '').trim();
  }

  function ideaCodeUrl(idea) {
    if (idea && idea.code) return idea.code;
    if (idea && idea.slug && IDEA_CODE_URLS[idea.slug]) return IDEA_CODE_URLS[idea.slug];
    return null;
  }

  function ideaProjectUrl(idea) {
    if (idea && idea.link) {
      var link = String(idea.link);
      if (link.startsWith('http') || link.startsWith('file://')) return link;
    }
    if (idea && idea.slug && IDEA_PROJECT_URLS[idea.slug]) return IDEA_PROJECT_URLS[idea.slug];
    return null;
  }

  function ideaTitleCell(idea, statusKey) {
    var title = escapeHtml(ideaOneLiner(idea));
    if (statusKey !== 'completed' && statusKey !== 'shipped') return title;
    var parts = [title];
    var projectUrl = ideaProjectUrl(idea);
    var codeUrl = ideaCodeUrl(idea);
    if (projectUrl && projectUrl !== codeUrl) {
      parts.push('<a href="' + escapeHtml(projectUrl) + '" target="_blank" rel="noopener" class="idea-code-link" onclick="event.stopPropagation()">Site</a>');
    }
    if (codeUrl) {
      parts.push('<a href="' + escapeHtml(codeUrl) + '" target="_blank" rel="noopener" class="idea-code-link" onclick="event.stopPropagation()">GitHub</a>');
    }
    return parts.join(' ');
  }

  function accentForIdea(idea) {
    var kind = IdeaStatus.accentKind(idea);
    return kind ? (KIND_COLORS[kind] || '#888') : '#888';
  }

  function kindsTagsHtml(idea) {
    var tags = IdeaStatus.resolveIdeaTags(idea);
    if (!tags.length) return '—';
    return tags.map(function(tag) {
      return '<span class="idea-cat-tag">' + escapeHtml(tag) + '</span>';
    }).join('');
  }

  function dbStatus(idea) {
    return IdeaStatus.resolveStatus(idea);
  }

  function primaryCategoryLabel(idea) {
    return IdeaStatus.accentKind(idea) || 'untagged';
  }

  /** Corpus backlog — slug list survives renumbering when items move to Thoughts. */
  var BACKLOG_SLUGS = {
    '20260125-roiserag-mining-best-clips-from-content-creators': true,
    '20260201-progressive-skill-distillation-without-catastrophic-forgetti': true,
    '20260211-build-critique-agent-loop': true,
    '20260213-ai-presentation-coach-audio-agent': true,
    '20260216-refactorenv-rl-environment-for-code-refactoring': true,
    '20260224-skill-abstraction-mcp-traces-as-rl-training-data': true,
    '20260226-interleave-training-for-multi-turn-rl-cost-reduction': true,
    '20260227-antislopbench-product-sense-benchmark': true,
    '20260227-build-custom-tools-for-existing-kols': true,
    '20260227-software-as-self-expression-marketplace-software-pinterest': true,
    '20260301-agent-learning-capability-as-evaluation-dimension': true,
    '20260301-proactive-ml-ops-agent': true,
    '20260305-oversight-agent-gan-like-architecture-for-product-quality': true,
    '20260320-mytake-ai-product-video-generator': true,
    '20250107-copilot-hr-agent-powered-hiring-orchestration': true,
    '20260416-bookie': true,
    '20260417-2255-nightcap': true,
    '20260420-1808-cline-underrated-design': true,
    '20260422-1231-sketch-to-cad-verifier-loop': true,
    '20260423-0709-anti-slop-bootstrap': true,
    '20260425-1100-flipbook-llm-knowledge-base': true,
    '20260425-1105-circular-occlusion-vcr-aesthetic': true,
    '20260429-0738-matt-pocock-grill-me-skill': true,
    '20260501-2059-plan-mode-fails-alignment': true,
    '20260502-2042-la-perla-rosalia-living-sculpture': true,
    '20260505-1631-terminal-bubbles': true
  };

  /** Global project index: completed/shipped #1..N, then active/backlog by activity date. */
  function buildChronologicalIndexMap(rows) {
    var completed = [];
    var active = [];
    rows.forEach(function(r) {
      var s = IdeaStatus.resolveTableStatus(r);
      if (s === 'completed' || s === 'shipped') completed.push(r);
      else active.push(r);
    });
    function sortByActivity(a, b) {
      var diff = resolveActivityMs(a) - resolveActivityMs(b);
      if (diff !== 0) return diff;
      return (a.slug || '').localeCompare(b.slug || '');
    }
    completed.sort(sortByActivity);
    active.sort(sortByActivity);
    var map = {};
    var idx = 1;
    completed.forEach(function(r) { map[r.slug] = idx++; });
    active.forEach(function(r) { map[r.slug] = idx++; });
    return map;
  }

  /** Mark slug-listed project ideas as backlog (display only until DB migration). */
  function applyBacklogSlugs(rows) {
    rows.forEach(function(r) {
      if (!BACKLOG_SLUGS[r.slug]) return;
      var s = IdeaStatus.resolveTableStatus(r);
      if (s === 'completed' || s === 'shipped' || s === 'archived' || s === 'parked') return;
      r.status = 'backlog';
    });
  }

  function displayIndexForIdea(idea, fallbackIndex, indexMap) {
    if (indexMap && indexMap[idea.slug]) return indexMap[idea.slug];
    if (idea.list_index != null) return idea.list_index;
    return fallbackIndex;
  }

  function sortByChronologicalIndex(indexMap) {
    return function(a, b) {
      var ai = indexMap[a.slug];
      var bi = indexMap[b.slug];
      if (ai != null && bi != null) return ai - bi;
      if (ai != null) return -1;
      if (bi != null) return 1;
      return resolveActivityMs(a) - resolveActivityMs(b);
    };
  }

  function sortByListIndex(a, b) {
    var ai = a.list_index;
    var bi = b.list_index;
    if (ai != null && bi != null) return ai - bi;
    if (ai != null) return -1;
    if (bi != null) return 1;
    return resolveActivityMs(b) - resolveActivityMs(a);
  }

  function pickCarouselIdeas(rows) {
    var hasBacklogCol = rows.some(function(r) { return r.in_backlog !== undefined && r.in_backlog !== null; });
    if (hasBacklogCol) {
      var fromDb = rows.filter(function(r) { return r.in_backlog === false && r.list_index != null; });
      if (fromDb.length) {
        fromDb.sort(sortByListIndex);
        return fromDb;
      }
    }
    var carouselPool = rows.filter(function(r) {
      return IdeaStatus.resolveTableStatus(r) === 'active';
    });
    var featured = carouselPool.filter(function(r) { return r.featured; });
    var nonFeatured = carouselPool.filter(function(r) { return !r.featured; });
    nonFeatured.sort(function(a, b) {
      var pa = IdeaStatus.STAGE_PRIORITY[a.stage] || 0;
      var pb = IdeaStatus.STAGE_PRIORITY[b.stage] || 0;
      if (pb !== pa) return pb - pa;
      return (b.date || '').localeCompare(a.date || '');
    });
    return featured.concat(nonFeatured).slice(0, 6);
  }

  function pickBacklogIdeas(rows, carouselSlugs) {
    var hasBacklogCol = rows.some(function(r) { return r.in_backlog !== undefined && r.in_backlog !== null; });
    if (hasBacklogCol) {
      var fromDb = rows.filter(function(r) { return r.in_backlog === true; });
      if (fromDb.length) {
        fromDb.sort(sortByListIndex);
        return fromDb;
      }
    }
    var backlog = rows.filter(function(r) { return !carouselSlugs[r.slug]; });
    backlog.sort(sortByListIndex);
    return backlog;
  }

  function openIdeaPage(slug) {
    if (!IDEAS_BY_SLUG[slug]) return;
    window.location.href = 'idea.html?slug=' + encodeURIComponent(slug);
  }

  function initPasswordGate() {
    var gate = document.getElementById('passwordGate');
    var input = document.getElementById('passwordInput');
    if (!gate || !input) return;
    var code = '3018';
    var storageKey = 'lilyideas_unlocked';
    function unlock() {
      gate.classList.add('unlocked');
      document.body.style.overflow = '';
    }
    if (localStorage.getItem(storageKey) === code) { unlock(); return; }
    document.body.style.overflow = 'hidden';
    input.addEventListener('input', function() {
      if (input.value.length === 4) {
        if (input.value === code) {
          localStorage.setItem(storageKey, code);
          unlock();
        } else {
          input.classList.add('shake');
          setTimeout(function() { input.classList.remove('shake'); input.value = ''; }, 400);
        }
      }
    });
  }

  function wireTableFilters() {
    var kindChips = document.querySelectorAll('.chip[data-filter]');
    var stageChips = document.querySelectorAll('.chip[data-stage-filter]');
    var tableBody = document.querySelector('.ideas-table tbody');
    var tableRows = document.querySelectorAll('.ideas-table tbody tr[data-slug]');
    var sortHeaders = document.querySelectorAll('.ideas-table th.sortable');
    var kindFilter = 'all';
    var stageFilter = 'active';
    var tableSort = { key: 'index', dir: 1 };

    function updateSortHeaders() {
      sortHeaders.forEach(function(th) {
        var active = th.dataset.sort === tableSort.key;
        th.dataset.sortActive = active ? 'true' : 'false';
        if (active) {
          th.dataset.sortDir = tableSort.dir === 1 ? 'asc' : 'desc';
          th.querySelector('.sort-ind').textContent = tableSort.dir === 1 ? '↑' : '↓';
        } else {
          th.removeAttribute('data-sort-dir');
          th.querySelector('.sort-ind').textContent = '';
        }
      });
    }

    function applyTableSort() {
      if (!tableBody) return;
      var rows = Array.prototype.slice.call(tableBody.querySelectorAll('tr[data-slug]'));
      rows.sort(function(a, b) {
        var dir = tableSort.dir;
        if (tableSort.key === 'index') {
          return dir * ((parseInt(a.dataset.ideaIndex, 10) || 0) - (parseInt(b.dataset.ideaIndex, 10) || 0));
        }
        if (tableSort.key === 'activity') {
          return dir * ((parseInt(a.dataset.activityMs, 10) || 0) - (parseInt(b.dataset.activityMs, 10) || 0));
        }
        if (tableSort.key === 'category') {
          return dir * (a.dataset.category || '').localeCompare(b.dataset.category || '');
        }
        return 0;
      });
      rows.forEach(function(row) { tableBody.appendChild(row); });
      tableRows = document.querySelectorAll('.ideas-table tbody tr[data-slug]');
      updateSortHeaders();
    }

    function applyTableFilters() {
      tableRows.forEach(function(row) {
        var rowKinds = (row.dataset.kinds || '').split(' ').filter(Boolean);
        var matchKind = kindFilter === 'all' || rowKinds.indexOf(kindFilter) !== -1;
        var matchStage = IdeaStatus.matchesStatusFilter(row.dataset.status, stageFilter);
        row.style.display = (matchKind && matchStage) ? 'table-row' : 'none';
      });
    }

    sortHeaders.forEach(function(th) {
      th.addEventListener('click', function(e) {
        e.stopPropagation();
        var key = th.dataset.sort;
        if (tableSort.key === key) {
          tableSort.dir = tableSort.dir === 1 ? -1 : 1;
        } else {
          tableSort.key = key;
          tableSort.dir = key === 'activity' ? -1 : 1;
        }
        applyTableSort();
        applyTableFilters();
      });
    });

    kindChips.forEach(function(chip) {
      chip.addEventListener('click', function() {
        kindChips.forEach(function(c) { c.dataset.active = 'false'; });
        chip.dataset.active = 'true';
        kindFilter = chip.dataset.filter;
        applyTableFilters();
      });
    });

    stageChips.forEach(function(chip) {
      chip.addEventListener('click', function() {
        stageChips.forEach(function(c) { c.dataset.active = 'false'; });
        chip.dataset.active = 'true';
        stageFilter = chip.dataset.stageFilter;
        applyTableFilters();
      });
    });

    applyTableSort();
    applyTableFilters();
  }

  async function loadIdeas() {
    var res = await fetch(SUPABASE_URL + '/rest/v1/ideas?select=*&order=date.desc', {
      headers: {
        apikey: SUPABASE_KEY,
        Authorization: 'Bearer ' + SUPABASE_KEY
      }
    });
    if (!res.ok) throw new Error('Fetch failed: ' + res.status);
    var allRows = await res.json();

    allRows.forEach(function(row) { IDEAS_BY_SLUG[row.slug] = row; });
    var rows = allRows.filter(IdeaStatus.isProjectIdea);
    var indexMap = buildChronologicalIndexMap(rows);
    applyBacklogSlugs(rows);

    var active = rows.filter(function(r) { return !IdeaStatus.isInactiveStatus(IdeaStatus.resolveStatus(r)); });
    var stageCounts = {};
    active.forEach(function(r) { stageCounts[r.stage] = (stageCounts[r.stage] || 0) + 1; });
    var parkedCount = rows.filter(function(r) { return IdeaStatus.resolveStatus(r) === 'parked'; }).length;
    var shippedCount = rows.filter(function(r) { return IdeaStatus.resolveStatus(r) === 'shipped'; }).length;

    var metaEl = document.getElementById('headerMeta');
    var metaLines = [];
    metaLines.push('<div>' + active.length + ' active</div>');
    if (parkedCount) metaLines.push('<div class="stage-tally">' + IdeaStatus.stageGlyph('shelved') + ' ' + parkedCount + ' parked</div>');
    if (shippedCount) metaLines.push('<div class="stage-tally">' + IdeaStatus.stageGlyph('shipped') + ' ' + shippedCount + ' shipped</div>');
    if (stageCounts.ripe) metaLines.push('<div class="stage-tally" style="color:var(--accent-growth)">' + IdeaStatus.stageGlyph('ripe') + ' ' + stageCounts.ripe + ' ripe</div>');
    if (stageCounts.flowering) metaLines.push('<div class="stage-tally" style="color:var(--accent-wellness)">' + IdeaStatus.stageGlyph('flowering') + ' ' + stageCounts.flowering + ' flowering</div>');
    if (stageCounts.harvested) metaLines.push('<div class="stage-tally" style="color:var(--ink-dim)">' + IdeaStatus.stageGlyph('harvested') + ' ' + stageCounts.harvested + ' harvested</div>');
    metaLines.push('<div>mode: preview</div>');
    metaLines.push('<div><a href="sites.html" style="color:var(--ink);text-decoration:underline;text-underline-offset:3px;">&#8594; all sites</a></div>');
    metaLines.push('<div><a href="skills.html" style="color:var(--ink);text-decoration:underline;text-underline-offset:3px;">&#8594; all skills</a></div>');
    metaEl.innerHTML = metaLines.join('\n');

    var carouselIdeas = pickCarouselIdeas(rows).map(function(r) {
      var copy = Object.assign({}, r);
      copy.list_index = indexMap[r.slug];
      return copy;
    });
    await attachIcons(carouselIdeas);
    var carouselContainer = document.getElementById('carouselContainer');
    var topCar = null;
    if (carouselContainer) {
      if (carouselIdeas.length) {
        topCar = LilyCarousel.renderTopCarousel(carouselContainer, carouselIdeas, {
          trackId: 'ideasCarouselTrack',
          carouselId: 'ideasCarousel',
          escapeHtml: escapeHtml,
          formatDate: formatDate,
          accentForIdea: accentForIdea,
          statusLabel: IdeaStatus.statusLabel,
          kindsDisplay: IdeaStatus.kindsDisplay,
          stageGlyph: IdeaStatus.stageGlyph,
          getStatusKey: IdeaStatus.resolveTableStatus,
          onCardClick: openIdeaPage
        });
      } else {
        carouselContainer.innerHTML = '<div class="loading-state" style="padding:32px 0">No active highlights yet.</div>';
      }
    }

    var backlog = rows.slice().sort(sortByChronologicalIndex(indexMap));
    var kindCounts = {};
    rows.forEach(function(r) {
      (r.kinds || []).forEach(function(k) {
        if (IdeaStatus.HIDDEN_KINDS[k]) return;
        kindCounts[k] = (kindCounts[k] || 0) + 1;
      });
    });

    var backlogContainer = document.getElementById('backlogContainer');
    var backlogHtml = [];
    var activeCount = backlog.filter(function(r) {
      return IdeaStatus.resolveTableStatus(r) === 'active';
    }).length;
    backlogHtml.push('<h3 class="section-title">Ideas (' + activeCount + ' active)</h3>');

    backlogHtml.push('<div class="filters">');
    backlogHtml.push('<button class="chip" data-filter="all" data-active="true"><span>all</span><span class="chip-count">' + rows.length + '</span></button>');
    var kindOrder = ['skill/tool', 'research', 'inspiration'];
    var kindLabelsForFilter = { 'skill/tool': 'skill/tool', 'research': 'research', 'inspiration': 'inspiration' };
    var kindFilterKeys = { 'skill/tool': 'skill-tool', 'research': 'research', 'inspiration': 'inspiration' };
    kindOrder.forEach(function(k) {
      if (kindCounts[k]) {
        backlogHtml.push('<button class="chip" data-filter="' + kindFilterKeys[k] + '"><span class="chip-dot" style="background:' + KIND_COLORS[k] + '"></span><span>' + kindLabelsForFilter[k] + '</span><span class="chip-count">' + kindCounts[k] + '</span></button>');
      }
    });
    backlogHtml.push('</div>');

    var statusCounts = { backlog: 0, parked: 0, active: 0, completed: 0, shipped: 0, archived: 0 };
    backlog.forEach(function(r) {
      var s = IdeaStatus.resolveTableStatus(r);
      if (s === 'parked') statusCounts.parked++;
      else if (s === 'shipped') statusCounts.shipped++;
      else if (s === 'archived') statusCounts.archived++;
      else if (s === 'completed') statusCounts.completed++;
      else if (s === 'active') statusCounts.active++;
      else statusCounts.backlog++;
    });
    backlogHtml.push('<div class="filters">');
    backlogHtml.push('<span class="filters-label">status</span>');
    backlogHtml.push('<button class="chip" data-stage-filter="active" data-active="true"><span>active</span><span class="chip-count">' + statusCounts.active + '</span></button>');
    backlogHtml.push('<button class="chip" data-stage-filter="backlog"><span>backlog</span><span class="chip-count">' + statusCounts.backlog + '</span></button>');
    if (statusCounts.parked) backlogHtml.push('<button class="chip" data-stage-filter="parked"><span>parked</span><span class="chip-count">' + statusCounts.parked + '</span></button>');
    if (statusCounts.completed) backlogHtml.push('<button class="chip" data-stage-filter="completed"><span>completed</span><span class="chip-count">' + statusCounts.completed + '</span></button>');
    if (statusCounts.shipped) backlogHtml.push('<button class="chip" data-stage-filter="shipped"><span>shipped</span><span class="chip-count">' + statusCounts.shipped + '</span></button>');
    if (statusCounts.archived) backlogHtml.push('<button class="chip" data-stage-filter="archived"><span>archived</span><span class="chip-count">' + statusCounts.archived + '</span></button>');
    backlogHtml.push('<button class="chip" data-stage-filter="all"><span>all</span><span class="chip-count">' + backlog.length + '</span></button>');
    backlogHtml.push('</div>');

    backlogHtml.push('<div class="ideas-table-wrap"><table class="ideas-table"><thead><tr>');
    backlogHtml.push('<th class="col-index sortable" data-sort="index" data-sort-active="true" data-sort-dir="asc">#<span class="sort-ind">↑</span></th>');
    backlogHtml.push('<th class="col-status">Status</th>');
    backlogHtml.push('<th class="col-idea">Idea</th>');
    backlogHtml.push('<th class="col-notes">Notes</th>');
    backlogHtml.push('<th class="col-cat sortable" data-sort="category">Category<span class="sort-ind"></span></th>');
    backlogHtml.push('<th class="col-activity sortable" data-sort="activity">Activity<span class="sort-ind"></span></th>');
    backlogHtml.push('</tr></thead><tbody>');

    backlog.forEach(function(idea, i) {
      var ideaIndex = displayIndexForIdea(idea, i + 1, indexMap);
      var dataKinds = IdeaStatus.kindsDataAttr(idea);
      var statusKey = IdeaStatus.resolveTableStatus(idea);
      var notes = (idea.latest_notes || '').trim();
      var notesClass = notes ? 'idea-notes' : 'idea-notes empty';
      var notesText = notes ? (notes.length > 80 ? notes.slice(0, 77) + '...' : notes) : '';
      var catColor = accentForIdea(idea);
      var categoryLabel = primaryCategoryLabel(idea);
      var activityMs = resolveActivityMs(idea);
      backlogHtml.push('<tr data-slug="' + escapeHtml(idea.slug) + '" data-idea-index="' + ideaIndex + '" data-kinds="' + escapeHtml(dataKinds) + '" data-status="' + escapeHtml(statusKey) + '" data-category="' + escapeHtml(categoryLabel) + '" data-activity-ms="' + activityMs + '">');
      backlogHtml.push('<td class="col-index idea-index">' + ideaIndex + '</td>');
      backlogHtml.push('<td class="col-status"><span class="idea-status ' + escapeHtml(statusKey) + '">' + escapeHtml(IdeaStatus.statusLabel(statusKey)) + '</span></td>');
      backlogHtml.push('<td class="col-idea idea-title">' + ideaTitleCell(idea, statusKey) + '</td>');
      backlogHtml.push('<td class="col-notes ' + notesClass + '">' + escapeHtml(notesText) + '</td>');
      backlogHtml.push('<td class="col-cat idea-cat" style="--cat-color:' + catColor + '">' + kindsTagsHtml(idea) + '</td>');
      backlogHtml.push('<td class="col-activity idea-date"><span class="idea-date-full">' + escapeHtml(formatActivityDate(idea)) + '</span><span class="idea-date-short">' + escapeHtml(formatActivityDateShort(idea)) + '</span></td>');
      backlogHtml.push('</tr>');
    });
    backlogHtml.push('</tbody></table></div>');
    backlogContainer.innerHTML = backlogHtml.join('\n');

    document.querySelectorAll('.ideas-table tbody tr[data-slug]').forEach(function(el) {
      el.addEventListener('click', function() { openIdeaPage(el.dataset.slug); });
    });
    wireTableFilters();

    document.addEventListener('keydown', function(e) {
      if (!topCar) return;
      if (e.key === 'ArrowLeft') topCar.isMobile() ? topCar.scrollByCard(-1) : topCar.go(topCar.idx - 1);
      if (e.key === 'ArrowRight') topCar.isMobile() ? topCar.scrollByCard(1) : topCar.go(topCar.idx + 1);
    });
  }

  initPasswordGate();
  loadIdeas().catch(function(err) {
    console.error('Failed to load ideas:', err);
    var backlogContainer = document.getElementById('backlogContainer');
    var headerMeta = document.getElementById('headerMeta');
    if (backlogContainer) backlogContainer.innerHTML = '<div class="empty">Could not load ideas. Please try again later.</div>';
    if (headerMeta) headerMeta.innerHTML = '<div>error loading</div>';
  });
})();
