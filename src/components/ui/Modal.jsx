import { useEffect, useId } from 'react';
import { TextButton } from './Button.jsx';
import { cx } from './cx.js';

/**
 * Janela modal: cabeçalho com título, descrição e "Fechar", corpo rolável e rodapé opcional.
 * Fecha ao clicar fora e com Esc.
 */
export function Modal({ title, description, width = 720, maxHeight = '86vh', onClose, closable = true, bar, footer, footerSplit = false, bodyClassName, bodyStyle, children }) {
  const titleId = useId();
  useEscape(onClose);
  return (
    <div className="ui-overlay" onClick={onClose}>
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        className="ui-modal"
        style={{ maxWidth: width, maxHeight }}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="ui-modal__head">
          <div>
            <h2 id={titleId} className="ui-modal__title">{title}</h2>
            {description && <p className="ui-modal__desc">{description}</p>}
          </div>
          {closable && <TextButton className="ui-modal__close" onClick={onClose}>Fechar</TextButton>}
        </div>
        {bar && <div className="ui-modal__bar">{bar}</div>}
        <div className={cx('ui-modal__body', bodyClassName)} style={bodyStyle}>{children}</div>
        {footer && <div className={cx('ui-modal__foot', footerSplit && 'ui-modal__foot--split')}>{footer}</div>}
      </div>
    </div>
  );
}

/** Fecha com Esc. `top` (diálogos sobre modais) intercepta a tecla antes das camadas de baixo. */
export function useEscape(onClose, top = false) {
  useEffect(() => {
    if (!onClose) return undefined;
    const onKey = (e) => {
      if (e.key !== 'Escape') return;
      if (top) e.stopImmediatePropagation();
      onClose();
    };
    window.addEventListener('keydown', onKey, top);
    return () => window.removeEventListener('keydown', onKey, top);
  }, [onClose, top]);
}
