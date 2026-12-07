import { useId, useState } from 'react';
import { Button } from './Button.jsx';
import { TextInput } from './Field.jsx';
import { useEscape } from './Modal.jsx';

/**
 * Confirmação ou pergunta curta, acima dos modais.
 * dialog: { title, message?, input?, confirmLabel?, cancelLabel?, altLabel?, onConfirm(value), onAlt() }
 */
export function Dialog({ dialog, onClose }) {
  const titleId = useId();
  const [value, setValue] = useState(dialog.input != null ? dialog.input : '');
  useEscape(onClose, true);

  const confirm = () => { onClose(); dialog.onConfirm && dialog.onConfirm(value); };
  const alt = () => { onClose(); dialog.onAlt && dialog.onAlt(); };

  return (
    <div className="ui-overlay ui-overlay--top" onClick={onClose}>
      <div role="alertdialog" aria-modal="true" aria-labelledby={titleId} className="ui-modal ui-dialog" onClick={(e) => e.stopPropagation()}>
        <div className="ui-dialog__body">
          <h2 id={titleId} className="ui-dialog__title">{dialog.title}</h2>
          {dialog.message && <p className="ui-dialog__msg">{dialog.message}</p>}
          {dialog.input != null && (
            <TextInput
              className="ui-dialog__input"
              aria-label={dialog.title}
              value={value}
              autoFocus
              onChange={(e) => setValue(e.target.value)}
              onKeyDown={(e) => { if (e.key === 'Enter') confirm(); }}
            />
          )}
        </div>
        <div className="ui-dialog__foot">
          <Button onClick={onClose}>{dialog.cancelLabel || 'Cancelar'}</Button>
          {dialog.altLabel && <Button variant="outline" onClick={alt}>{dialog.altLabel}</Button>}
          <Button variant="primary" onClick={confirm}>{dialog.confirmLabel || 'Confirmar'}</Button>
        </div>
      </div>
    </div>
  );
}
