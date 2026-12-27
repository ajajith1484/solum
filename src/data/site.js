// Contact and newsletter forms are not connected yet.
// Put the address of a form service here (for example a Formspree or Basin URL) and both forms will post to it.
export const formEndpoint = '';

export const img = (f) => `/img/${f}`;
export const LOGO_WHITE = img('2SwlULGPxRry2MrgB3XqlzQ74.svg');
export const LOGO_FOOTER = img('LmZm1wUtyU4Rf7yzsFsDDb58.svg');
export const TOWER = img('EXl0JlTzJS9twKITYYw0f2i3fsY.jpg');

export const contact = { email: 'hello@solum.com', phone: '+1 (123) 456-7890', tel: 'tel:+11234567890' };
export const socials = [
  { name: 'X', href: 'https://x.com/', icon: 'x' },
  { name: 'LinkedIn', href: 'https://www.linkedin.com/', icon: 'linkedin' },
  { name: 'Instagram', href: 'https://www.instagram.com/', icon: 'instagram' },
];

export const heroSlides = [
  { title: 'Ashcombe', image: img('ReRAjjdPaTldIT0v6Z2wlJw3xs.jpg') },
  { title: 'Harbor', image: img('QWUNyf6ywdFIrc0lQ1rIcmiAA3E.jpg') },
  { title: 'Morrow', image: img('QvtWuV8O35XuX9Oyg9dEyiGFw.jpg') },
  { title: 'Tidewell', image: img('9BNOtjCIa4bJvjqH5g6YPRYhUs.jpg') },
];
export const avatars = ['CnNIq9jAUdVHH6aQJYVwGiPwc', '2BdNGnhWnANXr4EFLpMykXNbQ', 'uXiZauqskUwoHGtBjw0k7J8Dg', '8ITRYeUdlzWy3QE52QID7AGoYw', 'c2XoyQ8klaQ5I0dn0hhQXLkcnNc'].map((n) => img(`${n}.jpg`));
export const logos = [
  ['oDiRgbRPfRLm3EqAboc8IvGViVc', 79, 43], ['zy5KlDyVJ6ctQHx5DLizX1FPa7s', 85, 40], ['tViOkrngvOLqPwYlDbI1GjiCY', 64, 40],
  ['dkI6wC8KySnvKQSDNzWbwPYRk8', 63, 40], ['k0mm1vufA4lLr6HrQqhlW6DKBw', 63, 40], ['Axm08KpLrSilJ060b1x6OfvJYw', 76, 40],
].map(([n, w, h]) => ({ src: img(`${n}.svg`), w, h }));

export const stats = [
  { n: 12, plus: true, label: 'Years of Practice' },
  { n: 80, plus: true, label: 'Projects Completed' },
  { n: 15, plus: false, label: 'Design Awards' },
];

export const services = [
  { title: 'Architecture', image: img('rIjy0DwlLemTQ2s2BTHaMSII2Fg.jpg'), text: 'From first concept to final structure, we design buildings that respond to their site, their purpose, and the people who’ll use them, balancing form, function, and long-term durability.', items: ['New building design', 'Site analysis & feasibility studies', 'Concept development & schematic design', 'Structural & technical drawings', 'Permit & regulatory documentation'] },
  { title: 'Interior Design', image: img('NK9CCeVqA1QfjxGwAkHn5lv7QR8.jpg'), text: 'We shape the spaces inside a building with the same care given to its architecture, considering light, material, flow, and how people actually live or work in a space day to day.', items: ['Space planning & layout design', 'Material & finish selection', 'Custom furniture & fixture design', 'Lighting design', 'Styling & final installation'] },
  { title: 'Space Planning & Consulting', image: img('yznMxGotqqcgsULHwIRkmlRFPNg.jpg'), text: 'For clients who need expert guidance without a full design build, we help optimize existing spaces, solve layout challenges, and advise on decisions before they become costly.', items: ['Layout & flow assessment', 'Renovation feasibility consulting', 'Zoning & code compliance advice', 'Furniture & spatial efficiency planning', 'Design direction & concept consulting'] },
  { title: 'Project Management & Renovation', image: img('ex3qqvYls9dRO4lkffiTeOs6hI.jpg'), text: 'We oversee the full journey from design to completion, coordinating contractors, timelines, and budgets so the vision on paper becomes the space in reality.', items: ['Contractor sourcing & coordination', 'Budget & timeline management', 'On-site supervision & quality control', 'Renovation & remodel oversight', 'Final walkthrough & handover'] },
];

export const process = [
  ['Discovery', 'We learn about your site, your goals, your budget, and how you want the space to feel and function.'],
  ['Design', 'Our team develops initial design concepts, refining the vision with you until it fully captures what the space needs to be.'],
  ['Development', 'We turn the approved concept into detailed architectural drawings, technical specifications, and interior design documentation.'],
  ['Build', 'We oversee construction and installation, managing quality at every stage, through to a final walkthrough and handover of your completed space.'],
];

