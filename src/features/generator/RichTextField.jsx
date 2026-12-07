import { useLayoutEffect, useRef } from 'react';
import { cleanRich, esc } from '../../email/index.js';

/**
 * Editor de texto rico mínimo (negrito, link, quebra de linha) sobre contentEditable.
 * Enter insere quebra; linha em branco separa parágrafos no e-mail.
 */
export function RichTextField({ value, onChange, ask, label }) {
  const ref = useRef(null);
  const last = useRef(null);

  // Atualiza o conteúdo quando o valor muda por fora, sem atrapalhar quem está digitando.
  useLayoutEffect(() => {
    const el = ref.current;
    if (!el) return;
    const v = value || '';
    if (document.activeElement === el && last.current !== null) return;
    if (last.current !== v) { el.innerHTML = v; last.current = v; }
  }, [value]);

  const commit = () => {
    const el = ref.current;
    if (!el) return;
    const v = cleanRich(el.innerHTML);
    last.current = v;
    onChange(v);
  };

  const cmd = (name) => (e) => {
    e.preventDefault();
    const el = ref.current;
    if (!el) return;
    if (document.activeElement !== el) el.focus();
    try { document.execCommand(name, false, null); } catch (err) { /* noop */ }
    commit();
  };

  const insertLink = (e) => {
    e.preventDefault();
    const el = ref.current;
    if (!el) return;
    const s = window.getSelection();
    const range = s && s.rangeCount && el.contains(s.anchorNode) ? s.getRangeAt(0).cloneRange() : null;
    ask({
      title: 'Inserir link',
      message: range && !range.collapsed ? 'O trecho selecionado vira link.' : 'Sem trecho selecionado, o endereço é inserido como texto do link.',
      input: 'https://',
      confirmLabel: 'Inserir',
      onConfirm: (url) => {
        if (!url) return;
        el.focus();
        const s2 = window.getSelection();
        s2.removeAllRanges();
        if (range) s2.addRange(range);
        else { const r = document.createRange(); r.selectNodeContents(el); r.collapse(false); s2.addRange(r); }
        if (range && !range.collapsed) document.execCommand('createLink', false, url);
        else document.execCommand('insertHTML', false, '<a href="' + esc(url) + '">' + esc(url) + '</a>');
        commit();
      },
    });
  };

  const onKeyDown = (e) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      document.execCommand('insertLineBreak');
      commit();
    } else if ((e.metaKey || e.ctrlKey) && /^[iu]$/i.test(e.key)) {
      e.preventDefault(); // só negrito é permitido
    }
  };

  const onPaste = (e) => {
    e.preventDefault();
    const t = (e.clipboardData || window.clipboardData).getData('text/plain');
    document.execCommand('insertText', false, t);
    commit();
  };

  return (
    <div className="gen-rte">
      <div className="gen-rte__bar">
        <button type="button" className="gen-rte__btn" title="Negrito (Ctrl+B)" onMouseDown={cmd('bold')}>Negrito</button>
        <button type="button" className="gen-rte__btn" title="Inserir link" onMouseDown={insertLink}>Link</button>
        <button type="button" className="gen-rte__btn gen-rte__btn--muted" onMouseDown={cmd('unlink')}>Remover link</button>
        <button type="button" className="gen-rte__btn gen-rte__btn--muted" onMouseDown={cmd('removeFormat')}>Limpar formatação</button>
      </div>
      <div
        ref={ref}
        className="gen-rte__area"
        role="textbox"
        aria-multiline="true"
        aria-label={label}
        contentEditable
        suppressContentEditableWarning
        onInput={commit}
        onPaste={onPaste}
        onKeyDown={onKeyDown}
      />
    </div>
  );
}
