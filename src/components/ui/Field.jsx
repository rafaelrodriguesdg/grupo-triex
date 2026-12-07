import { forwardRef } from 'react';
import { cx } from './cx.js';

/** Rótulo, controle e ajuda opcional, empilhados. */
export function Field({ label, help, children, as: Tag = 'label', className }) {
  return (
    <Tag className={cx('ui-field', className)}>
      {label != null && <span className="ui-field__label">{label}</span>}
      {children}
      {help && <span className="ui-field__help">{help}</span>}
    </Tag>
  );
}

export const TextInput = forwardRef(function TextInput({ strong = false, className, ...props }, ref) {
  return <input ref={ref} type="text" className={cx('ui-input', strong && 'ui-input--strong', className)} {...props} />;
});

export function TextArea({ className, rows = 3, ...props }) {
  return <textarea rows={rows} className={cx('ui-textarea', className)} {...props} />;
}

export function Select({ strong = false, className, children, ...props }) {
  return (
    <select className={cx('ui-select', strong && 'ui-select--strong', className)} {...props}>
      {children}
    </select>
  );
}

export function Checkbox({ label, ...props }) {
  return (
    <label className="ui-check">
      <input type="checkbox" {...props} />
      <span>{label}</span>
    </label>
  );
}
