// Utilitários de texto: escape, limpeza do editor rico e conversão para HTML de e-mail.

// ---------- util ----------
function esc(s) {
  return String(s == null ? '' : s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
}
function decode(s) {
  return String(s || '').replace(/&nbsp;/g, ' ').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&amp;/g, '&');
}
function stripTags(s) { return decode(String(s || '').replace(/<br\s*\/?>/gi, ' ').replace(/<[^>]*>/g, '')).replace(/\s+/g, ' ').trim(); }

// Limpa o HTML produzido pelo contentEditable
function cleanRich(html) {
  return String(html || '')
    .replace(/<div><br\s*\/?><\/div>/gi, '<br>')
    .replace(/<div[^>]*>/gi, '<br>').replace(/<\/div>/gi, '')
    .replace(/<p[^>]*>/gi, '').replace(/<\/p>/gi, '<br>')
    .replace(/&nbsp;/g, ' ')
    .replace(/^(\s*<br\s*\/?>)+/i, '')
    .replace(/(<br\s*\/?>\s*)+$/i, '');
}

// Converte o texto rico do editor em HTML seguro para e-mail (negrito, quebra, link)
function rich(html) {
  const anchors = [];
  let s = String(html || '').replace(/<a\b[^>]*?href=["']([^"']+)["'][^>]*>([\s\S]*?)<\/a>/gi, (m, url, inner) => {
    anchors.push({ url: decode(url), inner });
    return '\u0004' + (anchors.length - 1) + '\u0005';
  });
  s = s.replace(/<br\s*\/?>/gi, '\u0001')
    .replace(/<(strong|b)(\s[^>]*)?>/gi, '\u0002')
    .replace(/<\/(strong|b)>/gi, '\u0003')
    .replace(/<[^>]+>/g, '');
  s = esc(decode(s));
  s = s.replace(/\u0001/g, '<br>')
    .replace(/\u0002/g, '<strong class="t-ink" style="font-weight:bold; color:#002048;">')
    .replace(/\u0003/g, '</strong>')
    .replace(/\u0004(\d+)\u0005/g, (m, i) => {
      const a = anchors[i];
      return '<a href="' + esc(a.url) + '" target="_blank" class="t-ink" style="color:#002048; text-decoration:underline;">' + rich(a.inner) + '</a>';
    });
  return s;
}
// Divide em parágrafos em cada linha em branco
function paras(html) {
  return cleanRich(html).split(/(?:<br\s*\/?>\s*){2,}/i).map((p) => p.trim()).filter(Boolean);
}

export { esc, decode, stripTags, cleanRich, rich, paras };
