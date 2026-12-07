// Motor do gerador de e-mail Triex: marcas, blocos, presets e montagem do HTML.
// Saída: tabelas + CSS inline, 600 px, responsivo.
export { esc, stripTags, cleanRich } from './text.js';
export { BRANDS, BRAND_ORDER, BRAND_FIELDS, FIXED_KEYS, settingsFor } from './brands.js';
export { BLOCKS, BLOCK_ORDER, defaults } from './blocks.js';
export { buildEmail, placeholders } from './build.js';
export { PRESETS, PRESET_ORDER } from './presets.js';
export { store } from './store.js';
