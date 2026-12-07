// Montagem do HTML final: tabelas + CSS inline, 600 px, responsivo.
import { FONT } from './constants.js';
import { esc } from './text.js';
import { BRANDS, settingsFor } from './brands.js';
import { BLOCKS, defaults, spacing } from './blocks.js';

// ---------- shell ----------
function head(subject, b) {
  return `<!DOCTYPE html>
<html lang="pt-BR" xmlns="http://www.w3.org/1999/xhtml" xmlns:v="urn:schemas-microsoft-com:vml" xmlns:o="urn:schemas-microsoft-com:office:office">
<head>
<meta http-equiv="Content-Type" content="text/html; charset=UTF-8">
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta http-equiv="X-UA-Compatible" content="IE=edge">
<meta name="x-apple-disable-message-reformatting">
<meta name="format-detection" content="telephone=no, date=no, address=no, email=no, url=no">
<meta name="color-scheme" content="light only">
<meta name="supported-color-schemes" content="light">
<title>${esc(subject)}</title>
<!--[if mso]>
<noscript><xml><o:OfficeDocumentSettings><o:AllowPNG/><o:PixelsPerInch>96</o:PixelsPerInch></o:OfficeDocumentSettings></xml></noscript>
<style>
td, th, p, a, span, h1, h2, h3, div { font-family: Arial, Helvetica, sans-serif !important; }
p, h1, h2, h3, td { mso-line-height-rule: exactly; }
table { border-collapse: collapse; }
.tlink { text-decoration: underline !important; }
</style>
<![endif]-->
<style>
body { margin: 0 !important; padding: 0 !important; width: 100% !important; -webkit-text-size-adjust: 100%; -ms-text-size-adjust: 100%; }
table, td { border-collapse: collapse; mso-table-lspace: 0pt; mso-table-rspace: 0pt; }
img { border: 0; outline: none; text-decoration: none; -ms-interpolation-mode: bicubic; }
.btn:hover, .btn-cell:hover { background-color: ${b.btnHover} !important; }
.tlink:hover { border-bottom-color: #002048 !important; }
@media screen and (max-width: 620px) {
  .outer { padding: 0 !important; }
  .px { padding-left: 24px !important; padding-right: 24px !important; }
  .hdr { height: 72px !important; }
  .pt-l { padding-top: 40px !important; }
  .pt-m { padding-top: 36px !important; }
  .pb-l { padding-bottom: 40px !important; }
  .h1 { font-size: 32px !important; line-height: 35px !important; letter-spacing: -0.9px !important; }
  .h2 { font-size: 26px !important; line-height: 30px !important; }
  .h3 { font-size: 22px !important; line-height: 27px !important; }
  .lead { font-size: 17px !important; line-height: 27px !important; }
  .quote { font-size: 24px !important; line-height: 30px !important; }
  .num { font-size: 36px !important; line-height: 36px !important; }
  .hl { font-size: 24px !important; line-height: 30px !important; }
  .h1-top { font-size: 26px !important; line-height: 32px !important; }
  .top-band { padding-top: 16px !important; }
  .hdr-pad { padding-top: 24px !important; }
  .hdr-img { width: 80px !important; }
  .col { display: block !important; width: 100% !important; max-width: 100% !important; }
  .col-gap { padding-left: 0 !important; padding-right: 0 !important; padding-top: 24px !important; text-align: left !important; }
  .img-full { width: 100% !important; max-width: 100% !important; height: auto !important; }
  .btn-wrap { display: block !important; width: 100% !important; }
  .btn-table { width: 100% !important; }
  .btn { display: block !important; text-align: center !important; padding-top: 17px !important; padding-bottom: 17px !important; }
  .support { display: block !important; max-width: 100% !important; padding: 12px 0 0 !important; text-align: center !important; }
  .panel-pad { padding: 28px 24px !important; }
  .fcol { max-width: 100% !important; }
}
@media screen and (min-width: 621px) {
  .px { padding-left: 48px !important; padding-right: 48px !important; }
  .panel-pad-l { padding: 36px 36px 40px !important; }
  .panel-pad-s { padding: 24px 28px !important; }
}
</style>
<style>
a[x-apple-data-detectors] { color: inherit !important; text-decoration: none !important; font-size: inherit !important; font-family: inherit !important; font-weight: inherit !important; line-height: inherit !important; }
#MessageViewBody a { color: inherit; text-decoration: none; font-size: inherit; font-family: inherit; font-weight: inherit; line-height: inherit; }
u + .body a { color: inherit; text-decoration: none; }
</style>
</head>`;
}

