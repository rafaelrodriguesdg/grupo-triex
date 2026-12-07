// Blocos do e-mail: campos editáveis, prévia na lista e renderização em tabelas.
import { FONT, IMG_HERO, IMG_SECTION } from './constants.js';
import { esc, stripTags, cleanRich, rich, paras } from './text.js';

// ---------- peças ----------
function ptCls(top) { return top >= 56 ? ' pt-l' : top >= 48 ? ' pt-m' : ''; }
function textRow(top, inner) {
  return `
        <tr>
          <td class="px${ptCls(top)}" style="padding:${top}px 24px 0; mso-padding-alt:${top}px 48px 0; font-family:${FONT};">
            ${inner}
          </td>
        </tr>`;
}
function button(label, url, b) {
  const l = esc(label), u = esc(url || '#'), bg = (b && b.btn) || '#002048';
  const w = Math.max(150, Math.round(String(label).length * 8.8 + 52));
  return `<table role="presentation" class="btn-table" cellpadding="0" cellspacing="0" border="0">
                <tr>
                  <td class="btn-cell" align="center" bgcolor="${bg}" style="border-radius:8px; background-color:${bg};">
                    <!--[if mso]>
                    <v:roundrect xmlns:v="urn:schemas-microsoft-com:vml" xmlns:w="urn:schemas-microsoft-com:office:word" href="${u}" style="height:48px; v-text-anchor:middle; width:${w}px;" arcsize="17%" stroke="f" fillcolor="${bg}">
                      <w:anchorlock/>
                      <center style="color:#ffffff; font-family:Arial,sans-serif; font-size:16px; font-weight:bold;">${l}</center>
                    </v:roundrect>
                    <![endif]-->
                    <!--[if !mso]><!-->
                    <a href="${u}" target="_blank" class="btn" style="display:inline-block; padding:15px 24px; font-family:${FONT}; font-size:16px; line-height:18px; font-weight:bold; letter-spacing:0.1px; color:#ffffff; text-decoration:none; border-radius:8px; background-color:${bg};">${l}</a>
                    <!--<![endif]-->
                  </td>
                </tr>
              </table>`;
}
function buttonRow(top, label, url, support, b) {
  if (!support) {
    return `
        <tr>
          <td class="px" align="left" style="padding:${top}px 24px 0; mso-padding-alt:${top}px 48px 0;">
            ${button(label, url, b)}
          </td>
        </tr>`;
  }
  return `
        <tr>
          <td class="px" align="left" style="padding:${top}px 24px 0; mso-padding-alt:${top}px 48px 0; font-size:0; line-height:0;">
            <!--[if mso]><table role="presentation" cellpadding="0" cellspacing="0" border="0"><tr><td valign="middle"><![endif]-->
            <div class="btn-wrap" style="display:inline-block; vertical-align:middle;">
              ${button(label, url, b)}
            </div>
            <!--[if mso]></td><td width="28">&nbsp;</td><td valign="middle" width="220"><![endif]-->
            <div class="support t-ink3" style="display:inline-block; vertical-align:middle; max-width:220px; padding-left:28px; font-family:${FONT}; font-size:13px; line-height:19px; color:#626d7f;">${esc(support)}</div>
            <!--[if mso]></td></tr></table><![endif]-->
          </td>
        </tr>`;
}
function textLink(label, url, b) {
  return `<a href="${esc(url || '#')}" target="_blank" style="color:#002048; text-decoration:none; font-weight:bold;"><span class="tlink t-ink" style="color:#002048; border-bottom:2px solid ${b.accent}; padding-bottom:3px;">${esc(label)}</span></a>`;
}
function img(url, alt, width, extra) {
  return `<img class="img-full" src="${esc(url)}" width="${width}" alt="${esc(alt)}" style="display:block; width:100%; max-width:${width}px; height:auto; border:0; border-radius:8px; background-color:#ebedf0; color:#626d7f; font-family:Arial,sans-serif; font-size:13px;${extra || ''}">`;
}
function bodyParas(html, size, lh, firstMargin) {
  return paras(html).map((p, i) => `<p class="t-ink2" style="margin:${i === 0 ? firstMargin : '12px 0 0'}; font-size:${size}px; line-height:${lh}px; color:#48566d; mso-line-height-rule:exactly;">${rich(p)}</p>`).join('\n              ');
}

