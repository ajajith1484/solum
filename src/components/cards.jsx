import { Link } from 'react-router-dom';
import { Fade, Label, TextLink } from './ui.jsx';
import content from '../data/content.json';

export function ProjectCard({ p, className = '' }) {
  return (
    <Fade className={`pcard ${className}`} duration={1.5} delay={0.1}>
      <Link to={`/projects/${p.slug}`}>
        <span className="zoom"><img src={p.image} alt={p.title} loading="lazy" /></span>
        <span className="cap"><span className="t-bs">{p.title}</span><span className="t-sm">{p.year}</span></span>
      </Link>
    </Fade>
  );
}

export function BlogCard({ a }) {
  return (
    <Fade className="bcard" duration={1.5} delay={0.1}>
      <Link to={`/blog/${a.slug}`}>
        <span className="zoom"><img src={a.card} width={a.cardSize[0]} height={a.cardSize[1]} alt="" loading="lazy" /></span>
        <time className="t-sm">{a.date}</time>
        <span className="t-card bal0">{a.title}</span>
      </Link>
    </Fade>
  );
}

export function BlogSection() {
  return (
    <section className="sec wrap">
      <div className="head">
        <Label>Blog</Label>
        <div className="head-r">
          <Fade as="h2" className="h2" delay={0.1}>Latest Articles</Fade>
          <div className="head-row g3">
            <Fade as="p" className="t-b dim w6 bal c12" delay={0.3}>Thoughts on design, materials, and the ideas behind our projects and what we're learning along the way.</Fade>
            <Fade delay={0.3}><TextLink to="/blog">All articles</TextLink></Fade>
          </div>
        </div>
      </div>
      <div className="bgrid bgrid4">{content.articles.slice(0, 4).map((a) => <BlogCard key={a.slug} a={a} />)}</div>
    </section>
  );
}
