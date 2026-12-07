import { Button, Modal, TextButton } from '../../../components/ui/index.js';
import { fmtDate, withBrand } from '../doc.js';

export function PresetsModal({ g, onImport, onClose }) {
  const { presets, doc } = g;
  const keys = Object.keys(presets).sort((a, b) => (presets[b].createdAt || 0) - (presets[a].createdAt || 0));

  return (
    <Modal
      title="Meus presets"
      description="Ficam salvos neste navegador. Exporte um backup .json para não perder ao limpar os dados do navegador."
      width={680}
      onClose={onClose}
      bar={(
        <>
          <Button size="small" onClick={onImport}>Importar backup</Button>
          <Button size="small" onClick={() => g.exportBackup('presets')}>Exportar backup .json</Button>
        </>
      )}
    >
      <div className="gen-list">
        {keys.map((k) => {
          const p = presets[k];
          return (
            <div key={k} className="ui-row">
              <div className="ui-row__main">
                <div className="ui-row__title">
                  <span className="ui-row__name">{p.name}</span>
                  {k === doc.presetKey && <span className="ui-marker">Ativo</span>}
                </div>
                <div className="ui-row__meta">
                  {(p.blocks || []).length} blocos, {withBrand(p.subject, doc.brand) || 'sem assunto'}, atualizado em {fmtDate(p.updatedAt)}
                </div>
              </div>
              <div className="ui-row__actions">
                <TextButton strong onClick={() => { onClose(); g.loadPreset(k); }}>Carregar</TextButton>
                <TextButton onClick={() => g.renamePreset(k)}>Renomear</TextButton>
                <TextButton onClick={() => g.deletePreset(k)}>Excluir</TextButton>
              </div>
            </div>
          );
        })}
      </div>
    </Modal>
  );
}
