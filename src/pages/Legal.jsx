import content from '../data/content.json';
import { useTitle } from '../components/ui.jsx';

export default function Legal({ id }) {
  const { title, body } = content.legal[id];
  useTitle(title);
  // Group list items that follow each other into one list.
  const blocks = body.reduce((o, b) => { const l = o[o.length - 1]; if (b.tag === 'li' && Array.isArray(l)) l.push(b); else o.push(b.tag === 'li' ? [b] : b); return o; }, []);
  return (
    <section className="legal wrap"><div className="mid">
      <h1 className="h1 bal">{title}</h1>
      <div className="prose">{blocks.map((b, i) => (Array.isArray(b)
        ? <ul key={i}>{b.map((x) => <li key={x.text}>{x.lead ? <><strong>{x.lead}</strong>{x.text.slice(x.lead.length)}</> : x.text}</li>)}</ul>
        : <p key={i}>{b.strong ? <strong>{b.text}</strong> : b.text}</p>))}</div>
    </div></section>
  );
}
