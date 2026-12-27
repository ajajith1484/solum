import { awards, img, stats, story, team } from '../data/site.js';
import { Avatars, Cta, Fade, Fit, HeroBg, Label, Lines, Stars, TextLink, useTitle, Words } from '../components/ui.jsx';
import { BlogSection } from '../components/cards.jsx';

export default function About() {
  useTitle('About');
  return (
    <>
      <section className="hero about-hero" data-hero>
        <HeroBg src={'/video/iuviC0OtXZoy2Lz4e71yNwyY4.mp4'} opacity={0.6} className="masked" />
        <Lines tone="hero" />
        <div className="wrap hero-in">
          <div className="ah-top">
            <div>
              <Fade now y={80} delay={0.1} className="ah-title"><Fit as="h1" w={560} h={194} size={215.81} ls={-0.07} weight={500} lh={0.9}>About</Fit></Fade>
              <Fade now as="p" y={80} delay={0.2} className="h4 w6 bal ah-text">We believe that great architecture is about creating spaces that inspire, connect, and endure.</Fade>
            </div>
            <Fade now delay={0.6} duration={2}><Cta to="/projects">Our Work</Cta></Fade>
          </div>
          <Fade now delay={0.4} duration={2} className="ah-bottom">
            {stats.map((s) => <div key={s.label} className="ah-stat"><p className="h4">{`${s.n}${s.plus ? '+' : ''}`}</p><p className="t-bs">{s.label}</p></div>)}
            <div className="ah-trust"><Avatars /><div className="t-sm"><p><Stars size={10} />4.9/5</p><p>Trusted by 100+ Clients.</p></div></div>
          </Fade>
        </div>
      </section>

      <section className="sec-top wrap">
        <div className="head">
          <Label>Story</Label>
          <div className="head-r">
            <Words className="h2 bal" text="What began as a small studio taking on residential renovations has grown into a team working across homes, workplaces, and hospitality spaces, but the approach hasn't changed." />
            <Fade as="p" className="t-lead dim w6 mt24 bal" delay={0.3}>We still start every project the same way: by listening, by studying the site, and by asking what this specific place needs, rather than starting from a template.</Fade>
            <div className="years">{story.map(([y, f]) => <Fade key={y} as="figure" duration={1.5} delay={0.1}><figcaption className="t-sm dim">{y}</figcaption><img src={img(f)} alt={`Solum project from ${y}`} loading="lazy" /></Fade>)}</div>
          </div>
        </div>
        <div className="head awards">
          <Label>Awards</Label>
          <div className="head-r">
            <Fade as="p" className="t-lead dim w6 bal" delay={0.3}>Our work has been recognized by industry peers and publications for design excellence, innovation, and craftsmanship.</Fade>
            <div className="aw-list">{awards.map(([t, by, y], i) => <Fade key={i} className="aw" duration={1.5} delay={0.1}><h3 className="h4">{t}</h3><p className="t-bs">{by}</p><p className="t-sm">{y}</p></Fade>)}</div>
          </div>
        </div>
      </section>

      <section className="sec team-sec wrap">
        <div className="head head-in">
          <div className="head-r">
            <Label>Team</Label>
            <Fade as="h2" className="h2 mt24" delay={0.1}>Meet the Studio</Fade>
            <div className="head-row g3 keep24">
              <Fade as="p" className="t-b dim w6 bal c12" delay={0.3}>Every project at Solum is shaped by a small, dedicated team, architects and designers who care as much about the process as the result.</Fade>
              <Fade delay={0.3}><TextLink to="/contact">Join the team</TextLink></Fade>
            </div>
          </div>
        </div>
        <div className="team">{team.map(([n, r, f], i) => (
          <Fade key={n} className={`mate m${i}`} duration={1.5} delay={0.1}><span className="zoom"><img src={img(f)} alt={n} loading="lazy" /></span><div className="cap"><p className="t-bs">{n}</p><p className="t-sm">{r}</p></div></Fade>
        ))}</div>
      </section>
      <BlogSection />
    </>
  );
}
