import { Link } from 'react-router-dom';
import { LOGO_FOOTER, TOWER } from '../data/site.js';
import { Cta, Fade, Lines, Roll } from './ui.jsx';
import { Socials } from './Nav.jsx';

const pages = [['Home', '/'], ['About', '/about'], ['Projects', '/projects'], ['Blog', '/blog'], ['Contact', '/contact'], ['404', '/404']];
const legal = [['Terms & Conditions', '/terms'], ['Privacy Policy', '/privacy']];

export default function Footer() {
  const col = (title, items) => (
    <Fade className="foot-col"><p className="t-sm">{title}</p><ul>{items.map(([t, to]) => <li key={to}><Link className="nlink" to={to}><Roll>{t}</Roll></Link></li>)}</ul></Fade>
  );
  return (
    <footer className="dark foot">
      <Lines tone="dark" />
      <div className="wrap">
        <div className="foot-top">
          <Fade className="foot-head">
            <h2 className="h2">Your Next Space Starts Here.</h2>
            <p className="t-bs bal">Every great space starts with a conversation. Reach out and let's begin yours.</p>
            <Cta to="/contact">Start a Projects</Cta>
          </Fade>
          <nav className="foot-nav" aria-label="Footer">{col('Pages', pages)}{col('Legal', legal)}</nav>
        </div>
        <Fade className="foot-bottom">
          <img className="foot-logo" src={LOGO_FOOTER} alt="Solum" loading="lazy" />
          <img className="foot-pic cover" src={TOWER} alt="" loading="lazy" />
        </Fade>
        <div className="foot-row t-sm">
          <p className="f1">Architecture & Interior design studio.</p>
          <div className="f2"><Socials size={16} gap={6} /></div>
          <p className="f3">Designed in <a href="https://www.framer.com/" target="_blank" rel="noreferrer">Framer</a> By <a href="https://www.framer.com/@thaer-swailem/" target="_blank" rel="noreferrer">Thaer</a></p>
          <p className="f4">© 2026 All rights reserved</p>
        </div>
      </div>
    </footer>
  );
}
