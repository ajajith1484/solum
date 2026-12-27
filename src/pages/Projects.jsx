import { useSearchParams } from 'react-router-dom';
import content from '../data/content.json';
import { Fade, Fit, useTitle } from '../components/ui.jsx';
import { ProjectCard } from '../components/cards.jsx';
import Cats from '../components/Cats.jsx';

const cats = ['All', 'Architecture', 'Interior Design', 'Renovation', 'Consulting'];
const slug = (c) => c.toLowerCase().replace(/ /g, '-');

export default function Projects() {
  useTitle('Projects');
  const [q, setQ] = useSearchParams();
  const cat = cats.find((c) => slug(c) === q.get('category')) || 'All';
  const list = content.projects.filter((p) => cat === 'All' || p.categories.includes(cat));
  return (
    <section className="top sec wrap">
      <div className="top-row">
        <Fade now y={80} className="top-title"><Fit as="h1" w={537.52} h={84} size={70.34}>Selected Projects</Fit></Fade>
        <Fade now delay={0.3} as="p" className="t-bs dim top-text">A look at the spaces we've designed, from full-scale builds to considered renovations, each shaped by its own site, story, and purpose.</Fade>
      </div>
      <Fade now y={80} delay={0.1} className="list list-p">
        <Cats items={cats} value={cat} onChange={(c) => setQ(c === 'All' ? {} : { category: slug(c) }, { replace: true, preventScrollReset: true })} />
        <div className="plist">{list.map((p) => <ProjectCard key={p.slug} p={p} />)}</div>
      </Fade>
    </section>
  );
}
