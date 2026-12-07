import { useState } from 'react';
import { BLOCKS, BLOCK_ORDER, BRANDS, BRAND_ORDER, PRESETS, PRESET_ORDER, defaults, stripTags } from '../../email/index.js';
import { DashedButton, Field, IconButton, Select, TextButton, cx } from '../../components/ui/index.js';
import { ActionIcon, BlockIcon } from './icons.jsx';
import { withBrand } from './doc.js';

const QUICK = [
  ['headline', 'Título'],
  ['paragraph', 'Parágrafo'],
  ['highlight', 'Destaque'],
  ['button', 'Botão'],
  ['signature', 'Assinatura'],
];

function blockPreview(b, brand) {
  const def = BLOCKS[b.type];
  if (!def) return '';
  try {
    return withBrand(stripTags(def.preview({ ...defaults(b.type), ...b.fields }) || ''), brand);
  } catch (e) {
    return '';
  }
}

export function StructurePanel({ g, onSavePreset, onOpenPresets }) {
  const { doc, presets, selectedId } = g;
  const [palette, setPalette] = useState(false);
  const [drag, setDrag] = useState({ id: null, over: null });
  const n = doc.blocks.length;

  const customKeys = Object.keys(presets).sort((a, b) => (presets[b].createdAt || 0) - (presets[a].createdAt || 0));
  const isCustom = !!presets[doc.presetKey];

  const add = (type) => { g.addBlock(type); setPalette(false); };
  const endDrag = () => setDrag({ id: null, over: null });
  const dropAt = (idx) => (e) => {
    e.preventDefault();
    if (drag.id) g.dropBlock(drag.id, idx);
    endDrag();
  };
  const overAt = (idx) => (e) => {
    e.preventDefault();
    if (drag.over !== idx) setDrag((d) => ({ ...d, over: idx }));
  };
  const stop = (fn) => (e) => { e.stopPropagation(); fn(); };

  return (
    <aside className="gen-side gen-side--left" aria-label="Estrutura do e-mail">
      <div className="gen-setup">
        <Field label="Marca">
          <Select strong value={doc.brand} onChange={(e) => g.setBrand(e.target.value)}>
            {BRAND_ORDER.map((k) => <option key={k} value={k}>{BRANDS[k].name}</option>)}
          </Select>
        </Field>
        <Field label="Preset">
          <Select strong value={doc.presetKey || ''} onChange={(e) => g.loadPreset(e.target.value)}>
            <option value="" disabled>Selecione um preset</option>
            <optgroup label="Padrão">
              {PRESET_ORDER.map((k) => <option key={k} value={k}>{PRESETS[k].name}</option>)}
            </optgroup>
            {customKeys.length > 0 && (
              <optgroup label="Meus presets">
                {customKeys.map((k) => <option key={k} value={k}>{presets[k].name}</option>)}
              </optgroup>
            )}
          </Select>
        </Field>
        <div className="gen-setup__links">
          <TextButton onClick={onSavePreset}>Salvar como preset</TextButton>
          {isCustom && <TextButton onClick={g.updatePreset}>Atualizar preset</TextButton>}
          {customKeys.length > 0 && <TextButton onClick={onOpenPresets}>Meus presets</TextButton>}
        </div>
      </div>

      <div className="gen-struct__head">
        <h2 className="gen-side__title">Estrutura</h2>
        <span className="gen-struct__count">{n} {n === 1 ? 'bloco' : 'blocos'}</span>
      </div>

      <ol className="gen-struct__list">
        {n === 0 && <li className="gen-struct__empty">Sem blocos. Adicione o primeiro abaixo ou escolha um preset.</li>}
        {doc.blocks.map((b, i) => {
          const selected = b.id === selectedId;
          const label = BLOCKS[b.type] ? BLOCKS[b.type].label : b.type;
          return (
            <li key={b.id} onDragOver={overAt(i)} onDrop={dropAt(i)} style={{ paddingTop: 2 }}>
              <div className={cx('gen-drop', drag.id && drag.over === i && 'is-active')} />
              <div
                className={cx('gen-block', selected && 'is-selected')}
                draggable
                onDragStart={(e) => {
                  e.dataTransfer.effectAllowed = 'move';
                  try { e.dataTransfer.setData('text/plain', b.id); } catch (err) { /* noop */ }
                  setDrag({ id: b.id, over: null });
                }}
                onDragEnd={endDrag}
                onClick={() => g.setSelectedId(b.id)}
              >
                <span className="gen-block__num">{String(i + 1).padStart(2, '0')}</span>
                <div className="gen-block__icon"><BlockIcon type={b.type} /></div>
                <div className="gen-block__text">
                  <button type="button" className="gen-block__label" aria-pressed={selected} onClick={stop(() => g.setSelectedId(b.id))}>{label}</button>
                  <div className="gen-block__preview">{blockPreview(b, doc.brand) || 'Sem conteúdo'}</div>
                </div>
                {selected && (
                  <div className="gen-block__actions">
                    {i > 0 && <IconButton label="Subir" onClick={stop(() => g.moveBlock(b.id, -1))}><ActionIcon kind="up" /></IconButton>}
                    {i < n - 1 && <IconButton label="Descer" onClick={stop(() => g.moveBlock(b.id, 1))}><ActionIcon kind="down" /></IconButton>}
                    <IconButton label="Duplicar" onClick={stop(() => g.duplicateBlock(b.id))}><ActionIcon kind="dup" /></IconButton>
                    <IconButton label="Excluir" onClick={stop(() => g.removeBlock(b.id))}><ActionIcon kind="del" /></IconButton>
                  </div>
                )}
              </div>
            </li>
          );
        })}
        <li className="gen-struct__end" onDragOver={overAt(n)} onDrop={dropAt(n)}>
          <div className={cx('gen-drop', drag.id && drag.over === n && 'is-active')} />
        </li>
      </ol>

      <div className="gen-add">
        <div className="gen-add__label">Adição rápida</div>
        <div className="gen-add__quick">
          {QUICK.map(([type, label]) => (
            <button key={type} type="button" className="gen-add__quickbtn" title={BLOCKS[type].label} onClick={() => add(type)}>
              <BlockIcon type={type} />
              <span>{label}</span>
            </button>
          ))}
        </div>
        {palette && (
          <div className="gen-add__palette">
            {BLOCK_ORDER.map((type) => (
              <button key={type} type="button" className="gen-add__palbtn" title={BLOCKS[type].desc} onClick={() => add(type)}>
                <BlockIcon type={type} size={18} />
                <span>{BLOCKS[type].label}</span>
              </button>
            ))}
          </div>
        )}
        <DashedButton block aria-expanded={palette} onClick={() => setPalette((p) => !p)}>
          {palette ? 'Fechar' : 'Todos os blocos'}
        </DashedButton>
      </div>
    </aside>
  );
}
