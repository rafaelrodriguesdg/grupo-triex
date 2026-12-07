import { useMemo } from 'react';
import { BRANDS, placeholders as findPlaceholders } from '../../../email/index.js';
import { Button, Modal } from '../../../components/ui/index.js';
import { buildHtml, downloadFile, slug, withBrand } from '../doc.js';

export function ExportModal({ g, logoMissing, footLogoMissing, onClose }) {
  const { doc, brands } = g;
  const html = useMemo(() => buildHtml(doc, brands), [doc, brands]);
  const placeholders = useMemo(() => findPlaceholders(html), [html]);
  const bytes = new Blob([html]).size;
  const brandName = (BRANDS[doc.brand] || BRANDS.grupo).name;

  return (
    <Modal
      title="Exportar HTML"
      description="Tabelas e CSS inline, 600 px, responsivo. Estruturado para Gmail, Outlook (Windows, Mac, web e celular), Apple Mail, iOS, Yahoo e Samsung Mail. Acentos convertidos em entidades HTML e linhas abaixo de 998 caracteres."
      width={860}
      maxHeight="88vh"
      onClose={onClose}
      footer={(
        <>
          <Button onClick={() => g.copy(html)}>Copiar HTML</Button>
          <Button variant="primary" onClick={() => downloadFile(slug(withBrand(doc.subject, doc.brand)) + '.html', html)}>Baixar arquivo .html</Button>
        </>
      )}
    >
      <div className="gen-export">
        <div className="gen-export__stats">
          <span>Tamanho <strong>{(bytes / 1024).toFixed(1).replace('.', ',')} KB</strong></span>
          <span>Marca <strong>{brandName}</strong></span>
          <span>Blocos <strong>{doc.blocks.length}</strong></span>
        </div>
        {bytes > 95 * 1024 && (
          <div className="ui-callout"><strong>HTML perto do limite do Gmail.</strong> Acima de 102 KB o Gmail corta a mensagem e esconde o rodapé, incluindo o link de descadastro. Reduza blocos ou textos.</div>
        )}
        {logoMissing && (
          <div className="ui-callout"><strong>Logo sem URL pública.</strong> O HTML sai com [URL_LOGO] no lugar da logo de {brandName}. Informe a URL hospedada.</div>
        )}
        {footLogoMissing && (
          <div className="ui-callout"><strong>Logo branca do rodapé sem URL pública.</strong> A pré-visualização usa o arquivo local; o HTML sai com [URL_LOGO_BRANCO]. Hospede a logo branca de {brandName} e substitua.</div>
        )}
        {placeholders.length > 0 && (
          <div className="gen-export__ph">
            <span className="gen-export__ph-note">Marcadores entre colchetes no HTML ({placeholders.length}). Confira se cada um será trocado pela plataforma de envio ou precisa ser preenchido.</span>
            <div className="gen-export__chips">
              {placeholders.map((ph) => <span key={ph} className="ui-chip">{ph}</span>)}
            </div>
          </div>
        )}
        <pre className="gen-export__code">{html}</pre>
      </div>
    </Modal>
  );
}