function logoBlock(b, s, logo) {
  const w = parseInt(s.logoWidth, 10) || 136, h = parseInt(s.logoHeight, 10) || 50;
  return `<a href="${esc(s.siteUrl || '#')}" target="_blank" style="text-decoration:none; display:inline-block;">
                  <img src="${esc(logo)}" width="${w}" height="${h}" alt="${esc(b.name)}" style="display:block; width:${w}px; height:${h}px; border:0; color:#002048; font-family:Arial,sans-serif; font-size:16px; font-weight:bold;">
                </a>`;
}

// Título de abertura, primeira linha da folha
function header(b, s, doc) {
  const title = String(doc.headerTitle || '').trim();
  const hl = String(doc.headerHighlight || '').trim();
  const image = String(doc.headerImage || '').trim();
  if (!title && !hl) return '';
  const text = ((title || hl) ? `<h1 class="h1-top t-ink" style="margin:0; font-size:32px; line-height:38px; font-weight:400; letter-spacing:-0.6px; color:#002048; mso-line-height-rule:exactly;">${esc(title)}${title && hl ? ' ' : ''}${hl ? `<span class="t-accent" style="color:${b.accentText};">${esc(hl)}</span>` : ''}</h1>` : '');
  if (!image) {
    return `
        <tr>
          <td class="px" style="padding:32px 24px 0; mso-padding-alt:32px 48px 0; font-family:${FONT};">
            ${text}
          </td>
        </tr>`;
  }
  return `
        <tr>
          <td class="px" style="padding:32px 24px 0; mso-padding-alt:32px 48px 0; font-family:${FONT};">
            <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0">
              <tr>
                <td valign="middle" style="padding-right:24px; font-family:${FONT};">
                  ${text}
                </td>
                <td valign="middle" width="112" style="width:112px;">
                  <img class="hdr-img" src="${esc(image)}" width="112" alt="" style="display:block; width:112px; height:auto; border:0;">
                </td>
              </tr>
            </table>
          </td>
        </tr>`;
}

