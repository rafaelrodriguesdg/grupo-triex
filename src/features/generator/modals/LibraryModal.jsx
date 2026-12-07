import { useState } from 'react';
import { BRANDS } from '../../../email/index.js';
import { Button, Modal, TextButton, TextInput } from '../../../components/ui/index.js';
import { buildHtml, downloadFile, fmtDate, slug } from '../doc.js';

export function LibraryModal({ g, onImport, onClose }) {
  const [query, setQuery] = useState('');
  const { library, doc, brands } = g;
  const items = Object.values(library).sort((a, b) => (b.updatedAt || 0) - (a.updatedAt || 0));
  const q = query.trim().toLowerCase();
  const filtered = items.filter((it) => !q || (it.name || '').toLowerCase().includes(q) || (it.subject || '').toLowerCase().includes(q));

  return (
    <Modal
      title="Biblioteca de e-mails"
      description="E-mails salvos para reabrir, editar, copiar ou baixar o HTML. Ficam neste navegador; use o backup .json para guardar uma cópia."
      width={880}
      onClose={onClose}
      bar={(
        <>
          <TextInput className="gen-lib-search" aria-label="Buscar e-mails" value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Buscar por nome ou assunto" />
          <Button size="toolbar" onClick={onImport}>Importar backup</Button>
          <Button size="toolbar" onClick={() => g.exportBackup('library')}>Exportar backup .json</Button>
          <Button size="toolbar" variant="primary" onClick={g.saveNewToLibrary}>Salvar e-mail atual</Button>
        </>
      )}
      footer={null}
    >
      <div className="gen-list">
        {filtered.length === 0 && (
          <p className="gen-list__empty">
            {items.length ? 'Nenhum e-mail encontrado para "' + query + '".' : 'A biblioteca está vazia. Use Salvar e-mail atual para guardar o e-mail aberto.'}
          </p>
        )}
        {filtered.map((it) => {
          const B = BRANDS[it.brand] || BRANDS.grupo;
          const html = () => buildHtml(g.itemDoc(it), brands);
          return (
            <div key={it.id} className="ui-row">
              <div className="ui-row__main">
                <div className="ui-row__title">
                  <span className="ui-row__name">{it.name}</span>
                  {it.id === doc.libraryId && <span className="ui-marker">Aberto</span>}
                </div>
                <div className="ui-row__meta">
                  {B.name}, {(it.blocks || []).length} blocos, {String(it.subject || '').split('{marca}').join(B.name) || 'sem assunto'}, {fmtDate(it.updatedAt)}
                </div>
              </div>
              <div className="ui-row__actions">
                <TextButton strong onClick={() => g.openLibraryItem(it, onClose)}>Abrir</TextButton>
                <TextButton onClick={() => g.copy(html())}>Copiar HTML</TextButton>
                <TextButton onClick={() => downloadFile(slug(it.name) + '.html', html())}>Baixar</TextButton>
                <TextButton onClick={() => g.renameLibraryItem(it)}>Renomear</TextButton>
                <TextButton onClick={() => g.deleteLibraryItem(it)}>Excluir</TextButton>
              </div>
            </div>
          );
        })}
      </div>
      <div className="gen-lib-foot">
        {items.length} {items.length === 1 ? 'e-mail salvo' : 'e-mails salvos'} neste navegador
      </div>
    </Modal>
  );
}
