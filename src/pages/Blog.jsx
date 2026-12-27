import { useState } from 'react';
import content from '../data/content.json';
import { Fade, Fit, Icon, useTitle } from '../components/ui.jsx';
import { BlogCard } from '../components/cards.jsx';
import Cats from '../components/Cats.jsx';

const cats = ['All', 'Insights', 'Materials', 'Light & Space', 'Everyday Living'];
const text = (a) => [a.title, a.description, a.category, ...a.body.map((b) => b.text)].join(' ').toLowerCase();

export default function Blog() {
  useTitle('Blog');
  const [cat, setCat] = useState('All');
  const [q, setQ] = useState('');
  const list = content.articles.filter((a) => (cat === 'All' || a.category === cat) && text(a).includes(q.trim().toLowerCase()));
  return (
    <section className="top sec wrap">
      <div className="top-row">
        <Fade now y={80} className="top-title"><Fit as="h1" w={560} h={193} size={160.96}>Insights</Fit></Fade>
        <Fade now delay={0.3} as="p" className="t-bs dim top-text bal">Thoughts on design, materials, and the ideas behind our projects and what we're learning along the way.</Fade>
      </div>
      <div className="list list-b">
        <Fade now y={80} delay={0.1} className="blog-side">
          <label className="search"><Icon name="search" size={16} /><input type="text" placeholder="Search..." aria-label="Search articles" value={q} onChange={(e) => setQ(e.target.value)} />{q && <button type="button" aria-label="Clear search" onClick={() => setQ('')}><Icon name="close" size={12} /></button>}</label>
          <Cats items={cats} value={cat} onChange={setCat} className="cats-b" />
        </Fade>
        <Fade now y={80} delay={0.2} className="blist">
          {list.length ? <div className="bgrid bgrid3">{list.map((a) => <BlogCard key={a.slug} a={a} />)}</div> : <p className="t-b dim" role="status">No articles found.</p>}
        </Fade>
      </div>
    </section>
  );
}
