(function() {
  'use strict';

  var SUPABASE_URL = 'https://pocpfmzwybulxadirddl.supabase.co';
  var SUPABASE_KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InBvY3BmbXp3eWJ1bHhhZGlyZGRsIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjUyNTE3NjUsImV4cCI6MjA4MDgyNzc2NX0.9zcYNkPFTXWelahlOnSftzyCEHw-4vA5Bsl4ZGpHG28';

  var KIND_COLORS = { conviction: '#B08254', thought: '#6B8E6E', inspiration: '#C4756E' };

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

  function accentForIdea(idea) {
    var kind = IdeaStatus.accentKind(idea);
    return kind ? (KIND_COLORS[kind] || '#888') : '#888';
  }

  function sortByListIndex(a, b) {
    var ai = a.list_index;
    var bi = b.list_index;
    if (ai != null && bi != null) return ai - bi;
    if (ai != null) return -1;
    if (bi != null) return 1;
    return (b.date || '').localeCompare(a.date || '');
  }

  function pickHighlightIdeas(rows) {
    var settled = rows.filter(function(r) {
      return IdeaStatus.isCompleteStatus(IdeaStatus.resolveTableStatus(r));
    });
    if (settled.length) {
      settled.sort(sortByListIndex);
      return settled;
    }
    return rows.slice().sort(sortByListIndex);
  }

  function openIdeaPage(slug) {
    window.location.href = '../idea.html?slug=' + encodeURIComponent(slug);
  }

  fetch(SUPABASE_URL + '/rest/v1/ideas?select=*&order=date.desc', {
    headers: { apikey: SUPABASE_KEY, Authorization: 'Bearer ' + SUPABASE_KEY }
  })
    .then(function(res) {
      if (!res.ok) throw new Error('Fetch failed: ' + res.status);
      return res.json();
    })
    .then(function(allRows) {
      var rows = allRows.filter(IdeaStatus.isThoughtsCorpusIdea);
      var container = document.getElementById('carouselContainer');
      if (!rows.length) {
        container.innerHTML = '<div class="loading-state">No highlights yet.</div>';
        return;
      }

      var settledCount = rows.filter(function(r) {
        return IdeaStatus.isCompleteStatus(IdeaStatus.resolveTableStatus(r));
      }).length;
      var metaEl = document.getElementById('headerMeta');
      if (metaEl) {
        metaEl.innerHTML += '<div>' + settledCount + ' settled</div><div>' + rows.length + ' total</div>';
      }

      var highlights = pickHighlightIdeas(rows);
      var topCar = LilyCarousel.renderTopCarousel(container, highlights, {
        trackId: 'thoughtsCarouselTrack',
        carouselId: 'thoughtsCarousel',
        escapeHtml: escapeHtml,
        formatDate: formatDate,
        accentForIdea: accentForIdea,
        statusLabel: IdeaStatus.statusLabel,
        kindsDisplay: IdeaStatus.kindsDisplay,
        stageGlyph: IdeaStatus.stageGlyph,
        getStatusKey: IdeaStatus.resolveTableStatus,
        onCardClick: openIdeaPage
      });

      document.addEventListener('keydown', function(e) {
        if (!topCar) return;
        if (e.key === 'ArrowLeft') topCar.isMobile() ? topCar.scrollByCard(-1) : topCar.go(topCar.idx - 1);
        if (e.key === 'ArrowRight') topCar.isMobile() ? topCar.scrollByCard(1) : topCar.go(topCar.idx + 1);
      });
    })
    .catch(function(err) {
      console.error('Failed to load thoughts highlights:', err);
      document.getElementById('carouselContainer').innerHTML = '<div class="loading-state">Could not load highlights.</div>';
    });
})();