function footer(b, s, footLogo) {
  const f = b.foot;
  const W = '#ffffff';
  const logo = footLogo ? `<a href="${esc(s.siteUrl || '#')}" target="_blank" style="text-decoration:none; display:inline-block;"><img src="${esc(footLogo)}" width="${f.w}" height="${f.h}" alt="${esc(b.name)}" style="display:block; width:${f.w}px; height:${f.h}px; border:0; color:#ffffff; font-family:Arial,sans-serif; font-size:16px; font-weight:bold;"></a>` : '';
  const soc = [['linkedin', 'LinkedIn'], ['instagram', 'Instagram'], ['youtube', 'YouTube']].filter(([key]) => s[key]);
  const socHtml = soc.length ? `<table role="presentation" cellpadding="0" cellspacing="0" border="0" align="right"><tr>${soc.map(([key, n], i) => `<td style="padding:0 0 0 ${i ? '12px' : '0'};"><a href="${esc(s[key])}" target="_blank" style="text-decoration:none;"><img src="https://cdn-images.mailchimp.com/icons/social-block-v2/outline-light-${key}-48.png" width="28" height="28" alt="${n}" style="display:block; width:28px; height:28px; border:0; color:#ffffff; font-family:Arial,sans-serif; font-size:12px;"></a></td>`).join('')}</tr></table>` : '';
  const site = String(s.siteUrl || '').replace(/^https?:\/\//, '').replace(/\/$/, '');
  const wa = !!s.whatsapp && !!s.phone;
  const cols = [
    ['Site', site, s.siteUrl, 146],
    ['Telefone', s.phone, s.phone ? (wa ? 'https://wa.me/55' + String(s.phone).replace(/\D/g, '') : 'tel:' + String(s.phone).replace(/[^0-9+]/g, '')) : '', 152, wa],
    ['E-mail', s.email, s.email ? 'mailto:' + s.email : '', 206],
  ].filter((c) => c[1]);
  const cell = (extra) => `bgcolor="${f.bg}" style="${extra} background-color:${f.bg};"`;
  const colsHtml = cols.length ? `
        <tr>
          <td class="px" ${cell('padding:24px 24px 8px; mso-padding-alt:24px 48px 8px; font-size:0; line-height:0;')}>
            <!--[if mso]><table role="presentation" width="504" cellpadding="0" cellspacing="0" border="0"><tr><![endif]-->
            ${cols.map(([l, v, u, w, icon], ci) => `<!--[if mso]><td width="${w}" valign="top"><![endif]-->
            <div class="fcol" style="display:inline-block; width:100%; max-width:${w}px; vertical-align:top;">
              <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0"><tr><td style="padding:0 ${ci < cols.length - 1 ? '12px' : '0'} 16px 0; font-family:${FONT};">
                <p style="margin:0 0 4px; font-size:12px; line-height:16px; color:${W};">${l}</p>
                <p style="margin:0; font-size:14px; line-height:20px; font-weight:bold; white-space:nowrap;">${icon ? `<a href="${esc(u)}" target="_blank" style="text-decoration:none;"><img src="https://img.icons8.com/ios-filled/50/ffffff/whatsapp.png" width="16" height="16" alt="WhatsApp" style="display:inline-block; width:16px; height:16px; border:0; vertical-align:-3px; margin-right:6px;"></a>` : ''}<a href="${esc(u || '#')}" target="_blank" style="color:${W}; text-decoration:none;">${esc(v)}</a></p>
              </td></tr></table>
            </div>
            <!--[if mso]></td><![endif]-->`).join('\n              ')}
            <!--[if mso]></tr></table><![endif]-->
          </td>
        </tr>` : '';
  return `
        <tr>
          <td class="px" ${cell('padding:36px 24px 0; mso-padding-alt:36px 48px 0; font-family:' + FONT + ';')}>
            <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0">
              <tr>
                <td valign="middle" style="font-family:${FONT};">${logo}</td>
                <td valign="middle" align="right" style="font-family:${FONT};">${socHtml}</td>
              </tr>
            </table>
            <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="margin-top:28px;">
              <tr><td height="2" bgcolor="${f.line}" style="height:2px; background-color:${f.line}; font-size:2px; line-height:2px;">&nbsp;</td></tr>
            </table>
          </td>
        </tr>${colsHtml}
        <tr><td height="12" bgcolor="${f.bg}" style="height:12px; background-color:${f.bg}; font-size:0; line-height:0;">&nbsp;</td></tr>`;
}

// Motivo e descadastro, fora da folha, sobre o fundo cinza
function legalNote(b, s) {
  const C = '#48566d';
  const links = [['Descadastrar', s.unsubscribeUrl], ['Preferências', s.preferencesUrl], ['Política de privacidade', s.privacyUrl]]
    .filter(([, u]) => u).map(([l, u]) => `<a class="t-ink2" href="${esc(u)}" target="_blank" style="color:${C}; text-decoration:underline;">${l}</a>`).join('&nbsp;&nbsp;&nbsp;&nbsp;');
  if (!s.reason && !links) return '';
  return `
  <tr>
    <td align="center" class="outer" style="padding:0 0 32px;">
      <!--[if mso]><table role="presentation" align="center" width="600" cellpadding="0" cellspacing="0" border="0"><tr><td><![endif]-->
      <table role="presentation" align="center" width="100%" cellpadding="0" cellspacing="0" border="0" style="max-width:600px;">
        <tr>
          <td class="px" align="center" style="padding:8px 24px 0; mso-padding-alt:8px 48px 0; font-family:${FONT}; text-align:center;">
            ${s.reason ? `<p class="t-ink2" style="margin:0; font-size:12px; line-height:18px; color:${C};">${esc(s.reason)}</p>` : ''}
            ${links ? `<p class="t-ink2" style="margin:${s.reason ? '8px' : '0'} 0 0; font-size:12px; line-height:18px; color:${C};">${links}</p>` : ''}
          </td>
        </tr>
      </table>
      <!--[if mso]></td></tr></table><![endif]-->
    </td>
  </tr>`;
}

function renderBlocks(blocks, b, s, hasTitle) {
  let prev = null;
  return (blocks || []).map((blk, i) => {
    const def = BLOCKS[blk.type];
    if (!def) return '';
    const top = i === 0 ? (hasTitle === 'title' ? 40 : hasTitle === 'label' ? 20 : 40) : spacing(blk.type, prev, false);
    prev = blk.type;
    return `
<!-- ===== MÓDULO: ${def.label.toUpperCase()} ===== -->` + def.render({ ...defaults(blk.type), ...(blk.fields || {}) }, { top, b, s });
  }).join('\n');
}

// doc: {brand, subject, preheader, blocks}; settings: dados da marca
function buildEmail({ doc, settings, preview, dark, assetBase, logoScale }) {
  const b = BRANDS[doc.brand] || BRANDS.grupo;
  const s = { ...settingsFor(b.key, settings) };
  const k = Number(logoScale) > 0 ? Number(logoScale) / 100 : 1;
  if (k !== 1) { s.logoWidth = String(Math.round((parseInt(s.logoWidth, 10) || 136) * k)); s.logoHeight = String(Math.round((parseInt(s.logoHeight, 10) || 50) * k)); }
  let logo = s.logoUrl;
  let footLogo = b.foot.logo;
  if (!footLogo) footLogo = preview && b.previewFootLogo ? new URL(b.previewFootLogo, assetBase || window.location.href).href : '[URL_LOGO_BRANCO]';
  if (!logo) logo = preview ? new URL(b.previewLogo, assetBase || window.location.href).href : '[URL_LOGO]';
  const subject = doc.subject || '';
  let html = head(subject, b) + `

<body class="body bg-body" style="margin:0; padding:0; width:100%; background-color:#f1f3f6; -webkit-text-size-adjust:100%; -ms-text-size-adjust:100%;">
<div role="article" aria-roledescription="email" aria-label="${esc(subject)}" lang="pt-BR">
<div style="display:none; font-size:1px; line-height:1px; max-height:0; max-width:0; opacity:0; overflow:hidden; mso-hide:all;">
  ${esc(doc.preheader || '')}
  &#847;&zwnj;&nbsp;&#847;&zwnj;&nbsp;&#847;&zwnj;&nbsp;&#847;&zwnj;&nbsp;&#847;&zwnj;&nbsp;&#847;&zwnj;&nbsp;&#847;&zwnj;&nbsp;&#847;&zwnj;&nbsp;&#847;&zwnj;&nbsp;&#847;&zwnj;&nbsp;&#847;&zwnj;&nbsp;&#847;&zwnj;&nbsp;
</div>
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" class="bg-body" bgcolor="#f1f3f6" style="background-color:#f1f3f6;">
<!-- HEADER: faixa na cor da marca com o topo da folha -->
  <tr>
    <td align="center" class="top-band" bgcolor="${b.band || b.accent}" style="padding:40px 0 0; background-color:${b.band || b.accent};">
      <!--[if mso]><table role="presentation" align="center" width="600" cellpadding="0" cellspacing="0" border="0"><tr><td><![endif]-->
      <table role="presentation" align="center" width="100%" cellpadding="0" cellspacing="0" border="0" class="bg-sheet" bgcolor="#ffffff" style="max-width:600px; background-color:#ffffff;">
        <tr>
          <td class="px hdr-pad" align="left" style="padding:32px 24px 0; mso-padding-alt:32px 48px 0;">
            ${logoBlock(b, s, logo)}
            <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0">
              <tr><td height="28" style="height:28px; font-size:0; line-height:0;">&nbsp;</td></tr>
              <tr><td class="line" height="1" bgcolor="#dbe0e5" style="height:1px; background-color:#dbe0e5; font-size:1px; line-height:1px;">&nbsp;</td></tr>
            </table>
          </td>
        </tr>
      </table>
      <!--[if mso]></td></tr></table><![endif]-->
    </td>
  </tr>
  <tr>
    <td align="center" class="outer" style="padding:0 0 20px;">
      <!--[if mso]><table role="presentation" align="center" width="600" cellpadding="0" cellspacing="0" border="0"><tr><td><![endif]-->
      <table role="presentation" align="center" width="100%" cellpadding="0" cellspacing="0" border="0" class="bg-sheet" bgcolor="#ffffff" style="max-width:600px; background-color:#ffffff;">${header(b, s, doc)}
<!-- CONTEÚDO -->${renderBlocks(doc.blocks, b, s, (String(doc.headerTitle || '').trim() || String(doc.headerHighlight || '').trim()) ? 'title' : '')}
        <tr><td class="pb-l" style="padding:0 0 56px; font-size:0; line-height:0;">&nbsp;</td></tr>
<!-- RODAPÉ -->${footer(b, s, footLogo)}
      </table>
      <!--[if mso]></td></tr></table><![endif]-->
    </td>
  </tr>${legalNote(b, s)}
</table>
</div>
</body>
</html>`;
  html = html.split('{marca}').join(esc(b.name));
  if (s.siteUrl) html = html.replace(/\[URL_(?!DESCADASTRO|LOGO)[A-Z0-9_]*\]/g, esc(s.siteUrl));
  if (!preview) html = finish(html);
  return html;
}

// Acabamento para envio: remove comentários comuns (mantém os condicionais do Outlook),
// tira a indentação, converte acentos em entidades e quebra linhas longas (limite SMTP de 998 caracteres)
function finish(html) {
  let out = html.replace(/<!--(?!\[if|<!\[endif|>)[\s\S]*?-->/g, '');
  out = out.split('\n').map((l) => l.trim()).filter((l) => l.length).join('\n');
  out = out.replace(/[\u0080-\uffff]/g, (c) => '&#' + c.charCodeAt(0) + ';');
  out = out.split('\n').map((line) => {
    const parts = [];
    while (line.length > 900) {
      let cut = line.lastIndexOf(' ', 900);
      if (cut < 200) cut = line.indexOf(' ', 900);
      if (cut < 0) break;
      parts.push(line.slice(0, cut));
      line = line.slice(cut + 1);
    }
    parts.push(line);
    return parts.join('\n');
  }).join('\n');
  return out;
}

function placeholders(html) {
  const set = new Set();
  (String(html).replace(/<style[\s\S]*?<\/style>/gi, '').replace(/&#(\d+);/g, (m, n) => String.fromCharCode(+n)).match(/\[[^\[\]<>\n]{1,60}\]/g) || []).forEach((m) => { if (!/^\[(if |endif)/i.test(m)) set.add(m); });
  return Array.from(set);
}

export { buildEmail, finish, placeholders };
