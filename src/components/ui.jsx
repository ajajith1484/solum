import { Children, useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { animate, motion, useInView, useScroll, useTransform } from 'motion/react';
import { avatars } from '../data/site.js';

export const spring = (duration = 1.2, delay = 0, bounce = 0) => ({ type: 'spring', bounce, duration, delay });

export function useTitle(title) {
  useEffect(() => { document.title = title ? `${title} - Solum` : 'Solum - Architecture & Design Studio'; }, [title]);
}

/* Fades (and optionally lifts) an element in once, the first time it is on screen. */
export function Fade({ as = 'div', y = 0, x = 0, delay = 0, duration = 1.2, now = false, amount = 0, children, ...rest }) {
  const M = motion[as];
  const on = { opacity: 1, y: 0, x: 0 };
  return (
    <M initial={{ opacity: 0.001, y, x }} {...(now ? { animate: on } : { whileInView: on, viewport: { once: true, amount } })} transition={spring(duration, delay)} {...rest}>
      {children}
    </M>
  );
}

/* Heading that appears word by word. */
export function Words({ as: Tag = 'h2', text, className = '' }) {
  const ref = useRef(null);
  const seen = useInView(ref, { once: true, amount: 0.1 });
  return (
    <Tag ref={ref} className={className} aria-label={text}>
      {text.split(' ').map((w, i) => (
        <span key={i} aria-hidden="true">
          <motion.span className="word" initial={{ opacity: 0.001, y: 20 }} animate={seen ? { opacity: 1, y: 0 } : undefined} transition={spring(0.6, i * 0.03)}>{w}</motion.span>{' '}
        </span>
      ))}
    </Tag>
  );
}

/* Text sized to fill the width of its box. w and h are the design box, size is the font size in it. */
export function Fit({ as: Tag = 'h2', w, h, size, ls = -0.05, weight = 600, lh = 1.2, children, className = '' }) {
  return (
    <div className={`fit ${className}`} style={{ aspectRatio: `${w} / ${h}` }}>
      <Tag style={{ fontSize: `${(size / w) * 100}cqw`, letterSpacing: `${ls}em`, fontWeight: weight, lineHeight: lh }}>{children}</Tag>
    </div>
  );
}

export function Lines({ tone }) {
  return <div className={`lines lines-${tone}`} aria-hidden="true">{[0, 1, 2, 3, 4].map((i) => <i key={i} />)}</div>;
}

export function Label({ children, className = '' }) {
  return <Fade as="p" className={`label t-sm ${className}`}>{children}</Fade>;
}

const paths = {
  arrow: <path d="M3 12h18M21 12l-7-7M21 12l-7 7" strokeWidth="2" />,
  plus: <path d="M12 4v16M4 12h16" strokeWidth="1.5" />,
  menu: <path d="M3.75 12h16.5M12 3.75v16.5" strokeWidth="2.5" />,
  x: <><path d="M4.5 3.75H9l10.5 16.5H15z" /><path d="M10.676 13.456 4.5 20.25M19.5 3.75l-6.176 6.794" /></>,
  linkedin: <><rect x="3" y="3" width="18" height="18" rx=".75" /><path d="M11.25 10.5v6M8.25 10.5v6M11.25 13.125a2.625 2.625 0 0 1 5.25 0V16.5" /><circle cx="8.25" cy="7.875" r="1.125" fill="currentColor" stroke="none" /></>,
  instagram: <><rect x="3" y="3" width="18" height="18" rx="4.5" /><circle cx="12" cy="12" r="3.75" /><circle cx="16.875" cy="7.125" r="1.125" fill="currentColor" stroke="none" /></>,
  star: <path fill="currentColor" d="m12 17.727 5.13 3.155a.795.795 0 0 0 1.174-.86l-1.395-5.886 4.565-3.938a.805.805 0 0 0-.449-1.385l-5.991-.488-2.308-5.587a.786.786 0 0 0-1.452 0L8.966 8.325l-5.991.488a.805.805 0 0 0-.449 1.39l4.565 3.937-1.395 5.882a.795.795 0 0 0 1.174.86z" />,
  search: <><circle cx="11" cy="11" r="7" /><path d="m20 20-4-4" /></>,
  close: <path d="M6 6l12 12M18 6 6 18" strokeWidth="2.5" />,
  chevron: <path d="m6 9 6 6 6-6" strokeWidth="2" />,
};
export function Icon({ name, size = 20 }) {
  return <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{paths[name]}</svg>;
}

export function Stars({ size }) {
  return <span className="stars" style={{ gap: size === 12 ? 1 : 2 }} role="img" aria-label="5 out of 5 stars">{[0, 1, 2, 3, 4].map((i) => <Icon key={i} name="star" size={size} />)}</span>;
}

/* Text that rolls up to a second copy of itself while hovered. */
export function Roll({ children }) {
  return <span className="roll"><span>{children}</span><span aria-hidden="true">{children}</span></span>;
}

export function Cta({ to, children, dark = false, type, onClick, disabled }) {
  const inner = (
    <>
      <span className="cta-text"><span>{children}</span><span aria-hidden="true">{children}</span></span>
      <span className="cta-arrow"><span aria-hidden="true"><Icon name="arrow" /></span><span><Icon name="arrow" /></span></span>
    </>
  );
  const cls = `cta${dark ? ' cta-dark' : ''}`;
  return to ? <Link to={to} className={cls}>{inner}</Link> : <button type={type || 'button'} className={cls} onClick={onClick} disabled={disabled}>{inner}</button>;
}

export function TextLink({ to, children, className = '' }) {
  return (
    <Link to={to} className={`tlink ${className}`}>
      <Roll>{children}</Roll>
      <span className="tlink-arrow" aria-hidden="true"><Icon name="arrow" size={18} /><Icon name="arrow" size={18} /></span>
    </Link>
  );
}

export function Avatars() {
  return <div className="avatars" aria-hidden="true">{avatars.map((a) => <img key={a} src={a} alt="" />)}</div>;
}

export function CountUp({ to }) {
  const ref = useRef(null);
  const seen = useInView(ref, { once: true });
  const [n, setN] = useState(0);
  useEffect(() => {
    if (!seen) return;
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) { setN(to); return; }
    const c = animate(0, to, { duration: 1, ease: 'easeOut', onUpdate: (v) => setN(Math.round(v)) });
    return () => c.stop();
  }, [seen, to]);
  return <span ref={ref} className="count">{n}</span>;
}

