/** Abas em texto; a ativa é sublinhada na cor da marca (doc-accent). */
export function Tabs({ items, value, onChange, label }) {
  return (
    <div className="ui-tabs" role="tablist" aria-label={label}>
      {items.map((it) => (
        <button
          key={it.value}
          type="button"
          role="tab"
          aria-selected={it.value === value}
          className="ui-tab"
          onClick={() => onChange(it.value)}
        >
          {it.label}
        </button>
      ))}
    </div>
  );
}
