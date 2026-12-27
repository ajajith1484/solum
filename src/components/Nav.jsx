import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'motion/react';
import { contact, LOGO_WHITE, socials, TOWER } from '../data/site.js';
import { Icon, Roll, spring } from './ui.jsx';

const links = [['Home', '/'], ['About', '/about'], ['Projects', '/projects'], ['Blog', '/blog'], ['Contact', '/contact']];

function Clock() {
  const [now, setNow] = useState(() => new Date());
  useEffect(() => { const t = setInterval(() => setNow(new Date()), 5000); return () => clearInterval(t); }, []);
  const f = (o) => new Intl.DateTimeFormat('en-US', { timeZone: 'Europe/London', ...o }).format(now);
  return <span className="nav-clock"><span>{f({ month: 'short', day: 'numeric' })},</span><span>{f({ hour: '2-digit', minute: '2-digit', hour12: true })}</span></span>;
}

export default function Nav() {
  const [open, setOpen] = useState(false);
  const [past, setPast] = useState(true); // past the photo hero (or on a page without one)
  const [hero, setHero] = useState(false);
  const box = useRef(null);

  useEffect(() => {
    const el = document.querySelector('[data-hero]');
    setHero(!!el);
    const on = () => setPast(!el || window.scrollY > el.offsetHeight - 60);
    on();
    addEventListener('scroll', on, { passive: true });
    addEventListener('resize', on);
    return () => { removeEventListener('scroll', on); removeEventListener('resize', on); };
  }, []);

  useEffect(() => {
    if (!open) return;
    const key = (e) => e.key === 'Escape' && setOpen(false);
    const out = (e) => { if (!box.current?.contains(e.target) && !e.target.closest('.nav-menu')) setOpen(false); };
    addEventListener('keydown', key);
    addEventListener('pointerdown', out);
    return () => { removeEventListener('keydown', key); removeEventListener('pointerdown', out); };
  }, [open]);

  const bar = (kind, shown) => (
    <div className={`nav nav-${kind}${shown ? '' : ' nav-off'}`} inert={!shown}>
      <Link to="/" className="nav-logo" aria-label="Solum home"><img src={LOGO_WHITE} alt="" /></Link>
      {kind === 'white' && <><span className="nav-place">Based in London</span><Clock /></>}
      <button type="button" className="nav-menu" aria-expanded={open} aria-controls="menu" onClick={() => setOpen((o) => !o)}>
        Menu <span className={`nav-plus${open ? ' is-open' : ''}`}><Icon name="menu" size={12} /></span>
      </button>
    </div>
  );

  return (
    <header>
      {bar('blend', past)}
      {hero && bar('white', !past)}
      <AnimatePresence>
        {open && (
          <motion.nav ref={box} id="menu" className="menu" aria-label="Main" initial={{ opacity: 0, x: 40 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: 40 }} transition={spring(0.4)}>
            <div className="menu-main">
              <ul>{links.map(([t, to]) => <li key={to}><Link to={to} className="nlink" onClick={() => setOpen(false)}><Roll>{t}</Roll></Link></li>)}</ul>
              <div className="menu-foot">
                <a href={`mailto:${contact.email}`} className="menu-mail">{contact.email}</a>
                <a href={contact.tel} className="menu-tel">{contact.phone}</a>
                <Socials size={16} gap={8} />
              </div>
            </div>
            <div className="menu-pic"><img src={TOWER} alt="" /><span className="t-sm">© 2014 - 2026</span></div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}

export function Socials({ size, gap }) {
  return <div className="socials" style={{ gap }}>{socials.map((s) => <a key={s.name} href={s.href} target="_blank" rel="noreferrer" aria-label={s.name}><Icon name={s.icon} size={size} /></a>)}</div>;
}
