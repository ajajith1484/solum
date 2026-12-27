import { useRef, useState } from 'react';
import { animate, motion, useMotionValue, useScroll, useTransform } from 'motion/react';
import { img, LOGO_WHITE, logos, process, reviews, services, stats } from '../data/site.js';
import content from '../data/content.json';
import { Avatars, CountUp, Cta, Fade, Fit, Label, Lines, spring, Stars, TextLink, Ticker, useTitle, Words } from '../components/ui.jsx';
import { SlidePhotos, SlideThumbs, useSlides } from '../components/Slides.jsx';
import { BlogSection, ProjectCard } from '../components/cards.jsx';
import Faq from '../components/Faq.jsx';

function Hero() {
  const [on, setOn] = useSlides();
  return (
    <section className="hero home-hero" data-hero>
      <SlidePhotos on={on} opacity={0.75} />
      <Lines tone="hero" />
      <div className="wrap hero-in">
        <div className="hh-top">
          <div className="hh-l">
            <Fade now y={80} delay={0.8}><img className="hh-logo" src={LOGO_WHITE} alt="Solum" /></Fade>
            <Fade now as="h1" y={80} delay={0.9} className="t-lead bal">Architecture and interior design studio creating homes and spaces that feel like they belong.</Fade>
          </div>
          <div className="hh-r">
            <Fade now delay={1.2} duration={2} as="ol" className="hh-list t-sm">{['Architecture', 'Interior Design', 'Consulting', 'Project Management'].map((s, i) => <li key={s}><span className="soft">0{i + 1}</span>{s}</li>)}</Fade>
            <Fade now delay={1.2} duration={2}><Cta to="/contact">Start a Project</Cta></Fade>
          </div>
        </div>
        <div className="hh-bottom">
          <Fade now delay={1.3} duration={2} className="clients"><Avatars /><p className="t-bs bal">Over 100 clients trust us to shape their spaces.</p></Fade>
          <Fade now delay={1.4} duration={2} className="hh-logos"><Ticker>{logos.map((l) => <img key={l.src} src={l.src} width={l.w} height={l.h} alt="" />)}</Ticker></Fade>
          <SlideThumbs on={on} setOn={setOn} delay={1.5} />
        </div>
      </div>
    </section>
  );
}

function Band() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] });
  const y = useTransform(scrollYProgress, [0, 1], [-180, 180]);
  const x = useTransform(scrollYProgress, [0, 1], [0, -500]);
  return (
    <div className="band" ref={ref}>
      <motion.img className="fill cover" src={img('pohnQBsmk5ekejLOxmXlOM46qi0.jpg')} alt="Curved concrete building" style={{ y, scale: 1.4 }} loading="lazy" />
      <div className="band-track" aria-hidden="true"><div className="band-stick"><motion.div className="band-row" style={{ x }}>
        {[0, 1, 2, 3].map((i) => <div key={i} className="band-item"><Fit as="p" w={341.48} h={50} size={41.28} ls={-0.06}>Solum Architecture</Fit><i /></div>)}
      </motion.div></div></div>
    </div>
  );
}

function About() {
  return (
    <section className="sec-top wrap">
      <div className="head">
        <Label>About</Label>
        <div className="head-r">
          <Words className="h2 bal" text="Solum is an architecture and interior design studio working across residential, commercial, and hospitality projects." />
          <Fade as="p" className="t-lead dim w6 mt24 bal" delay={0.3}>We design homes, workplaces, and interiors shaped by their site, their light, and the people who'll actually live in them.</Fade>
          <div className="stats">{stats.map((s) => <Fade key={s.label} className="stat" delay={0.1}><h3><CountUp to={s.n} />{s.plus && <i>+</i>}</h3><p className="t-b">{s.label}</p></Fade>)}</div>
          <Fade className="about-link"><TextLink to="/about">More about us</TextLink><p className="t-sm dim">©2019-2026</p></Fade>
        </div>
      </div>
      <Band />
    </section>
  );
}

function Recent() {
  const p = content.projects;
  return (
    <section className="sec wrap recent">
      <Fade className="recent-title"><Fit w={560} h={98} size={81.41}>Recent Projects</Fit></Fade>
      <ProjectCard p={p[0]} className="r1" />
      <div className="pair"><ProjectCard p={p[1]} className="small" /><ProjectCard p={p[2]} className="big" /></div>
      <div className="pair end"><ProjectCard p={p[3]} className="big" /><ProjectCard p={p[4]} className="small" /></div>
    </section>
  );
}

