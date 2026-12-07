import { useCallback, useMemo, useRef, useState } from 'react';
import { BRANDS, settingsFor } from '../../email/index.js';
import { Dialog, Toast } from '../../components/ui/index.js';
import { AppHeader } from './AppHeader.jsx';
import { StructurePanel } from './StructurePanel.jsx';
import { PreviewPane } from './PreviewPane.jsx';
import { Inspector } from './Inspector.jsx';
import { ExportModal } from './modals/ExportModal.jsx';
import { SavePresetModal } from './modals/SavePresetModal.jsx';
import { PresetsModal } from './modals/PresetsModal.jsx';
import { LibraryModal } from './modals/LibraryModal.jsx';
import { BrandFooterModal } from './modals/BrandFooterModal.jsx';
import { buildHtml, withBrand } from './doc.js';
import { useEmailGenerator } from './useEmailGenerator.js';
import './generator.css';

/** Gerador de e-mail Triex: monta, pré-visualiza e exporta e-mails HTML das marcas do grupo. */
export default function EmailGenerator() {
  const g = useEmailGenerator();
  const { doc, brands, library } = g;
  const [view, setView] = useState('desktop');
  const [modal, setModal] = useState(null);
  const closeModal = useCallback(() => setModal(null), []);

  // Importação de backup (.json) para presets ou biblioteca
  const fileRef = useRef(null);
  const importKind = useRef(null);
  const pickBackup = (kind) => { importKind.current = kind; if (fileRef.current) fileRef.current.click(); };
  const onFile = (e) => {
    const file = e.target.files && e.target.files[0];
    e.target.value = '';
    if (file) g.importBackup(importKind.current, file);
  };

  const previewHtml = useMemo(() => buildHtml(doc, brands, { preview: true }), [doc, brands]);
  const bs = settingsFor(doc.brand, brands[doc.brand]);
  const logoMissing = !bs.logoUrl;
  const footLogoMissing = !((BRANDS[doc.brand] || {}).foot || {}).logo;
  const libCount = Object.keys(library).length;
  const inLibrary = !!(doc.libraryId && library[doc.libraryId]);

  return (
    <div className="gen" data-theme={doc.brand}>
      <AppHeader
        view={view}
        onView={setView}
        inLibrary={inLibrary}
        libCount={libCount}
        onSave={g.saveEmail}
        onLibrary={() => setModal('library')}
        onClear={g.clearAll}
        onExport={() => setModal('export')}
      />

      <div className="gen-body">
        <StructurePanel g={g} onSavePreset={() => setModal('savePreset')} onOpenPresets={() => setModal('presets')} />
        <PreviewPane doc={doc} html={previewHtml} view={view} />
        <Inspector g={g} logoMissing={logoMissing} onEditFooter={() => setModal('brand')} />
      </div>

      <input ref={fileRef} type="file" accept="application/json,.json" onChange={onFile} hidden />

      {modal === 'export' && <ExportModal g={g} logoMissing={logoMissing} footLogoMissing={footLogoMissing} onClose={closeModal} />}
      {modal === 'savePreset' && (
        <SavePresetModal initialName={withBrand(doc.subject, doc.brand) || 'Meu preset'} onSave={g.savePreset} onClose={closeModal} />
      )}
      {modal === 'presets' && <PresetsModal g={g} onImport={() => pickBackup('presets')} onClose={closeModal} />}
      {modal === 'library' && <LibraryModal g={g} onImport={() => pickBackup('library')} onClose={closeModal} />}
      {modal === 'brand' && <BrandFooterModal g={g} onClose={closeModal} />}

      {g.dialog && <Dialog key={g.dialog.id} dialog={g.dialog} onClose={g.closeDialog} />}
      <Toast message={g.toastMsg} />
    </div>
  );
}
