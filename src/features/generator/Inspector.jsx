import { BLOCKS, BRANDS } from '../../email/index.js';
import { Button, DashedButton, Field, Select, TextArea, TextButton, TextInput } from '../../components/ui/index.js';
import { RichTextField } from './RichTextField.jsx';

/** Painel direito: dados do e-mail ou campos do bloco selecionado. */
export function Inspector({ g, logoMissing, onEditFooter }) {
  return (
    <aside className="gen-side gen-side--right" aria-label="Edição">
      {g.selected ? <BlockForm g={g} block={g.selected} /> : <EmailForm g={g} logoMissing={logoMissing} onEditFooter={onEditFooter} />}
    </aside>
  );
}

function EmailForm({ g, logoMissing, onEditFooter }) {
  const { doc, setMeta } = g;
  const phLen = (doc.preheader || '').length;
  const on = (key) => (e) => setMeta(key, e.target.value);

  return (
    <>
      <div className="gen-side__head">
        <h2 className="gen-side__title">E-mail</h2>
      </div>
      <div className="gen-side__scroll">
        <Field label="Assunto">
          <TextInput value={doc.subject} onChange={on('subject')} placeholder="Aparece na caixa de entrada" />
        </Field>
        <Field label="Pré-header">
          <TextArea rows={3} value={doc.preheader} onChange={on('preheader')} placeholder="Texto que aparece ao lado do assunto, até cerca de 90 caracteres" />
          <span className="gen-count" style={{ color: phLen > 100 ? 'var(--text-ink)' : undefined }}>
            {phLen} caracteres{phLen > 100 ? ', acima do recomendado' : ''}
          </span>
        </Field>

        <div className="gen-group">
          <span className="gen-group__title">Cabeçalho</span>
          <Field label="Título">
            <TextArea rows={2} value={doc.headerTitle || ''} onChange={on('headerTitle')} placeholder="Abertura do e-mail, logo abaixo da logo" />
          </Field>
          <Field label="Trecho em destaque" help="Continua o título, na cor da marca.">
            <TextInput value={doc.headerHighlight || ''} onChange={on('headerHighlight')} placeholder="Opcional" />
          </Field>
          <Field label="Imagem ao lado do título" help="Exibida a 112 px de largura, à direita do título. Use 224 px de largura para telas de alta resolução.">
            <TextInput value={doc.headerImage || ''} onChange={on('headerImage')} placeholder="URL de PNG hospedado, opcional" />
          </Field>
        </div>

        <div className="gen-group gen-group--tight">
          <div className="gen-group__head">
            <span className="gen-group__title">Rodapé</span>
            <span className="gen-group__aside">{(BRANDS[doc.brand] || BRANDS.grupo).name}</span>
          </div>
          <p className="gen-note">Motivo do recebimento exibido no rodapé. Ficam salvos neste navegador, separados por marca.</p>
          {logoMissing && (
            <p className="gen-note gen-note--ink"><strong>Logo sem URL pública.</strong> A pré-visualização usa a logo local; informe a URL hospedada antes de enviar.</p>
          )}
          <div><Button size="compact" onClick={onEditFooter}>Editar rodapé</Button></div>
        </div>

        <div className="gen-group gen-group--note">
          <span className="gen-group__title">Marcadores</span>
          <p className="gen-note">Texto entre colchetes, como [Nome] ou [URL_DESCADASTRO], fica no HTML para ser trocado pela variável da plataforma de envio. {'{marca}'} vira o nome da marca selecionada.</p>
        </div>
        <p className="gen-note gen-note--muted">Selecione um bloco à esquerda para editar o conteúdo.</p>
      </div>
    </>
  );
}

function BlockForm({ g, block }) {
  const def = BLOCKS[block.type];
  const fields = def ? def.fields : [];

  return (
    <>
      <div className="gen-side__head">
        <h2 className="gen-side__title">{def ? def.label : block.type}</h2>
        <TextButton onClick={() => g.setSelectedId(null)}>Dados do e-mail</TextButton>
      </div>
      <div className="gen-side__scroll">
        {def && <p className="gen-note">{def.desc}</p>}
        {fields.length === 0 && <p className="gen-note gen-note--muted">Este bloco não tem campos editáveis.</p>}
        {fields.map((f) => (
          <BlockField key={block.id + ':' + f.key} g={g} block={block} field={f} />
        ))}
      </div>
    </>
  );
}

function BlockField({ g, block, field: f }) {
  const v = block.fields[f.key];
  const set = (val) => g.updateField(block.id, f.key, val);
  const onInput = (e) => set(e.target.value);
  // Rich text e itens não ficam dentro de <label>: têm vários controles.
  const as = f.type === 'rich' || f.type === 'items' ? 'div' : 'label';

  return (
    <Field label={f.label} help={f.help} as={as}>
      {f.type === 'text' && <TextInput value={v == null ? '' : v} onChange={onInput} />}
      {f.type === 'textarea' && <TextArea rows={f.rows || 3} value={v == null ? '' : v} onChange={onInput} />}
      {f.type === 'select' && (
        <Select value={v == null ? '' : v} onChange={onInput}>
          {(f.options || []).map((o) => <option key={o} value={o}>{o}</option>)}
        </Select>
      )}
      {f.type === 'rich' && <RichTextField label={f.label} value={v} onChange={set} ask={g.ask} />}
      {f.type === 'items' && <ItemsField items={Array.isArray(v) ? v : []} op={(fn) => g.updateItems(block.id, f.key, fn)} />}
    </Field>
  );
}

function ItemsField({ items, op }) {
  return (
    <div className="gen-items">
      {items.map((it, idx) => (
        <div key={idx} className="gen-item">
          <div className="gen-item__head">
            <span className="gen-item__num">Item {String(idx + 1).padStart(2, '0')}</span>
            <div className="gen-item__actions">
              {idx > 0 && <TextButton onClick={() => op((a) => { [a[idx - 1], a[idx]] = [a[idx], a[idx - 1]]; return a; })}>Subir</TextButton>}
              {idx < items.length - 1 && <TextButton onClick={() => op((a) => { [a[idx + 1], a[idx]] = [a[idx], a[idx + 1]]; return a; })}>Descer</TextButton>}
              <TextButton onClick={() => op((a) => a.filter((_, k) => k !== idx))}>Excluir</TextButton>
            </div>
          </div>
          <TextInput strong aria-label={'Título do item ' + (idx + 1)} value={it.title || ''} placeholder="Título do item"
            onChange={(e) => { const val = e.target.value; op((a) => { a[idx].title = val; return a; }); }} />
          <TextArea rows={2} aria-label={'Descrição do item ' + (idx + 1)} value={it.desc || ''} placeholder="Descrição curta"
            onChange={(e) => { const val = e.target.value; op((a) => { a[idx].desc = val; return a; }); }} />
        </div>
      ))}
      <DashedButton onClick={() => op((a) => [...a, { title: 'Novo ponto-chave', desc: '' }])}>Adicionar item</DashedButton>
    </div>
  );
}