function Services() {
  return (
    <section className="dark sec">
      <Lines tone="dark" />
      <div className="wrap">
        <Label>Services</Label>
        <Fade as="h2" className="h2 mt24" delay={0.1}>What We Do</Fade>
        <div className="head-row g4 sv-row">
          <Fade as="p" className="t-b w6 bal c12" delay={0.3}>From first concept to final finish, Solum offers a full range of architecture and interior design services.</Fade>
          <Fade delay={0.3}><TextLink to="/contact">Start a project</TextLink></Fade>
          <Fade as="p" className="t-sm sv-r" delay={0.3}>Solum Architecture®</Fade>
        </div>
        <div className="panels">
          {services.map((s, i) => (
            <article key={s.title} className="panel">
              <div className="p-track"><div className="p-layer"><img src={s.image} alt="" loading="lazy" /></div></div>
              <div className="t-track"><div className="t-layer">
                <p className="p-n">0{i + 1}</p><h3 className="h3">{s.title}</h3><p className="p-t bal">{s.text}</p>
                <ul className="t-sm">{s.items.map((x) => <li key={x}>{x}</li>)}</ul>
              </div></div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function Process() {
  return (
    <section className="dark sec">
      <Lines tone="dark" />
      <div className="wrap">
        <div className="head">
          <Label>Process</Label>
          <div className="head-r">
            <Fade as="h2" className="h2" delay={0.1}>How We Work</Fade>
            <div className="head-row g3 proc-row">
              <Fade as="p" className="t-b w6 bal c12" delay={0.3}>A clear, considered path from first conversation to finished space, so you always know what's happening, and why.</Fade>
              <Fade delay={0.3}><Cta to="/contact">Get in Touch</Cta></Fade>
            </div>
          </div>
        </div>
        <div className="steps">{process.map(([t, d], i) => <Fade key={t} className="step" duration={1.5} delay={0.1}><div><h3 className="h4">{t}</h3><span className="t-bs">0{i + 1}</span></div><p className="t-bs bal">{d}</p></Fade>)}</div>
      </div>
    </section>
  );
}

function Stories() {
  const n = reviews.length;
  const box = useRef(null);
  const x = useMotionValue(0);
  const at = useRef(0); // index of the first visible card; the row repeats, so it can move forever
  const px = useTransform(x, (v) => `calc(var(--card) * ${-(((v % n) + n) % n) - n})`);
  const go = (d) => { at.current += d; animate(x, at.current, spring(0.6)); };
  const drag = useRef(null);
  const down = (e) => { drag.current = { x: e.clientX, v: x.get(), w: box.current.querySelector('.review').offsetWidth }; };
  const move = (e) => { if (drag.current) { x.stop(); x.set(drag.current.v - (e.clientX - drag.current.x) / drag.current.w); } };
  const up = (e) => {
    if (!drag.current) return;
    const d = (drag.current.x - e.clientX) / drag.current.w;
    at.current = Math.round(drag.current.v + d + Math.sign(d) * (Math.abs(d) > 0.1 ? 0.3 : 0));
    drag.current = null;
    animate(x, at.current, spring(0.6));
  };
  return (
    <section className="sec wrap">
      <div className="head">
        <Label>Client Stories</Label>
        <div className="head-r">
          <Words className="h2 bal" text="From First Consultation to Final Walkthrough, Here's How Our Clients Describe Working With Solum" />
          <Fade as="p" className="t-lead dim w6 mt24 bal" delay={0.3}>The spaces we design are only part of the story, hear from the people who lived through the process, and now live in the result.</Fade>
        </div>
      </div>
      <Fade className="stories">
        <div className="st-btns">
          <button type="button" aria-label="Previous review" onClick={() => go(-1)}><img src={img('6tTbkXggWgQCAJ4DO2QEdXXmgM.svg')} alt="" /></button>
          <button type="button" aria-label="Next review" onClick={() => go(1)}><img src={img('11KSGbIZoRSg4pjdnUoif6MKHI.svg')} alt="" /></button>
        </div>
        <div className="st-view" ref={box} onPointerDown={down} onPointerMove={move} onPointerUp={up} onPointerLeave={up} onPointerCancel={up}>
          <motion.div className="st-row" style={{ x: px }}>
            {[0, 1, 2].flatMap((r) => reviews.map((v) => (
              <article key={r + v.name} className="review" aria-hidden={r !== 1 || undefined}>
                <div className="rv-top"><p className="t-sm">{v.type}</p><Stars size={12} /></div>
                <blockquote className="t-b">{v.text}</blockquote>
                <div className="rv-who"><img src={v.image} alt="" draggable="false" /><div><p className="t-bs">{v.name}</p><p className="t-sm dim">{v.role}</p></div></div>
              </article>
            )))}
          </motion.div>
        </div>
      </Fade>
    </section>
  );
}

export default function Home() {
  useTitle('');
  return <><Hero /><About /><Recent /><Services /><Process /><Stories /><Faq /><BlogSection /></>;
}