/* Hero background photo: zooms out on load and trails the scroll. */
export function HeroBg({ src, opacity, className = '' }) {
  const { scrollY } = useScroll();
  const y = useTransform(scrollY, (v) => v * 0.4);
  return (
    <div className={`hero-bg ${className}`} style={{ '--o': opacity }}>
      <motion.div style={{ y }} className="fill">
        <motion.div className="fill" initial={{ scale: 1.3, opacity: 0.001 }} animate={{ scale: 1, opacity: 1 }} transition={spring(2)}>
          {src.endsWith('.mp4') ? <Clip src={src} className="fill cover" /> : <img src={src} alt="" className="fill cover" />}
        </motion.div>
      </motion.div>
    </div>
  );
}

export function Ticker({ children, speed = 20 }) {
  const n = Children.count(children);
  const ref = useRef(null);
  const [w, setW] = useState(0);
  useEffect(() => {
    const m = () => { const k = ref.current?.children; if (k) setW(k[n].offsetLeft - k[0].offsetLeft); };
    m();
    addEventListener('resize', m);
    return () => removeEventListener('resize', m);
  }, [n]);
  const set = Children.toArray(children);
  return (
    <div className="ticker">
      <div ref={ref} className="ticker-row" style={{ '--w': `${-w}px`, animationDuration: w ? `${w / speed}s` : undefined }}>
        {[0, 1, 2].flatMap((r) => set.map((c, i) => <span key={`${r}-${i}`} aria-hidden={r > 0 || undefined}>{c}</span>))}
      </div>
    </div>
  );
}

/* Silent looping video that only plays while it is on screen. */
export function Clip({ src, className }) {
  const ref = useRef(null);
  useEffect(() => {
    const v = ref.current;
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const io = new IntersectionObserver(([e]) => (e.isIntersecting ? v.play().catch(() => {}) : v.pause()));
    io.observe(v);
    return () => io.disconnect();
  }, []);
  return <video ref={ref} src={src} className={className} loop muted playsInline preload="auto" aria-hidden="true" />;
}
