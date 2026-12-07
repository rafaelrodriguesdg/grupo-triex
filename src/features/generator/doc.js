// Funções puras sobre o documento de e-mail (estado do gerador).
import { BRANDS, PRESETS, defaults, settingsFor, buildEmail } from '../../email/index.js';

/** Escala da logo do cabeçalho, em %. */
export const LOGO_SCALE = 125;

export const uid = () => 'b' + Math.random().toString(36).slice(2, 9);
export const clone = (o) => JSON.parse(JSON.stringify(o == null ? null : o));

/** Instancia um bloco com id e campos completos. */
export function inst(b) {
  return { id: uid(), type: b.type, fields: { ...defaults(b.type), ...(clone(b.fields) || {}) } };
}

/** Blocos sem id, para salvar em preset ou biblioteca. */
export function plain(blocks) {
  return (blocks || []).map((b) => ({ type: b.type, fields: clone(b.fields) || {} }));
}

export function fromSource(src, opt) {
  return {
    brand: opt.brand || src.brand || 'grupo',
    presetKey: opt.presetKey || '',
    libraryId: opt.libraryId || null,
    subject: src.subject || '',
    preheader: src.preheader || '',
    headerLabel: src.headerLabel || '',
    headerTitle: src.headerTitle || '',
    headerHighlight: src.headerHighlight || '',
    headerImage: src.headerImage || '',
    blocks: (src.blocks || []).map((b) => inst(b)),
  };
}

export function meta(d) {
  return {
    subject: d.subject || '',
    preheader: d.preheader || '',
    headerLabel: d.headerLabel || '',
    headerTitle: d.headerTitle || '',
    headerHighlight: d.headerHighlight || '',
    headerImage: d.headerImage || '',
  };
}

export const EMPTY_DOC = {
  presetKey: 'blank',
  libraryId: null,
  subject: 'Novo e-mail {marca}',
  preheader: '',
  headerLabel: 'Comunicado',
  headerTitle: 'Título da mensagem',
  headerHighlight: '',
  headerImage: '',
  blocks: [],
};

/**
 * Troca links genéricos ([URL_...]) e o site da marca anterior pelo site da marca atual.
 * Não mexe em [URL_DESCADASTRO], [URL_LOGO...] nem em URLs de imagem.
 */
export function fillSite(doc, brands, oldBrand) {
  if (!doc || !Array.isArray(doc.blocks)) return doc;
  const site = settingsFor(doc.brand, (brands || {})[doc.brand]).siteUrl || '';
  const old = oldBrand && oldBrand !== doc.brand ? settingsFor(oldBrand, (brands || {})[oldBrand]).siteUrl : null;
  const re = /^\[URL_(?!DESCADASTRO|LOGO)[A-Z0-9_]*\]$/;
  let changed = false;
  const blocks = doc.blocks.map((b) => {
    let f = b.fields;
    for (const k in f) {
      const v = f[k];
      if (k !== 'imgUrl' && typeof v === 'string' && (re.test(v.trim()) || (old && v === old)) && v !== site) {
        if (f === b.fields) f = { ...f };
        f[k] = site;
        changed = true;
      }
    }
    return f === b.fields ? b : { ...b, fields: f };
  });
  return changed ? { ...doc, blocks } : doc;
}

/** Corrige a grafia antiga "TrieX" em dados salvos. */
export function fixBrandSpelling(v) {
  if (typeof v === 'string') return v.split('TrieX').join('Triex');
  if (Array.isArray(v)) return v.map(fixBrandSpelling);
  if (v && typeof v === 'object') return Object.fromEntries(Object.entries(v).map(([k, x]) => [k, fixBrandSpelling(x)]));
  return v;
}

export function initialDoc(saved, brands) {
  let doc = saved;
  if (!doc || !Array.isArray(doc.blocks)) doc = fromSource(PRESETS.newsletter, { presetKey: 'newsletter', brand: 'grupo' });
  if (!BRANDS[doc.brand]) doc = { ...doc, brand: 'grupo' };
  return fillSite(doc, brands || {});
}

export function buildHtml(doc, brands, { preview = false } = {}) {
  return buildEmail({
    doc,
    settings: (brands || {})[doc.brand] || {},
    preview,
    dark: false,
    assetBase: new URL(import.meta.env.BASE_URL, window.location.href).href,
    logoScale: LOGO_SCALE,
  });
}

/** Troca {marca} pelo nome da marca. */
export function withBrand(text, brandKey) {
  const brand = BRANDS[brandKey] || BRANDS.grupo;
  return String(text || '').split('{marca}').join(brand.name);
}

export function slug(s) {
  return String(s || 'email').toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '')
    .replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '') || 'email';
}

export const stamp = () => new Date().toISOString().slice(0, 10);

export function fmtDate(t) {
  const d = new Date(t || Date.now());
  return d.toLocaleDateString('pt-BR') + ', ' + d.toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' }).replace(':', 'h');
}

export function downloadFile(name, text, type) {
  const blob = new Blob([text], { type: type || 'text/html;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = name;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

/** Copia texto; devolve true se deu certo. */
export async function copyText(text) {
  try {
    if (navigator.clipboard && window.isSecureContext) { await navigator.clipboard.writeText(text); return true; }
  } catch (e) { /* tenta o método antigo */ }
  try {
    const ta = document.createElement('textarea');
    ta.value = text;
    ta.setAttribute('readonly', '');
    Object.assign(ta.style, { position: 'fixed', top: '0', opacity: '0' });
    document.body.appendChild(ta);
    ta.focus();
    ta.select();
    const ok = document.execCommand('copy');
    document.body.removeChild(ta);
    return ok;
  } catch (e) {
    return false;
  }
}
