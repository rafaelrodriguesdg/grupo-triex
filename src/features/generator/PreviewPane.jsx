import { useLayoutEffect, useRef } from 'react';
import { BRANDS } from '../../email/index.js';
import { withBrand } from './doc.js';

/** Moldura da caixa de entrada + iframe com o HTML do e-mail, preservando a rolagem ao atualizar. */
export function PreviewPane({ doc, html, view }) {
  const ref = useRef(null);
  const written = useRef('');

  useLayoutEffect(() => {
    const f = ref.current;
    if (!f || !html || html === written.current) return;
    const d = f.contentDocument;
    if (!d) return;
    const y = d.scrollingElement ? d.scrollingElement.scrollTop : 0;
    d.open();
    d.write(html);
    d.close();
    written.current = html;
    const restore = () => { try { f.contentDocument.scrollingElement.scrollTop = y; } catch (e) { /* noop */ } };
    requestAnimationFrame(restore);
    setTimeout(restore, 120);
  }, [html]);

  const mobile = view === 'mobile';
  const brand = BRANDS[doc.brand] || BRANDS.grupo;

  return (
    <main className="gen-preview">
      <div className="gen-preview__frame" style={{ width: mobile ? 390 : 680 }}>
        <div className="gen-preview__meta">
          <div className="gen-preview__from">
            <span>{brand.name}</span>
            <span>{mobile ? 'Celular, 390 px' : 'Desktop, 600 px'}</span>
          </div>
          <div className="gen-preview__subject">{withBrand(doc.subject, doc.brand) || 'Sem assunto'}</div>
          <div className="gen-preview__pre">{doc.preheader || 'Sem pré-header'}</div>
        </div>
        <iframe ref={ref} className="gen-preview__iframe" title="Pré-visualização do e-mail" />
      </div>
    </main>
  );
}
