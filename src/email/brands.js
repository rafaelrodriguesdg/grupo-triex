// Marcas: cores, logos, rodapé e dados fixos por marca.
import { S3 } from './constants.js';

// ---------- marcas ----------
const BRANDS = {
  grupo: {
    key: 'grupo', name: 'Grupo Triex', isGroup: true,
    accent: '#3d894b', accentText: '#3e764c', accentSmall: '#3e764c', accentDark: '#7fc28d', onNavy: '#7fc28d', band: '#002048', btn: '#002048', btnHover: '#0b3470', btnDark: '#3e764c',
    previewLogo: 'assets/logos/grupo-triex.svg',
    foot: { bg: '#002048', line: '#3d894b', deep: '#00183a', logo: 'https://triexenergia-public.s3.sa-east-1.amazonaws.com/imagens/logo-grupo-triex-branca-assinatura.png', w: 120, h: 44 }, previewFootLogo: '',
    defaults: {
      siteUrl: 'https://grupotriex.com.br',
      logoUrl: S3 + 'logo_triex_grupo.jpeg', logoWidth: '136', logoHeight: '50',
      logoDarkUrl: S3 + 'grupo-triex_branca.png',
      phone: '(11) 3000-1000', email: 'contato@grupotriex.com.br',
      linkedin: 'https://www.linkedin.com/company/grupotriex', instagram: 'https://www.instagram.com/grupotriex', youtube: 'https://www.youtube.com/@grupotriex',
      reason: 'Você recebeu este e-mail porque [motivo do cadastro].',
      unsubscribeUrl: '[URL_DESCADASTRO]', preferencesUrl: 'https://grupotriex.com.br/preferencias', privacyUrl: 'https://grupotriex.com.br/politica-de-privacidade',
    },
  },
  energia: {
    key: 'energia', name: 'Triex Energia',
    accent: '#ea5b1c', accentText: '#ea5b1c', accentSmall: '#002048', accentDark: '#f4a27c', onNavy: '#ea5b1c', btn: '#ea5b1c', btnHover: '#c94a12', btnDark: '#ea5b1c',
    previewLogo: 'assets/logos/triex-energia.svg',
    foot: { bg: '#002048', line: '#ea5b1c', deep: '#00183a', logo: 'https://triexenergia-public.s3.sa-east-1.amazonaws.com/imagens/logo-energia-branca.png', w: 88, h: 41 }, previewFootLogo: '',
    defaults: {
      siteUrl: 'https://triexenergia.com.br',
      logoUrl: S3 + 'logo_triex_energia.png', logoWidth: '106', logoHeight: '48', logoDarkUrl: '',
      phone: '(31) 99761-0681', email: 'contato@triexenergia.com.br',
      linkedin: 'https://www.linkedin.com/company/triexenergia', instagram: 'https://www.instagram.com/triexenergia', youtube: 'https://www.youtube.com/@triexenergia',
      reason: 'Você recebeu este e-mail porque [motivo do cadastro].',
      unsubscribeUrl: '[URL_DESCADASTRO]', preferencesUrl: 'https://triexenergia.com.br/preferencias', privacyUrl: 'https://triexenergia.com.br/politica-de-privacidade',
    },
  },
  acucar: {
    key: 'acucar', name: 'Triex Açúcar',
    accent: '#346ab1', accentText: '#346ab1', accentSmall: '#346ab1', accentDark: '#9dbbe6', onNavy: '#9dbbe6', btn: '#346ab1', btnHover: '#2a5791', btnDark: '#346ab1',
    previewLogo: 'assets/logos/triex-acucar.svg',
    foot: { bg: '#002048', line: '#346ab1', deep: '#00183a', logo: 'https://triexenergia-public.s3.sa-east-1.amazonaws.com/imagens/logo-acucar-branca.png', w: 88, h: 41 }, previewFootLogo: '',
    defaults: {
      siteUrl: 'https://triexacucar.com.br',
      logoUrl: S3 + 'logo_triex_acucar.jpeg', logoWidth: '106', logoHeight: '48', logoDarkUrl: '',
      phone: '(16) 3600-2000', email: 'contato@triexacucar.com.br',
      linkedin: 'https://www.linkedin.com/company/triexacucar', instagram: 'https://www.instagram.com/triexacucar', youtube: 'https://www.youtube.com/@triexacucar',
      reason: 'Você recebeu este e-mail porque [motivo do cadastro].',
      unsubscribeUrl: '[URL_DESCADASTRO]', preferencesUrl: 'https://triexacucar.com.br/preferencias', privacyUrl: 'https://triexacucar.com.br/politica-de-privacidade',
    },
  },
  etanol: {
    key: 'etanol', name: 'Triex Etanol',
    accent: '#237f45', accentText: '#237f45', accentSmall: '#237f45', accentDark: '#7fc79a', onNavy: '#7fc79a', btn: '#237f45', btnHover: '#1b6637', btnDark: '#237f45',
    previewLogo: 'assets/logos/triex-etanol.svg',
    foot: { bg: '#002048', line: '#237f45', deep: '#00183a', logo: 'https://triexenergia-public.s3.sa-east-1.amazonaws.com/imagens/logo-etanol-branca.png', w: 88, h: 41 }, previewFootLogo: '',
    defaults: {
      siteUrl: 'https://triexetanol.com.br',
      logoUrl: S3 + 'logo_triex_etanol.jpeg', logoWidth: '106', logoHeight: '48', logoDarkUrl: '',
      phone: '(34) 3300-3000', email: 'contato@triexetanol.com.br',
      linkedin: 'https://www.linkedin.com/company/triexetanol', instagram: 'https://www.instagram.com/triexetanol', youtube: 'https://www.youtube.com/@triexetanol',
      reason: 'Você recebeu este e-mail porque [motivo do cadastro].',
      unsubscribeUrl: '[URL_DESCADASTRO]', preferencesUrl: 'https://triexetanol.com.br/preferencias', privacyUrl: 'https://triexetanol.com.br/politica-de-privacidade',
    },
  },
};
const BRAND_ORDER = ['grupo', 'energia', 'acucar', 'etanol'];
// Dados fixos por marca: não editáveis no gerador
const FIXED_KEYS = ['logoUrl', 'logoWidth', 'logoHeight', 'logoDarkUrl', 'footerLogoUrl', 'siteUrl', 'phone', 'email', 'linkedin', 'instagram', 'youtube', 'unsubscribeUrl', 'preferencesUrl', 'privacyUrl'];
function settingsFor(key, saved) {
  const b = BRANDS[key] || BRANDS.grupo;
  const out = { ...b.defaults, ...(saved || {}) };
  FIXED_KEYS.forEach((k) => { out[k] = b.defaults[k]; });
  return out;
}

const BRAND_FIELDS = [
  { title: 'Rodapé', fields: [
    { key: 'reason', label: 'Motivo do recebimento' },
    { key: 'whatsapp', label: 'Ícone do WhatsApp ao lado do telefone', type: 'toggle', help: 'O telefone passa a abrir uma conversa no WhatsApp.' },
  ] },
];

export { BRANDS, BRAND_ORDER, FIXED_KEYS, settingsFor, BRAND_FIELDS };
