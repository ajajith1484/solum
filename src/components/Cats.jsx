export default function Cats({ items, value, onChange, className = '' }) {
  return (
    <ul className={`cats ${className}`}>
      {items.map((c) => <li key={c}><button type="button" aria-pressed={value === c} className={value === c ? 'is-on' : ''} onClick={() => onChange(c)}>{c}</button></li>)}
    </ul>
  );
}
