/**
 * Debrief panel resize — drag left edge; panel grows left, right edge stays flush.
 */
(function(global) {
  'use strict';

  var MIN = 320;
  var MAX = 720;
  var MOBILE_MQ = window.matchMedia('(max-width: 640px)');

  function setWidth(wrap, w) {
    wrap.style.setProperty('--debrief-width', w + 'px');
    localStorage.setItem('debrief-width', String(w));
  }

  function restoreWidth() {
    var wrap = document.getElementById('page-wrap');
    if (!wrap) return;
    var saved = parseInt(localStorage.getItem('debrief-width') || '', 10);
    if (saved >= MIN && saved <= MAX) setWidth(wrap, saved);
  }

  function setup() {
    var handle = document.getElementById('debrief-resize');
    var wrap = document.getElementById('page-wrap');
    var panel = document.getElementById('debrief-panel');
    if (!handle || !wrap || !panel) return;

    var dragging = false;
    var anchorRight = 0;

    function applyWidth(clientX) {
      var w = anchorRight - clientX;
      w = Math.max(MIN, Math.min(MAX, Math.round(w)));
      setWidth(wrap, w);
    }

    function stopDrag() {
      if (!dragging) return;
      dragging = false;
      handle.classList.remove('active');
      document.body.style.cursor = '';
      document.body.style.userSelect = '';
    }

    handle.addEventListener('pointerdown', function(e) {
      if (MOBILE_MQ.matches) return;
      e.preventDefault();
      anchorRight = panel.getBoundingClientRect().right;
      dragging = true;
      handle.setPointerCapture(e.pointerId);
      handle.classList.add('active');
      document.body.style.cursor = 'col-resize';
      document.body.style.userSelect = 'none';
    });

    handle.addEventListener('pointermove', function(e) {
      if (!dragging) return;
      applyWidth(e.clientX);
    });

    handle.addEventListener('pointerup', stopDrag);
    handle.addEventListener('pointercancel', stopDrag);
  }

  global.DebriefResize = { setup: setup, restore: restoreWidth, MIN: MIN, MAX: MAX };
})(window);
