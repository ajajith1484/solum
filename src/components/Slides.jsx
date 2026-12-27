import { useState } from 'react';
import { motion } from 'motion/react';
import { heroSlides } from '../data/site.js';
import { Fade, spring } from './ui.jsx';

/* Hero photos with thumbnails. The photo changes when a thumbnail is hovered, focused or tapped. */
export function useSlides() {
  const [on, setOn] = useState(0);
  return [on, setOn];
}
export function SlidePhotos({ on, opacity }) {
  return (
    <div className="slides fill"><div className="fill slides-in" style={{ opacity }}>
      {heroSlides.map((s, i) => (
        <motion.div key={s.title} className="fill" initial={false} animate={{ opacity: on === i ? 1 : 0, filter: on === i ? 'blur(0px)' : 'blur(10px)' }} transition={spring(1.2)}>
          <motion.img src={s.image} alt="" className="fill cover" initial={i === 0 ? { scale: 1.3, opacity: 0.001 } : false} animate={{ scale: 1, opacity: 1 }} transition={spring(2)} />
        </motion.div>
      ))}
    </div></div>
  );
}
export function SlideThumbs({ on, setOn, delay }) {
  return (
    <Fade now delay={delay} duration={2} className="thumbs">
      <div className="thumbs-top"><span className="t-bs">{heroSlides[on].title}</span><span className="t-sm">0{on + 1}</span><span className="t-sm soft">/</span><span className="t-sm">0{heroSlides.length}</span></div>
      <div className="thumbs-row">{heroSlides.map((s, i) => (
        <button key={s.title} type="button" className={on === i ? 'is-on' : ''} aria-label={`Show ${s.title}`} aria-pressed={on === i} onMouseEnter={() => setOn(i)} onFocus={() => setOn(i)} onClick={() => setOn(i)}><img src={s.image} alt="" /></button>
      ))}</div>
    </Fade>
  );
}