export const reviews = [
  { type: 'Full Home Renovation', name: 'Elena M.', role: 'Private Residence', image: img('EsdMwxntKw15fCgsfZ1DAe71gOE.jpg'), text: 'We came to Solum with a house that no longer fit our lives and left with a home that finally does. Every detail feels considered, down to the way light moves through the rooms at different times of day.' },
  { type: 'Office Design', name: 'David R.', role: 'Founder', image: img('PRpD0zBKHdOnJ2JiqT6Ym122BI.jpg'), text: "Our new office doesn't just look good, it actually works better for how our team operates. Solum took the time to understand our workflow before drawing a single wall." },
  { type: 'New Build - Residential', name: 'The Whitfield Family', role: 'Private Residence', image: img('yCQKNeDZcAXuipMGJvU72MKKTRc.jpg'), text: 'From the first sketch to the final walkthrough, the process felt collaborative rather than transactional. They listened, pushed back when needed, and the result exceeded what we imagined.' },
  { type: 'Kitchen Renovation', name: 'Priya K.', role: 'Private Residence', image: img('TLDKRc88yP4VuZV8FSfjPhRhg2I.jpg'), text: "I didn't think a renovation could be this smooth. They managed contractors, timelines, and budget without us having to chase anything down." },
  { type: 'Restaurant Interior', name: 'Marcus T.', role: 'Restaurant owner', image: img('A0nEmgwiZa86F2Eq8O6PueSdA8.jpg'), text: 'Solum designed a space that feels exactly like our brand, warm, unpretentious, and memorable. Guests comment on the interior almost as often as the food.' },
  { type: 'Commercial Retail Space', name: 'Sofia L.', role: 'Retail Director', image: img('rsInZx8VRHZey3Dmyz3ZaOV7zPk.jpg'), text: 'They understood that our store needed to sell an experience, not just hold product. The layout alone has changed how customers move through the space, and how long they stay.' },
];

export const faqs = [
  ['What areas do you serve?', 'We work with residential, commercial, and hospitality clients across Europe. Reach out to check if we cover your location, we’re also open to select projects outside our usual area.'],
  ['Do you handle both architecture and interior design?', 'Yes. Solum offers both disciplines in-house, which means your architecture and interiors are designed as one cohesive vision rather than handed off between separate teams.'],
  ['How long does a typical project take?', 'It depends on scope — a single-room renovation might take a few months, while a full home or commercial build can take a year or more. We’ll give you a realistic timeline estimate after our initial consultation.'],
  ['What’s the first step to working with Solum?', 'It starts with a consultation, where we learn about your project, goals, and budget. From there, we outline a proposed scope and next steps.'],
  ['Do you manage contractors and construction, or just the design?', 'We offer both. Some clients want us involved through construction and final handover; others only need design and documentation, then bring in their own contractors. We can tailor our involvement to what you need.'],
  ['What’s your typical budget range for projects?', 'Our projects vary widely depending on scope, materials, and location. We’re happy to discuss your budget upfront so we can design something realistic and avoid surprises later.'],
  ['Can you work with an existing structure, or only new builds?', 'Both. We regularly work on renovations and additions as well as ground-up new construction.'],
  ['Do you offer virtual consultations for clients outside the area?', 'Yes, we offer initial virtual consultations for clients outside our primary service area, with site visits scheduled as needed once a project moves forward.'],
];

export const story = [['2015', 'rmZ7gWoYnRBEIoTLFwf3IZl7qw.jpg'], ['2020', 'yTbtU9VVef2IArYXYjHgQGwPYdo.jpg'], ['2026', 'auECmcqPp9tQU2hgDwv72w9dAcE.jpg']];
export const awards = [
  ['House of the Year', 'World Architecture Festival (WAF)', '2025'],
  ['Winner (Interior Design, Residential)', 'International Design Awards', '2024'],
  ['Interior Design of the Year', 'Dezeen Awards', '2023'],
  ['Best Small Studio', 'Architizer A+ Awards', '2022'],
  ['Best New Studio', 'Wallpaper* Design Awards', '2021'],
  ['Best Interior Concept', 'Architectural Digest', '2021'],
  ['Best Interior Concept', 'Restaurant & Bar Design Awards', '2020'],
];
export const team = [
  ['Adrian Voss', 'Founder & Principal Architect', 'HxXxbJF1fK6QMkyugle5wcoFcO4.jpg'],
  ['Maya Lindqvist', 'Head of Interior Design', 'EjqoINu3diPBAFQgzkrWdIhUo.jpg'],
  ['Tomas Reyes', 'Senior Architect', '33U7JNug2I9bkLU91gYTYreyg64.jpg'],
  ['Priya Nair', 'Project Director', '6dG5cks7ArZsLzrcmEhrBV3UUBk.jpg'],
  ['Elliot Marsh', 'Interior Designer', 'O9yJ2SIt4f1iiKylMMr7Eicqeqs.jpg'],
  ['Sofia Chen', 'Studio Manager', 'DdZOQgx21i5CynwSEHk00D8Y4.jpg'],
];
