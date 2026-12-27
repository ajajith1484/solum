import { Cta, Fade, Fit, Lines, useTitle } from '../components/ui.jsx';
import { SlidePhotos, SlideThumbs, useSlides } from '../components/Slides.jsx';

export default function NotFound() {
  useTitle('Page Not Found');
  const [on, setOn] = useSlides();
  return (
    <section className="hero nf-hero" data-hero>
      <div className="fill gray"><SlidePhotos on={on} opacity={0.8} /></div>
      <Lines tone="hero" />
      <div className="wrap hero-in">
        <div className="nf-top">
          <div>
            <Fade now y={80} delay={0.8} className="ah-title"><Fit as="h1" w={540.6} h={96} size={80} ls={-0.07}>Page Not Found</Fit></Fade>
            <Fade now y={80} delay={0.9} as="p" className="t-b bal nf-text">Architecture and interior design studio creating homes and spaces that feel like they belong.</Fade>
          </div>
          <Fade now delay={1.2} duration={2} className="nf-r"><p className="h4 nf-404">404</p><Cta to="/">Back to Home</Cta></Fade>
        </div>
        <SlideThumbs on={on} setOn={setOn} delay={1.5} />
      </div>
    </section>
  );
}
