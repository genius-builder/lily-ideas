/**
 * Lightweight markdown → HTML (shared with peer-read / podcast-replay).
 */
(function(global) {
  'use strict';

  function escapeHtml(s) {
    return String(s).replace(/[&<>"']/g, function(c) {
      return { '&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;' }[c];
    });
  }

  function renderMarkdown(text) {
    var s = text.replace(/<[^>]+>/g, '');
    s = escapeHtml(s);
    var codeBlocks = [];
    s = s.replace(/```(\w*)\n([\s\S]*?)```/g, function(_, lang, code) {
      var placeholder = '\x00CODE' + codeBlocks.length + '\x00';
      codeBlocks.push('<pre><code>' + code + '</code></pre>');
      return placeholder;
    });
    s = s.replace(/`([^`\n]+)`/g, '<code>$1</code>');
    s = s.replace(/\*\*([^*\n][^*\n]*?)\*\*/g, '<strong>$1</strong>');
    s = s.replace(/(?<![\w*])\*(?!\s)([^*\n]+?)\*(?![\w*])/g, '<em>$1</em>');
    s = s.replace(/\[([^\]]+)\]\(([^)\s]+)\)/g, '<a href="$2" target="_blank" rel="noopener">$1</a>');

    var lines = s.split('\n');
    var blocks = [];
    var curList = null;
    var curTable = null;

    function flushList() {
      if (curList) { blocks.push('<ul>' + curList.join('') + '</ul>'); curList = null; }
    }
    function flushTable() {
      if (!curTable) return;
      var rows = curTable.filter(function(r) { return !/^\s*\|[\s:|-]+\|\s*$/.test(r); });
      if (rows.length > 0) {
        var parseRow = function(r) {
          return r.replace(/^\|/, '').replace(/\|$/, '').split('|').map(function(c) { return c.trim(); });
        };
        var hdr = parseRow(rows[0]);
        var body = rows.slice(1).map(parseRow);
        var html = '<table><thead><tr>' + hdr.map(function(c) { return '<th>' + c + '</th>'; }).join('') + '</tr></thead><tbody>';
        for (var ri = 0; ri < body.length; ri++) {
          html += '<tr>' + body[ri].map(function(c) { return '<td>' + c + '</td>'; }).join('') + '</tr>';
        }
        html += '</tbody></table>';
        blocks.push(html);
      }
      curTable = null;
    }

    for (var i = 0; i < lines.length; i++) {
      var line = lines[i];
      if (/^\x00CODE\d+\x00$/.test(line)) { flushList(); flushTable(); blocks.push(line); continue; }
      if (/^\s*\|.+\|/.test(line)) { flushList(); if (!curTable) curTable = []; curTable.push(line); continue; }
      flushTable();

      var heading = line.match(/^(#{1,6})\s+(.+)$/);
      if (heading) {
        flushList();
        var level = heading[1].length;
        blocks.push('<h' + level + '>' + heading[2] + '</h' + level + '>');
        continue;
      }

      var bullet = line.match(/^\s*[-*]\s+(.+)$/);
      if (bullet) {
        if (!curList) curList = [];
        curList.push('<li>' + bullet[1] + '</li>');
      } else {
        flushList();
        blocks.push(line);
      }
    }
    flushList();
    flushTable();

    var isBlock = function(b) {
      return b.startsWith('<ul>') || b.startsWith('<table>') || /^\x00CODE\d+\x00$/.test(b) ||
        /^<h[1-6]>/.test(b);
    };
    var result = blocks.map(function(b, idx) {
      if (isBlock(b)) return b;
      var next = blocks[idx + 1];
      return b + (next !== undefined && !isBlock(next) ? '<br>' : '');
    }).join('');

    for (var ci = 0; ci < codeBlocks.length; ci++) {
      result = result.replace('\x00CODE' + ci + '\x00', codeBlocks[ci]);
    }
    return result;
  }

  /** Drop leading # title line — already shown in page header. */
  function prepareIdeaBody(body) {
    if (!body) return '';
    var lines = body.split('\n');
    if (lines.length && /^#\s+/.test(lines[0].trim())) {
      lines.shift();
      if (lines.length && !lines[0].trim()) lines.shift();
    }
    return lines.join('\n');
  }

  global.Markdown = {
    escapeHtml: escapeHtml,
    renderMarkdown: renderMarkdown,
    prepareIdeaBody: prepareIdeaBody
  };
})(window);