// ---------- blocos ----------
const BLOCKS = {
  hero: {
    label: 'Hero', desc: 'Título principal, parágrafo, botão com texto de apoio e imagem. Use uma vez, no topo.',
    fields: [
      { key: 'title', label: 'Título', type: 'textarea', rows: 2, default: 'Título principal da mensagem em até duas linhas' },
      { key: 'lead', label: 'Parágrafo de abertura', type: 'rich', default: 'Parágrafo introdutório que apresenta o assunto e o motivo do contato. Duas ou três linhas bastam para contextualizar a leitura.' },
      { key: 'btnLabel', label: 'Texto do botão', type: 'text', default: 'Conheça a solução', help: 'Deixe em branco para ocultar o botão.' },
      { key: 'btnUrl', label: 'Link do botão', type: 'text', default: '[URL_CTA_PRINCIPAL]' },
      { key: 'support', label: 'Texto de apoio', type: 'text', default: '', help: 'Opcional, ao lado do botão: prazo ou condição.' },
      { key: 'imgUrl', label: 'URL da imagem', type: 'text', default: IMG_HERO, help: 'Largura 1008 px (exibida a 504 px). Em branco, sem imagem.' },
      { key: 'imgAlt', label: 'Texto alternativo da imagem', type: 'text', default: 'Campo de cana-de-açúcar' },
    ],
    preview: (f) => f.title,
    render: (f, c) => {
      let h = textRow(c.top,
        `<h1 class="h1 t-ink" style="margin:0; font-size:40px; line-height:44px; font-weight:bold; letter-spacing:-1.2px; color:#002048; mso-line-height-rule:exactly;">${esc(f.title)}</h1>` +
        (stripTags(f.lead) ? `\n              ` + paras(f.lead).map((p, i) => `<p class="lead t-ink2" style="margin:${i ? '12px' : '20px'} 0 0; font-size:18px; line-height:29px; color:#48566d; mso-line-height-rule:exactly;">${rich(p)}</p>`).join('') : ''));
      if (f.btnLabel) h += buttonRow(32, f.btnLabel, f.btnUrl, f.support, c.b);
      if (f.imgUrl) {
        const im = img(f.imgUrl, f.imgAlt, 504);
        h += `
        <tr>
          <td class="px" style="padding:${f.btnLabel ? 48 : 32}px 24px 0; mso-padding-alt:${f.btnLabel ? 48 : 32}px 48px 0;">
            ${f.btnUrl && f.btnLabel ? `<a href="${esc(f.btnUrl)}" target="_blank">${im}</a>` : im}
          </td>
        </tr>`;
      }
      return h;
    },
  },

  section: {
    label: 'Seção numerada', desc: 'Número, título, texto, link e imagem 4:5 ao lado. No celular a imagem desce para baixo do texto.',
    fields: [
      { key: 'num', label: 'Número', type: 'text', default: '01', help: 'Em branco para ocultar.' },
      { key: 'title', label: 'Título', type: 'text', default: 'Título da seção complementar' },
      { key: 'body', label: 'Texto', type: 'rich', default: 'Parágrafo que aprofunda um ponto da mensagem principal: um diferencial, um caso ou um detalhe da oferta.<br><br>Um segundo parágrafo, se necessário, mantém o texto em blocos curtos.' , help: 'Linha em branco separa parágrafos.' },
      { key: 'linkLabel', label: 'Texto do link', type: 'text', default: 'Saiba mais', help: 'Em branco para ocultar.' },
      { key: 'linkUrl', label: 'URL do link', type: 'text', default: '[URL_SECAO]' },
      { key: 'imgUrl', label: 'URL da imagem', type: 'text', default: IMG_SECTION, help: 'Proporção 4:5, 400 × 500 px. Em branco, o texto ocupa a largura toda.' },
      { key: 'imgAlt', label: 'Texto alternativo da imagem', type: 'text', default: 'Torres de transmissão de energia ao pôr do sol' },
    ],
    preview: (f) => [f.num, f.title].filter(Boolean).join(' '),
    render: (f, c) => {
      const b = c.b;
      let head = '';
      if (f.num) head += `<p class="num t-accent" style="margin:0; font-size:44px; line-height:44px; font-weight:400; letter-spacing:-1.5px; color:${b.accentText}; mso-line-height-rule:exactly;">${esc(f.num)}</p>\n              `;
      head += `<h2 class="h2 t-ink" style="margin:${f.num ? '20px' : '0'} 0 0; font-size:28px; line-height:32px; font-weight:bold; letter-spacing:-0.56px; color:#002048; mso-line-height-rule:exactly;">${esc(f.title)}</h2>`;
      const text = bodyParas(f.body, 16, 26, '0') +
        (f.linkLabel ? `\n                      <p style="margin:24px 0 0; font-size:16px; line-height:24px;">${textLink(f.linkLabel, f.linkUrl, b)}</p>` : '');
      let h = textRow(c.top, head);
      if (!f.imgUrl) {
        h += `
        <tr>
          <td class="px" style="padding:24px 24px 0; mso-padding-alt:24px 48px 0; font-family:${FONT};">
            ${text}
          </td>
        </tr>`;
        return h;
      }
      h += `
        <tr>
          <td class="px" style="padding:24px 24px 0; mso-padding-alt:24px 48px 0; font-size:0; line-height:0;">
            <!--[if mso]><table role="presentation" width="504" cellpadding="0" cellspacing="0" border="0"><tr><td width="272" valign="top"><![endif]-->
            <div class="col" style="display:inline-block; width:100%; max-width:272px; vertical-align:top;">
              <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0">
                <tr>
                  <td style="font-family:${FONT};">
                    ${text}
                  </td>
                </tr>
              </table>
            </div>
            <!--[if mso]></td><td width="232" valign="top"><![endif]-->
            <div class="col" style="display:inline-block; width:100%; max-width:232px; vertical-align:top;">
              <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0">
                <tr>
                  <td class="col-gap" align="right" style="padding-left:32px;">
                    <img class="img-full" src="${esc(f.imgUrl)}" width="200" alt="${esc(f.imgAlt)}" style="display:block; width:200px; max-width:100%; height:auto; border:0; border-radius:8px; background-color:#ebedf0; color:#626d7f; font-family:Arial,sans-serif; font-size:13px;">
                  </td>
                </tr>
              </table>
            </div>
            <!--[if mso]></td></tr></table><![endif]-->
          </td>
        </tr>`;
      return h;
    },
  },

  quote: {
    label: 'Frase de destaque', desc: 'Uma frase forte na cor da marca, com complemento opcional.',
    fields: [
      { key: 'text', label: 'Frase', type: 'textarea', rows: 3, default: 'Frase de destaque que resume, em uma linha forte, a ideia central desta comunicação.' },
      { key: 'source', label: 'Complemento ou fonte', type: 'text', default: '', help: 'Opcional.' },
    ],
    preview: (f) => f.text,
    render: (f, c) => textRow(c.top,
      `<p class="quote t-accent" style="margin:0; font-size:28px; line-height:35px; font-weight:bold; letter-spacing:-0.45px; color:${c.b.accentText}; mso-line-height-rule:exactly;">${esc(f.text)}</p>` +
      (f.source ? `\n              <p class="t-ink3" style="margin:16px 0 0; font-size:13px; line-height:19px; color:#626d7f;">${esc(f.source)}</p>` : '')),
  },

  numlist: {
    label: 'Lista numerada', desc: 'Pontos-chave numerados, com título e descrição curta.',
    fields: [
      { key: 'title', label: 'Título da lista', type: 'text', default: 'Título da lista de pontos-chave', help: 'Opcional.' },
      { key: 'items', label: 'Itens', type: 'items', default: [
        { title: 'Primeiro ponto-chave', desc: 'Descrição curta, em uma ou duas linhas.' },
        { title: 'Segundo ponto-chave', desc: 'Descrição curta, em uma ou duas linhas.' },
        { title: 'Terceiro ponto-chave', desc: 'Descrição curta, em uma ou duas linhas.' },
      ] },
    ],
    preview: (f) => (f.title ? f.title + ', ' : '') + (f.items || []).length + ' itens',
    render: (f, c) => {
      const items = (f.items || []).filter((it) => it && (it.title || it.desc));
      const rows = items.map((it, i) => {
        const last = i === items.length - 1;
        const pad = last ? '20px 0 0' : '20px 0';
        const bd = last ? '' : ' border-bottom:1px solid #dbe0e5;';
        const bdc = last ? '' : 'bd ';
        return `
              <tr>
                <td class="${bdc}t-accent-s" width="56" valign="top" style="width:56px; padding:${pad};${bd} font-family:${FONT}; font-size:20px; line-height:25px; font-weight:bold; color:${c.b.accentSmall};">${String(i + 1).padStart(2, '0')}</td>
                <td class="${bdc.trim()}" valign="top" style="padding:${pad};${bd} font-family:${FONT};">
                  ${it.title ? `<p class="t-ink" style="margin:0; font-size:19px; line-height:25px; font-weight:bold; color:#002048;">${esc(it.title)}</p>` : ''}
                  ${it.desc ? `<p class="t-ink2" style="margin:${it.title ? '4px' : '0'} 0 0; font-size:15px; line-height:23px; color:#48566d;">${esc(it.desc)}</p>` : ''}
                </td>
              </tr>`;
      }).join('');
      return textRow(c.top,
        (f.title ? `<h3 class="h3 t-ink" style="margin:0 0 8px; font-size:24px; line-height:29px; font-weight:bold; letter-spacing:-0.38px; color:#002048; mso-line-height-rule:exactly;">${esc(f.title)}</h3>\n              ` : '') +
        `<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0">${rows}
            </table>`);
    },
  },

  panel: {
    label: 'Painel de chamada', desc: 'Chamada para a ação de fechamento em painel névoa. Use no máximo um por e-mail.',
    fields: [
      { key: 'title', label: 'Título', type: 'text', default: 'Título da chamada para a ação' },
      { key: 'text', label: 'Texto', type: 'rich', default: 'Frase curta que reforça o próximo passo para quem está lendo.' },
      { key: 'btnLabel', label: 'Texto do botão', type: 'text', default: 'Fale com a equipe', help: 'Em branco para ocultar.' },
      { key: 'btnUrl', label: 'Link do botão', type: 'text', default: '[URL_CTA_FECHAMENTO]' },
    ],
    preview: (f) => f.title,
    render: (f, c) => `
        <tr>
          <td class="px${ptCls(c.top)}" style="padding:${c.top}px 24px 0; mso-padding-alt:${c.top}px 48px 0;">
            <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" class="bg-panel" bgcolor="#f1f3f6" style="background-color:#f1f3f6; border-radius:8px;">
              <tr>
                <td class="panel-pad panel-pad-l" style="padding:28px 24px 32px; mso-padding-alt:36px 36px 40px; font-family:${FONT};">
                  <h2 class="h2 t-ink" style="margin:0; font-size:26px; line-height:30px; font-weight:bold; letter-spacing:-0.52px; color:#002048; mso-line-height-rule:exactly;">${esc(f.title)}</h2>
                  ${stripTags(f.text) ? `<p class="t-ink2" style="margin:12px 0 0; font-size:16px; line-height:26px; color:#48566d; mso-line-height-rule:exactly;">${rich(cleanRich(f.text))}</p>` : ''}
                  ${f.btnLabel ? `<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0"><tr><td height="24" style="height:24px; font-size:0; line-height:0;">&nbsp;</td></tr></table>\n                    ${button(f.btnLabel, f.btnUrl, c.b)}` : ''}
                </td>
              </tr>
            </table>
          </td>
        </tr>`,
  },

  signature: {
    label: 'Assinatura', desc: 'Remetente da mensagem. Recomendado para prospecção e relacionamento.',
    fields: [
      { key: 'closing', label: 'Despedida', type: 'text', default: 'Atenciosamente,' },
      { key: 'name', label: 'Nome', type: 'text', default: '[Nome do remetente]' },
      { key: 'role', label: 'Cargo', type: 'text', default: '[Cargo]', help: 'Aparece seguido do nome da marca.' },
      { key: 'phone', label: 'Telefone', type: 'text', default: '[+55 00 0000-0000]', help: 'Opcional.' },
    ],
    preview: (f) => f.name,
    render: (f, c) => {
      const lines = [];
      lines.push(f.role ? esc(f.role) + ', {marca}' : '{marca}');
      if (f.phone) lines.push(esc(f.phone));
      return textRow(c.top,
        (f.closing ? `<p class="t-ink2" style="margin:0; font-size:16px; line-height:26px; color:#48566d;">${esc(f.closing)}</p>\n              ` : '') +
        `<p class="t-ink" style="margin:${f.closing ? '8px' : '0'} 0 0; font-size:16px; line-height:22px; font-weight:bold; color:#002048;">${esc(f.name)}</p>
            <p class="t-ink3" style="margin:4px 0 0; font-size:13px; line-height:19px; color:#626d7f;">${lines.join('<br>')}</p>`);
    },
  },

  divider: {
    label: 'Separador', desc: 'Linha fina entre seções.',
    fields: [],
    preview: () => 'Linha separadora',
    render: (f, c) => `
        <tr>
          <td class="px${ptCls(c.top)}" style="padding:${c.top}px 24px 0; mso-padding-alt:${c.top}px 48px 0;">
            <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0">
              <tr><td class="line" height="1" bgcolor="#dbe0e5" style="height:1px; background-color:#dbe0e5; font-size:1px; line-height:1px;">&nbsp;</td></tr>
            </table>
          </td>
        </tr>`,
  },

  headline: {
    label: 'Título', desc: 'Título avulso de seção.',
    fields: [
      { key: 'text', label: 'Texto', type: 'textarea', rows: 2, default: 'Título da seção' },
      { key: 'size', label: 'Tamanho', type: 'select', options: ['Grande', 'Médio', 'Pequeno'], default: 'Médio' },
    ],
    preview: (f) => f.text,
    render: (f, c) => {
      const S = { Grande: ['h1', 40, 44, -1.2], 'Médio': ['h2', 28, 32, -0.56], Pequeno: ['h3', 24, 29, -0.38] }[f.size] || ['h2', 28, 32, -0.56];
      const tag = S[0] === 'h1' ? 'h1' : S[0] === 'h2' ? 'h2' : 'h3';
      return textRow(c.top, `<${tag} class="${S[0]} t-ink" style="margin:0; font-size:${S[1]}px; line-height:${S[2]}px; font-weight:bold; letter-spacing:${S[3]}px; color:#002048; mso-line-height-rule:exactly;">${esc(f.text)}</${tag}>`);
    },
  },

  paragraph: {
    label: 'Parágrafo', desc: 'Texto corrido. Negrito e link pela barra do editor; linha em branco separa parágrafos.',
    fields: [
      { key: 'html', label: 'Texto', type: 'rich', default: 'Escreva aqui o seu parágrafo. Selecione um trecho e use a barra acima para aplicar <strong>negrito</strong> ou criar um link.' },
    ],
    preview: (f) => stripTags(f.html),
    render: (f, c) => textRow(c.top, bodyParas(f.html, 16, 26, '0')),
  },

  image: {
    label: 'Imagem', desc: 'Imagem na largura do conteúdo, com legenda opcional.',
    fields: [
      { key: 'url', label: 'URL da imagem', type: 'text', default: IMG_HERO, help: 'Largura 1008 px (exibida a 504 px).' },
      { key: 'alt', label: 'Texto alternativo', type: 'text', default: 'Descrição da imagem' },
      { key: 'link', label: 'Link ao clicar', type: 'text', default: '', help: 'Opcional.' },
      { key: 'caption', label: 'Legenda', type: 'text', default: '', help: 'Opcional.' },
    ],
    preview: (f) => f.alt || f.url,
    render: (f, c) => {
      const im = img(f.url, f.alt, 504);
      return `
        <tr>
          <td class="px${ptCls(c.top)}" style="padding:${c.top}px 24px 0; mso-padding-alt:${c.top}px 48px 0; font-family:${FONT};">
            ${f.link ? `<a href="${esc(f.link)}" target="_blank">${im}</a>` : im}
            ${f.caption ? `<p class="t-ink3" style="margin:12px 0 0; font-size:13px; line-height:19px; color:#626d7f;">${esc(f.caption)}</p>` : ''}
          </td>
        </tr>`;
    },
  },

  button: {
    label: 'Botão', desc: 'Botão primário (compatível com Outlook) ou link sublinhado na cor da marca.',
    fields: [
      { key: 'label', label: 'Texto', type: 'text', default: 'Saiba mais' },
      { key: 'url', label: 'Link', type: 'text', default: '[URL_CTA]' },
      { key: 'style', label: 'Estilo', type: 'select', options: ['Botão', 'Link'], default: 'Botão' },
      { key: 'support', label: 'Texto de apoio', type: 'text', default: '', help: 'Opcional, ao lado do botão.' },
    ],
    preview: (f) => f.label,
    render: (f, c) => {
      if (f.style === 'Link') {
        return textRow(c.top, `<p style="margin:0; font-size:16px; line-height:24px;">${textLink(f.label, f.url, c.b)}</p>`);
      }
      return buttonRow(c.top, f.label, f.url, f.support, c.b);
    },
  },

  highlight: {
    label: 'Destaque de valor ou data', desc: 'Rótulo e valor em destaque sobre névoa: validade, data de evento, preço.',
    fields: [
      { key: 'label', label: 'Rótulo', type: 'text', default: 'Validade da proposta' },
      { key: 'value', label: 'Valor', type: 'text', default: '[dd/mm/aaaa], 18h' },
      { key: 'note', label: 'Observação', type: 'text', default: 'Horário de Brasília', help: 'Opcional.' },
    ],
    preview: (f) => [f.label, f.value].filter(Boolean).join(': '),
    render: (f, c) => `
        <tr>
          <td class="px${ptCls(c.top)}" style="padding:${c.top}px 24px 0; mso-padding-alt:${c.top}px 48px 0;">
            <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" class="bg-panel" bgcolor="#f1f3f6" style="background-color:#f1f3f6; border-radius:8px;">
              <tr>
                <td class="panel-pad panel-pad-s" style="padding:24px; mso-padding-alt:24px 28px; font-family:${FONT};">
                  <p class="t-ink3" style="margin:0; font-size:13px; line-height:19px; letter-spacing:0.1px; color:#626d7f;">${esc(f.label)}</p>
                  <p class="hl t-ink" style="margin:6px 0 0; font-size:28px; line-height:34px; font-weight:bold; letter-spacing:-0.5px; color:#002048; mso-line-height-rule:exactly;">${esc(f.value)}</p>
                  ${f.note ? `<p class="t-ink3" style="margin:6px 0 0; font-size:13px; line-height:19px; color:#626d7f;">${esc(f.note)}</p>` : ''}
                </td>
              </tr>
            </table>
          </td>
        </tr>`,
  },
};
const BLOCK_ORDER = ['hero', 'section', 'quote', 'numlist', 'panel', 'highlight', 'headline', 'paragraph', 'image', 'button', 'divider', 'signature'];

function defaults(type) {
  const def = BLOCKS[type];
  const o = {};
  if (def) def.fields.forEach((f) => { o[f.key] = JSON.parse(JSON.stringify(f.default == null ? '' : f.default)); });
  return o;
}

function spacing(type, prev, first) {
  if (first) return type === 'paragraph' || type === 'headline' ? 48 : 56;
  if (type === 'divider') return 56;
  if (prev === 'divider') return 48;
  if (type === 'paragraph' && (prev === 'paragraph' || prev === 'headline')) return 16;
  if (type === 'button' && (prev === 'paragraph' || prev === 'headline' || prev === 'numlist')) return 32;
  if (type === 'signature') return 40;
  return 48;
}

export { BLOCKS, BLOCK_ORDER, defaults, spacing, button };
