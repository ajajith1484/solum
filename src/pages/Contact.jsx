import { useState } from 'react';
import { Link } from 'react-router-dom';
import { contact } from '../data/site.js';
import { Cta, Fade, Fit, Icon, useTitle } from '../components/ui.jsx';
import { Socials } from '../components/Nav.jsx';
import Faq from '../components/Faq.jsx';
import { useForm } from '../components/forms.js';

const services = ['Product Design', 'UX/UI Design', 'Design Systems', 'Branding & Visual Identity', 'Design Consulting'];

export default function Contact() {
  useTitle('Contact');
  const { note, busy, onSubmit } = useForm('Thank you. We will get back to you soon.');
  const [svc, setSvc] = useState('');
  return (
    <>
      <section className="top sec wrap">
        <div className="ct-row">
          <div>
            <Fade now y={80} delay={0.1} className="ct-title"><Fit as="h1" w={267.6} h={72} size={80} ls={-0.07} weight={500} lh={0.9}>Contact</Fit></Fade>
            <Fade now y={80} delay={0.2} as="p" className="t-lead dim w6 mt24 bal">We believe that great architecture is about creating spaces that inspire, connect, and endure.</Fade>
          </div>
          <Fade now delay={0.6} duration={2} className="ct-follow"><p className="t-sm dim">Follow us:</p><Socials size={18} gap={6} /></Fade>
        </div>
        <div className="ct-main">
          <Fade now delay={0.6} duration={2} as="dl" className="ct-info">
            <div><dt>Email</dt><dd><a href={`mailto:${contact.email}`}>{contact.email}</a></dd></div>
            <div><dt>Phone</dt><dd><a href={contact.tel}>{contact.phone}</a></dd></div>
            <div><dt>Address</dt><dd>123 Street, Metropolis, State, ZIP</dd></div>
            <div><dt>Office hours</dt><dd>Monday to Friday: 9:00 AM – 6:00 PM</dd></div>
          </Fade>
          <Fade now delay={0.6} duration={2} className="ct-formbox">
            <form className="ct-form" onSubmit={onSubmit} onReset={() => setSvc('')}>
              <label><span>Name</span><input name="Name" type="text" required placeholder="John Doe" autoComplete="name" /></label>
              <label><span>Email</span><input name="Email" type="email" required placeholder="hello@email.com" autoComplete="email" /></label>
              <label className="sel"><span>Service</span><select name="Service" required value={svc} onChange={(e) => setSvc(e.target.value)} className={svc ? 'has' : ''}><option value="" disabled>Select service</option>{services.map((s) => <option key={s}>{s}</option>)}</select><Icon name="chevron" size={16} /></label>
              <label><span>Message</span><textarea name="Message" required placeholder="Project inquiry..." /></label>
              <Cta dark type="submit" disabled={busy}>Send Message</Cta>
              <p className="t-sm dim terms">By submitting, you agree to our <Link to="/terms">Terms</Link> and <Link to="/privacy">Privacy policy.</Link></p>
              {note && <p className={`note t-sm${note.bad ? ' bad' : ''}`} role="status">{note.text}</p>}
            </form>
          </Fade>
        </div>
      </section>
      <Faq link={false} />
    </>
  );
}
