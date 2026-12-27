import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { faqs } from '../data/site.js';
import { Fade, Icon, Label, spring, TextLink } from './ui.jsx';

function Item({ i, q, a }) {
  const [open, setOpen] = useState(i === 0);
  return (
    <Fade duration={1.5} delay={0.1}>
      <div className={`faq-item${open ? ' is-open' : ''}`}>
        <h3><button type="button" aria-expanded={open} aria-controls={`faq-${i}`} id={`faq-q${i}`} onClick={() => setOpen(!open)}>
          <span className="faq-n t-bs">0{i + 1}</span><span className="t-b">{q}</span>
          <motion.span className="faq-i" initial={false} animate={{ rotate: open ? -225 : 0 }} transition={spring(0.6)}><Icon name="plus" /></motion.span>
        </button></h3>
        <motion.div id={`faq-${i}`} role="region" aria-labelledby={`faq-q${i}`} inert={!open} className="faq-a" initial={false} animate={{ height: open ? 'auto' : 0, opacity: open ? 1 : 0 }} transition={spring(0.6)}>
          <p className="t-bs">{a}</p>
        </motion.div>
      </div>
    </Fade>
  );
}

export default function Faq({ link = true }) {
  return (
    <section className="sec wrap faq">
      <div className="faq-head">
        <Label>FAQ</Label>
        <Fade as="h2" className="h2" delay={0.1}>Common Questions</Fade>
        <Fade as="p" className="t-b dim w6 bal" delay={0.3}>Answers to the questions we hear most from clients before starting a project.{link && <> <Link to="/contact" className="ink">Don't see yours? Get in touch</Link></>}</Fade>
        {link && <Fade delay={0.3}><TextLink to="/contact">Ask a question</TextLink></Fade>}
      </div>
      <div className="faq-list">{faqs.map(([q, a], i) => <Item key={q} i={i} q={q} a={a} />)}</div>
    </section>
  );
}
