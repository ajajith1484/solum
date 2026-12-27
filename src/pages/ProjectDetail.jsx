import { useParams } from 'react-router-dom';
import content from '../data/content.json';
import { Clip, Fade, Fit, HeroBg, Label, Lines, TextLink, useTitle, Words } from '../components/ui.jsx';
import { ProjectCard } from '../components/cards.jsx';
import NotFound from './NotFound.jsx';

const Gallery = ({ items, wide, title }) => (
  <div className={`gal${wide ? ' gal-wide' : ''}`}>{items.map((s) => <Fade key={s} duration={1.5} delay={0.1}>{s.endsWith('.mp4') ? <Clip src={s} /> : <img src={s} alt={title} loading="lazy" />}</Fade>)}</div>
);
const Part = ({ label, t }) => (
  <div className="head part"><Label>{label}</Label><div className="head-r"><Fade as="h3" className="h3" delay={0.1}>{t[0]}</Fade><Fade as="p" className="t-b dim w7 mt24" delay={0.3}>{t[1]}</Fade></div></div>
);

export default function ProjectDetail() {
  const { slug } = useParams();
  const p = content.projects.find((x) => x.slug === slug);
  useTitle(p?.title || 'Page Not Found');
  if (!p) return <NotFound />;
  const more = content.projects.filter((x) => x !== p).slice(0, 4);
  return (
    <>
      <section className="hero sub-hero" data-hero>
        <HeroBg src={p.image} opacity={0.8} />
        <Lines tone="hero" />
        <div className="wrap hero-in ph-in">
          <Fade now y={80} as="h1" className="ph-title">{p.title}</Fade>
          <Fade now y={80} delay={0.6} as="p" className="h4">{p.year}</Fade>
        </div>
      </section>
      <article className="detail wrap">
        <div className="head">
          <Label>Overview</Label>
          <div className="head-r">
            <Words className="h2 bal" text={p.overview} />
            <div className="facts">{[['Client', p.client], ['Type', p.type], ['Duration', p.duration]].map(([k, v]) => <Fade key={k} duration={1.5} delay={0.1}><p className="t-sm dim">{k}</p><p className="t-b">{v}</p></Fade>)}</div>
          </div>
        </div>
        <Gallery items={p.gallery[0]} title={p.title} />
        <Part label="The Challenge" t={p.challenge} />
        <Gallery items={p.gallery[1]} wide title={p.title} />
        <Part label={p.solutionLabel} t={p.solution} />
        <Gallery items={p.gallery[2]} title={p.title} />
      </article>
      <section className="sec wrap more-p">
        <div className="more-head"><Fade><Fit w={538.41} h={106} size={88.17}>More Projects</Fit></Fade><Fade delay={0.3}><TextLink to="/projects">All projects</TextLink></Fade></div>
        <div className="pair"><ProjectCard p={more[0]} className="big" /><ProjectCard p={more[1]} className="small" /></div>
        <div className="pair"><ProjectCard p={more[2]} className="small" /><ProjectCard p={more[3]} className="big" /></div>
      </section>
    </>
  );
}
