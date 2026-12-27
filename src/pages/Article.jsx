import { useParams } from 'react-router-dom';
import content from '../data/content.json';
import { Cta, Fade, Fit, HeroBg, Lines, TextLink, useTitle } from '../components/ui.jsx';
import { BlogCard } from '../components/cards.jsx';
import { useForm } from '../components/forms.js';
import NotFound from './NotFound.jsx';

export default function Article() {
  const { slug } = useParams();
  const a = content.articles.find((x) => x.slug === slug);
  const { note, busy, onSubmit } = useForm('Thank you. You are subscribed.');
  useTitle(a?.title || 'Page Not Found');
  if (!a) return <NotFound />;
  return (
    <>
      <section className="hero sub-hero" data-hero>
        <HeroBg src={a.image} opacity={0.8} />
        <Lines tone="hero" />
        <div className="wrap hero-in art-in"><div className="mid">
          <Fade now y={80} as="h1" className="h1 bal">{a.title}</Fade>
          <Fade now y={80} delay={0.2} as="p" className="t-b w6">{a.description}</Fade>
        </div></div>
      </section>
      <article className="article wrap"><div className="mid">
        <Fade now delay={0.3} as="dl" className="meta t-sm">{[['Date', a.date], ['Time', a.time], ['Category', a.category]].map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}</Fade>
        <div className="prose">{a.body.map((b, i) => (b.tag === 'h3' ? <h2 key={i} className="h3">{b.text}</h2> : <p key={i}>{b.text}</p>))}</div>
        <div className="news">
          <h2 className="h4">Join Our Newsletter</h2>
          <p className="t-bs dim bal">Get occasional updates on new projects, design insights, and studio news, straight to your inbox, no clutter.</p>
          <form onSubmit={onSubmit}><input type="email" name="email" required placeholder="Your email" aria-label="Your email" autoComplete="email" /><Cta dark type="submit" disabled={busy}>Subscribe</Cta></form>
          {note && <p className={`note t-sm${note.bad ? ' bad' : ''}`} role="status">{note.text}</p>}
        </div>
      </div></article>
      <section className="sec wrap more-a">
        <Fade className="recent-title"><Fit w={560} h={114} size={95.01}>More Articles</Fit></Fade>
        <Fade delay={0.3} className="more-link"><TextLink to="/blog">All articles</TextLink></Fade>
        <div className="bgrid bgrid4">{content.articles.slice(0, 4).map((x) => <BlogCard key={x.slug} a={x} />)}</div>
      </section>
    </>
  );
}
