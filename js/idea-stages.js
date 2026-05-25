/**
 * Idea status — canonical values in Supabase `ideas.status` + `ideas.latest_notes`.
 * `ideas.stage` remains the tree-metaphor maturity field.
 */
(function(global) {
  'use strict';

  var STAGE_PRIORITY = { ripe: 5, flowering: 3, harvested: 2, seed: 1, shelved: 0, shipped: 0 };

  var STATUS_LABELS = {
    active: 'Active',
    backlog: 'Backlog',
    parked: 'Parked',
    completed: 'Completed',
    shipped: 'Shipped',
    archived: 'Archived'
  };

  var STATUS_FROM_STAGE = {
    shelved: 'parked',
    shipped: 'shipped',
    harvested: 'completed'
  };

  var STATUS_COLORS = {
    active: 'var(--accent-wellness)',
    parked: 'var(--ink-dim)',
    shipped: 'var(--accent-growth)',
    archived: 'var(--ink-dim)'
  };

  var STAGE_GLYPHS = {
    seed: '<svg class="glyph" viewBox="0 0 16 16" aria-hidden="true"><ellipse cx="8" cy="10" rx="3.2" ry="4.2" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round"/><path d="M 8 5.5 Q 9.5 3, 8 1.5" fill="none" stroke="currentColor" stroke-width="1.2" stroke-linecap="round"/></svg>',
    flowering: '<svg class="glyph" viewBox="0 0 16 16" aria-hidden="true"><circle cx="8" cy="8" r="1.3" fill="currentColor"/><circle cx="8" cy="4" r="1.7" fill="none" stroke="currentColor" stroke-width="1.1"/><circle cx="12" cy="8" r="1.7" fill="none" stroke="currentColor" stroke-width="1.1"/><circle cx="8" cy="12" r="1.7" fill="none" stroke="currentColor" stroke-width="1.1"/><circle cx="4" cy="8" r="1.7" fill="none" stroke="currentColor" stroke-width="1.1"/></svg>',
    ripe: '<svg class="glyph" viewBox="0 0 16 16" aria-hidden="true"><circle cx="8" cy="10" r="4.2" fill="currentColor" stroke="currentColor" stroke-width="1.2"/><path d="M 8 5.5 Q 9 3, 10.5 2.5" fill="none" stroke="currentColor" stroke-width="1.2" stroke-linecap="round"/></svg>',
    harvested: '<svg class="glyph" viewBox="0 0 16 16" aria-hidden="true"><path d="M 3 8 Q 3 13, 8 13 Q 13 13, 13 8 Q 13 3, 8 3 Q 3 3, 3 8 Z" fill="none" stroke="currentColor" stroke-width="1.3" stroke-dasharray="2 2"/><path d="M 5 8 Q 8 5, 11 8 Q 8 11, 5 8 Z" fill="currentColor" opacity="0.4"/></svg>',
    shelved: '<svg class="glyph" viewBox="0 0 16 16" aria-hidden="true"><rect x="3" y="5" width="10" height="6" fill="none" stroke="currentColor" stroke-width="1.2"/><line x1="3" y1="8" x2="13" y2="8" stroke="currentColor" stroke-width="1"/></svg>',
    shipped: '<svg class="glyph" viewBox="0 0 16 16" aria-hidden="true"><path d="M 2 9 L 8 4 L 14 9" fill="none" stroke="currentColor" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round"/><line x1="8" y1="4" x2="8" y2="13" stroke="currentColor" stroke-width="1.3" stroke-linecap="round"/></svg>'
  };

  function resolveStatus(idea) {
    if (idea && idea.status) return idea.status;
    if (idea && idea.stage && STATUS_FROM_STAGE[idea.stage]) return STATUS_FROM_STAGE[idea.stage];
    return 'backlog';
  }

  /** Conviction = settled principle. Auto-complete unless also a skill/tool build. */
  function isConvictionCategory(idea) {
    var kinds = visibleKinds(idea);
    return kinds.indexOf('conviction') !== -1 && kinds.indexOf('skill/tool') === -1;
  }

  /** Status shown in the ideas table. */
  function resolveTableStatus(idea) {
    if (isConvictionCategory(idea)) return 'completed';
    if (idea && idea.stage === 'harvested') return 'completed';
    if (idea && idea.stage === 'shipped') return 'shipped';
    if (idea && idea.stage === 'shelved') return 'parked';
    var s = resolveStatus(idea);
    if (s === 'completed' || s === 'shipped' || s === 'archived' || s === 'parked') return s;
    if (s === 'active') return 'active';
    if (s === 'backlog') return 'backlog';
    return 'backlog';
  }

  function isCompleteStatus(status) {
    return status === 'completed' || status === 'shipped' || status === 'archived';
  }

  function isIncompleteStatus(status) {
    return status === 'active' || status === 'backlog' || status === 'parked';
  }

  function statusLabel(status) {
    return STATUS_LABELS[status] || status || 'Active';
  }

  function isInactiveStatus(status) {
    return isCompleteStatus(status) || status === 'parked';
  }

  function matchesStatusFilter(status, filter) {
    if (!filter || filter === 'all') return true;
    if (filter === 'active') return status === 'active';
    if (filter === 'backlog') return status === 'backlog';
    if (filter === 'incomplete') return status === 'active' || status === 'backlog' || status === 'parked';
    return status === filter;
  }

  function stageGlyph(stage) {
    return STAGE_GLYPHS[stage] || STAGE_GLYPHS.seed;
  }

  var HIDDEN_KINDS = { product: true };

  function visibleKinds(idea) {
    return (idea && idea.kinds || []).filter(function(k) { return !HIDDEN_KINDS[k]; });
  }

  function resolveIdeaTags(idea) {
    return visibleKinds(idea);
  }

  function kindsDisplay(idea) {
    var tags = resolveIdeaTags(idea);
    return tags.length ? tags.join(', ') : 'untagged';
  }

  function kindsDataAttr(idea) {
    var kinds = visibleKinds(idea);
    if (!kinds.length) return '';
    return kinds.map(function(k) { return k === 'skill/tool' ? 'skill-tool' : k.replace(/\s+/g, '-'); }).join(' ');
  }

  function primaryVisibleKind(idea) {
    var kinds = visibleKinds(idea);
    return kinds.length ? kinds[0] : null;
  }

  /** Color/sort key: conviction wins when tagged (principles share one visual family). */
  function accentKind(idea) {
    var kinds = visibleKinds(idea);
    if (kinds.indexOf('conviction') !== -1) return 'conviction';
    return kinds.length ? kinds[0] : null;
  }

  /** Principles/thoughts corpus — not buildable project ideas (see thoughts/index.html). */
  function isThoughtsCorpusIdea(idea) {
    var kinds = visibleKinds(idea);
    if (kinds.indexOf('skill/tool') !== -1) return false;
    if (kinds.indexOf('research') !== -1) return false;
    return kinds.indexOf('conviction') !== -1 || kinds.indexOf('thought') !== -1;
  }

  function isProjectIdea(idea) {
    return !isThoughtsCorpusIdea(idea);
  }

  global.IdeaStatus = {
    STAGE_PRIORITY: STAGE_PRIORITY,
    STATUS_LABELS: STATUS_LABELS,
    STATUS_COLORS: STATUS_COLORS,
    STAGE_GLYPHS: STAGE_GLYPHS,
    HIDDEN_KINDS: HIDDEN_KINDS,
    resolveStatus: resolveStatus,
    resolveTableStatus: resolveTableStatus,
    isCompleteStatus: isCompleteStatus,
    isIncompleteStatus: isIncompleteStatus,
    statusLabel: statusLabel,
    isInactiveStatus: isInactiveStatus,
    matchesStatusFilter: matchesStatusFilter,
    stageGlyph: stageGlyph,
    visibleKinds: visibleKinds,
    resolveIdeaTags: resolveIdeaTags,
    kindsDisplay: kindsDisplay,
    kindsDataAttr: kindsDataAttr,
    primaryVisibleKind: primaryVisibleKind,
    accentKind: accentKind,
    isConvictionCategory: isConvictionCategory,
    isThoughtsCorpusIdea: isThoughtsCorpusIdea,
    isProjectIdea: isProjectIdea
  };

  // Back-compat alias used by idea.html carousel code paths
  global.IdeaStages = global.IdeaStatus;
})(window);
