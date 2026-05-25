/**
 * Shared image attachment helpers for Warroom debrief chat.
 * Paste (⌘V) or drop a local image into the debrief input.
 */
(function(global) {
  'use strict';

  var MAX_BYTES = 4 * 1024 * 1024;
  var MAX_DIM = 1600;
  var pending = null;

  function loadImageFromFile(file) {
    return new Promise(function(resolve, reject) {
      var url = URL.createObjectURL(file);
      var img = new Image();
      img.onload = function() {
        URL.revokeObjectURL(url);
        resolve(img);
      };
      img.onerror = function() {
        URL.revokeObjectURL(url);
        reject(new Error('Could not read image'));
      };
      img.src = url;
    });
  }

  function canvasToBlob(canvas, type, quality) {
    return new Promise(function(resolve, reject) {
      canvas.toBlob(function(blob) {
        if (!blob) reject(new Error('Could not compress image'));
        else resolve(blob);
      }, type, quality);
    });
  }

  function blobToDataUrl(blob) {
    return new Promise(function(resolve, reject) {
      var reader = new FileReader();
      reader.onload = function() { resolve(String(reader.result)); };
      reader.onerror = reject;
      reader.readAsDataURL(blob);
    });
  }

  function compressImageFile(file) {
    if (!file) {
      return Promise.reject(new Error('No image provided'));
    }
    if (!file.type || file.type.indexOf('image/') !== 0) {
      var name = (file.name || '').toLowerCase();
      if (!/\.(jpe?g|png|gif|webp|heic|heif)$/.test(name)) {
        return Promise.reject(new Error('File is not an image'));
      }
    }
    if (file.size > 20 * 1024 * 1024) {
      return Promise.reject(new Error('Image is too large (max 20MB before compression)'));
    }

    return loadImageFromFile(file).then(function(img) {
      var scale = Math.min(1, MAX_DIM / Math.max(img.width, img.height));
      var width = Math.max(1, Math.round(img.width * scale));
      var height = Math.max(1, Math.round(img.height * scale));
      var canvas = document.createElement('canvas');
      canvas.width = width;
      canvas.height = height;
      canvas.getContext('2d').drawImage(img, 0, 0, width, height);

      var quality = 0.86;
      function attempt() {
        return canvasToBlob(canvas, 'image/jpeg', quality).then(function(blob) {
          if (blob.size <= MAX_BYTES || quality <= 0.5) {
            return blobToDataUrl(blob).then(function(dataUrl) {
              var baseName = (file.name || 'pasted-image').replace(/\.[^.]+$/, '') || 'pasted-image';
              return {
                data: dataUrl,
                filename: baseName + '.jpg',
                content_type: 'image/jpeg',
                preview_url: dataUrl,
                size: blob.size
              };
            });
          }
          quality -= 0.08;
          return attempt();
        });
      }
      return attempt();
    });
  }

  function imageFileFromFileList(files) {
    if (!files || !files.length) return null;
    for (var i = 0; i < files.length; i++) {
      var file = files[i];
      if (file.type && file.type.indexOf('image/') === 0) return file;
      var name = (file.name || '').toLowerCase();
      if (/\.(jpe?g|png|gif|webp|heic|heif)$/.test(name)) return file;
    }
    return null;
  }

  function imageFileFromClipboard(clipboardData) {
    if (!clipboardData || !clipboardData.items) return null;
    for (var i = 0; i < clipboardData.items.length; i++) {
      var item = clipboardData.items[i];
      if (item.kind === 'file' && item.type.indexOf('image/') === 0) {
        return item.getAsFile();
      }
    }
    return null;
  }

  function imageFileFromDataTransfer(dataTransfer) {
    if (!dataTransfer) return null;
    var fromFiles = imageFileFromFileList(dataTransfer.files);
    if (fromFiles) return fromFiles;
    if (!dataTransfer.items) return null;
    for (var i = 0; i < dataTransfer.items.length; i++) {
      var item = dataTransfer.items[i];
      if (item.kind === 'file') {
        var file = item.getAsFile();
        if (file && imageFileFromFileList([file])) return file;
      }
    }
    return null;
  }

  function setPending(item) {
    pending = item || null;
  }

  function getPending() {
    return pending;
  }

  function clearPending() {
    pending = null;
  }

  function renderPreviewHtml(item, escHtml) {
    if (!item) return '';
    escHtml = escHtml || function(s) { return String(s); };
    return '<img src="' + escHtml(item.preview_url) + '" alt="Pasted image">' +
      '<button type="button" class="debrief-attach-remove" title="Remove image">&times;</button>';
  }

  function renderAttachmentImages(attachments, escHtml) {
    if (!attachments || !attachments.length) return '';
    escHtml = escHtml || function(s) { return String(s); };
    var html = '';
    attachments.forEach(function(att) {
      if (!att || !att.url) return;
      if (att.content_type && att.content_type.indexOf('image/') !== 0) return;
      var src = att.proxy_url || att.url;
      html += '<div class="debrief-attachment"><img src="' + escHtml(src) + '" alt="' +
        escHtml(att.filename || 'photo') + '" loading="lazy"></div>';
    });
    return html;
  }

  function showPreview(item, previewEl, options) {
    if (!previewEl || !item) return;
    previewEl.innerHTML = renderPreviewHtml(item, options && options.escHtml);
    previewEl.style.display = 'block';
    if (options && options.onChange) options.onChange();
  }

  function applyImageFile(file, previewEl, options) {
    return compressImageFile(file).then(function(item) {
      setPending(item);
      showPreview(item, previewEl, options);
      return item;
    });
  }

  function dataTransferHasFiles(dataTransfer) {
    if (!dataTransfer || !dataTransfer.types) return false;
    return Array.prototype.indexOf.call(dataTransfer.types, 'Files') >= 0;
  }

  function wireAttachUi(options) {
    var previewEl = document.getElementById(options.previewId || 'debrief-attach-preview');
    var textarea = document.getElementById(options.textareaId || 'debrief-input');
    if (!previewEl || !textarea) return;

    var dropZone = textarea.closest('.debrief-input-inner') || textarea;
    var dragDepth = 0;

    function attachImage(file, errorLabel) {
      applyImageFile(file, previewEl, options).catch(function(err) {
        alert(err.message || errorLabel);
      });
    }

    textarea.addEventListener('paste', function(e) {
      var file = imageFileFromClipboard(e.clipboardData);
      if (!file) return;
      e.preventDefault();
      attachImage(file, 'Could not paste image');
    });

    dropZone.addEventListener('dragenter', function(e) {
      if (!dataTransferHasFiles(e.dataTransfer)) return;
      e.preventDefault();
      dragDepth += 1;
      dropZone.classList.add('debrief-input-inner--drag');
    });

    dropZone.addEventListener('dragover', function(e) {
      if (!dataTransferHasFiles(e.dataTransfer)) return;
      e.preventDefault();
      if (e.dataTransfer) e.dataTransfer.dropEffect = 'copy';
    });

    dropZone.addEventListener('dragleave', function(e) {
      if (e.currentTarget.contains(e.relatedTarget)) return;
      dragDepth = Math.max(0, dragDepth - 1);
      if (dragDepth === 0) dropZone.classList.remove('debrief-input-inner--drag');
    });

    dropZone.addEventListener('drop', function(e) {
      e.preventDefault();
      dragDepth = 0;
      dropZone.classList.remove('debrief-input-inner--drag');
      var file = imageFileFromDataTransfer(e.dataTransfer);
      if (!file) return;
      attachImage(file, 'Could not add dropped image');
    });

    previewEl.addEventListener('click', function(e) {
      if (!e.target.classList.contains('debrief-attach-remove')) return;
      clearPending();
      previewEl.innerHTML = '';
      previewEl.style.display = 'none';
      if (options.onChange) options.onChange();
    });
  }

  function buildPayload(threadId, text) {
    var payload = { thread_id: threadId, body: text || '' };
    var item = getPending();
    if (item) {
      payload.attachment = {
        data: item.data,
        filename: item.filename,
        content_type: item.content_type
      };
    }
    return payload;
  }

  function resetAfterSend() {
    clearPending();
    var previewEl = document.getElementById('debrief-attach-preview');
    if (previewEl) {
      previewEl.innerHTML = '';
      previewEl.style.display = 'none';
    }
  }

  global.DebriefAttach = {
    compressImageFile: compressImageFile,
    imageFileFromClipboard: imageFileFromClipboard,
    setPending: setPending,
    getPending: getPending,
    clearPending: clearPending,
    renderPreviewHtml: renderPreviewHtml,
    renderAttachmentImages: renderAttachmentImages,
    wireAttachUi: wireAttachUi,
    buildPayload: buildPayload,
    resetAfterSend: resetAfterSend
  };
})(window);
