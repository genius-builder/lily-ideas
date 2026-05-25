(function(global) {
  'use strict';

  function wireCarousel(trackId, slideSel, dotSel, prevSel, nextSel, dotAttr, cardSel) {
    var track = document.getElementById(trackId);
    if (!track) return null;
    var viewport = track.parentElement;
    var slides = track.querySelectorAll(slideSel);
    var dots = document.querySelectorAll(dotSel);
    var prev = document.querySelector(prevSel);
    var next = document.querySelector(nextSel);
    var idx = 0;
    function isMobile() { return window.matchMedia('(max-width: 700px)').matches; }
    function go(i) {
      idx = (i + slides.length) % slides.length;
      track.style.transform = 'translateX(' + (-idx * 100) + '%)';
      dots.forEach(function(d, di) { d.dataset.active = di === idx ? 'true' : 'false'; });
    }
    function scrollByCard(direction) {
      var cards = track.querySelectorAll(cardSel);
      if (!cards.length) return;
      var step = cards[0].offsetWidth + 14;
      var maxScroll = viewport.scrollWidth - viewport.clientWidth;
      var atEnd = viewport.scrollLeft >= maxScroll - 2;
      var atStart = viewport.scrollLeft <= 2;
      if (direction > 0 && atEnd) {
        viewport.scrollTo({ left: 0, behavior: 'smooth' });
      } else if (direction < 0 && atStart) {
        viewport.scrollTo({ left: maxScroll, behavior: 'smooth' });
      } else {
        viewport.scrollBy({ left: direction * step, behavior: 'smooth' });
      }
    }
    function handlePrev(e) {
      e.stopPropagation();
      if (isMobile()) scrollByCard(-1);
      else go(idx - 1);
    }
    function handleNext(e) {
      e.stopPropagation();
      if (isMobile()) scrollByCard(1);
      else go(idx + 1);
    }
    if (prev) prev.addEventListener('click', handlePrev);
    if (next) next.addEventListener('click', handleNext);
    dots.forEach(function(d) {
      d.addEventListener('click', function(e) {
        e.stopPropagation();
        go(parseInt(d.dataset[dotAttr], 10));
      });
    });
    var carouselEl = track.closest('.top-carousel');
    var cardDots = carouselEl ? carouselEl.querySelectorAll('.card-dots .dot') : [];
    function cardIndexFromScroll() {
      var cards = track.querySelectorAll(cardSel);
      if (!cards.length) return 0;
      var step = cards[0].offsetWidth + 14;
      return Math.round(viewport.scrollLeft / step);
    }
    function updateCardDots() {
      var ci = cardIndexFromScroll();
      cardDots.forEach(function(d, i) { d.dataset.active = i === ci ? 'true' : 'false'; });
    }
    cardDots.forEach(function(d) {
      d.addEventListener('click', function(e) {
        e.stopPropagation();
        var i = parseInt(d.dataset.cardgoto, 10);
        var cards = track.querySelectorAll(cardSel);
        if (!cards[i]) return;
        var step = cards[0].offsetWidth + 14;
        viewport.scrollTo({ left: i * step, behavior: 'smooth' });
      });
    });
    viewport.addEventListener('scroll', updateCardDots, { passive: true });
    if (cardDots.length) updateCardDots();
    if (!isMobile()) go(0);
    return { go: go, scrollByCard: scrollByCard, isMobile: isMobile, get idx() { return idx; }, slides: slides };
  }

  function renderTopCarousel(container, ideas, opts) {
    if (!container) return null;
    if (!ideas.length) {
      container.innerHTML = '';
      return null;
    }

    var escapeHtml = opts.escapeHtml;
    var formatDate = opts.formatDate;
    var accentForIdea = opts.accentForIdea;
    var statusLabel = opts.statusLabel;
    var kindsDisplay = opts.kindsDisplay;
    var stageGlyph = opts.stageGlyph;
    var getStatusKey = opts.getStatusKey;
    var trackId = opts.trackId || 'carouselTrack';
    var carouselId = opts.carouselId || 'topCarousel';

    var carouselHtml = [];
    carouselHtml.push('<div class="top-carousel" id="' + carouselId + '">');
    carouselHtml.push('  <button class="carousel-arrow carousel-prev" aria-label="Previous">‹</button>');
    carouselHtml.push('  <div class="carousel-viewport">');
    carouselHtml.push('    <div class="carousel-track" id="' + trackId + '">');

    var slideCount = Math.ceil(ideas.length / 3);
    for (var si = 0; si < slideCount; si++) {
      carouselHtml.push('      <section class="top-slide" data-index="' + si + '">');
      for (var ci = 0; ci < 3; ci++) {
        var idx = si * 3 + ci;
        if (idx >= ideas.length) break;
        var idea = ideas[idx];
        var accent = accentForIdea(idea);
        var statusKey = getStatusKey(idea);
        var glyph = stageGlyph(idea.stage);
        var cardNum = idea.list_index != null ? idea.list_index : (idx + 1);

        carouselHtml.push('<article class="top-card" style="--accent: ' + accent + '" data-slug="' + escapeHtml(idea.slug) + '">');
        carouselHtml.push('  <div class="top-label">');
        carouselHtml.push('    <span>#' + cardNum + '</span>');
        carouselHtml.push('    <span>·</span>');
        carouselHtml.push('    <span class="top-stage">' + glyph + ' ' + escapeHtml(statusLabel(statusKey)) + '</span>');
        carouselHtml.push('    <span>·</span>');
        carouselHtml.push('    <span class="top-cat">' + escapeHtml(kindsDisplay(idea)) + '</span>');
        carouselHtml.push('  </div>');
        carouselHtml.push('  <h2 class="top-title">' + escapeHtml(idea.title) + '</h2>');
        carouselHtml.push('  <div class="top-punchline">' + escapeHtml(idea.punchline || '') + '</div>');
        if (idea.icon_svg) {
          carouselHtml.push('  <div class="top-card-icon">' + idea.icon_svg + '</div>');
        } else {
          carouselHtml.push('  <div class="top-card-icon"></div>');
        }
        carouselHtml.push('  <div class="top-meta">' + formatDate(idea.date) + ' · open →</div>');
        carouselHtml.push('</article>');
      }
      carouselHtml.push('      </section>');
    }

    carouselHtml.push('    </div>');
    carouselHtml.push('  </div>');
    carouselHtml.push('  <button class="carousel-arrow carousel-next" aria-label="Next">›</button>');
    carouselHtml.push('  <div class="carousel-dots slide-dots">');
    for (var di = 0; di < slideCount; di++) {
      carouselHtml.push('    <button class="dot" data-goto="' + di + '" aria-label="Go to slide ' + (di + 1) + '"></button>');
    }
    carouselHtml.push('  </div>');
    carouselHtml.push('  <div class="carousel-dots card-dots">');
    for (var cdi = 0; cdi < ideas.length; cdi++) {
      carouselHtml.push('    <button class="dot" data-cardgoto="' + cdi + '" aria-label="Go to card ' + (cdi + 1) + '"></button>');
    }
    carouselHtml.push('  </div>');
    carouselHtml.push('</div>');

    container.innerHTML = carouselHtml.join('\n');

    if (opts.onCardClick) {
      container.querySelectorAll('.top-card[data-slug]').forEach(function(el) {
        el.addEventListener('click', function() { opts.onCardClick(el.dataset.slug); });
      });
    }

    return wireCarousel(
      trackId,
      '.top-slide',
      '#' + carouselId + ' .carousel-dots.slide-dots .dot',
      '#' + carouselId + ' .carousel-prev',
      '#' + carouselId + ' .carousel-next',
      'goto',
      '.top-card'
    );
  }

  global.LilyCarousel = {
    wireCarousel: wireCarousel,
    renderTopCarousel: renderTopCarousel
  };
})(window);
