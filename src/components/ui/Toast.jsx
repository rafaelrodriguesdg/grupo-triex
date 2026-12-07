/** Aviso curto no rodapé da tela. */
export function Toast({ message }) {
  if (!message) return null;
  return <div className="ui-toast" role="status">{message}</div>;
}
