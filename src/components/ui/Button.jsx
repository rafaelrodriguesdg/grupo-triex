import { cx } from './cx.js';

/**
 * Botão padrão.
 * variant: 'secondary' (branco, borda fina) | 'primary' (navy) | 'outline' (borda navy)
 * size: 'default' (rodapé de modal) | 'compact' (cabeçalho) | 'small' / 'toolbar' (barras de modal)
 */
export function Button({ variant = 'secondary', size = 'default', className, type = 'button', ...props }) {
  return (
    <button
      type={type}
      className={cx('ui-btn', variant !== 'secondary' && `ui-btn--${variant}`, size !== 'default' && `ui-btn--${size}`, className)}
      {...props}
    />
  );
}

/** Ação em texto, sem caixa. `strong` usa a cor do texto principal. */
export function TextButton({ strong = false, className, type = 'button', ...props }) {
  return <button type={type} className={cx('ui-textbtn', strong && 'ui-textbtn--strong', className)} {...props} />;
}

/** Botão de adição com borda tracejada. */
export function DashedButton({ block = false, className, type = 'button', ...props }) {
  return <button type={type} className={cx('ui-dashed', block && 'ui-dashed--block', className)} {...props} />;
}

/** Botão só com ícone; `label` vira title e aria-label. */
export function IconButton({ label, children, className, type = 'button', ...props }) {
  return (
    <button type={type} className={cx('ui-iconbtn', className)} title={label} aria-label={label} {...props}>
      {children}
    </button>
  );
}
