# Solum

React rebuild of the free Framer template "Solum" (https://solum.framer.website/), made with Vite.

## Run

    npm install
    npm run dev      # http://localhost:5216
    npm run build    # production files in dist/

When you host `dist/`, send every unknown address to `index.html` so page links work after a refresh.

## Where things are

- `src/data/site.js`: menu, contact details, services, reviews, FAQ, team, awards and `formEndpoint`
- `src/data/content.json`: projects, articles, terms and privacy text
- `src/pages/`: one file per page
- `src/components/`: menu, footer, cards, sliders and animations
- `src/styles.css`: all styling (desktop from 1200px, tablet from 810px, phone below)
- `public/img`, `public/video`: pictures and videos

## Before going live

- **Forms:** the contact and newsletter forms are not connected. Put the address of a form service in `formEndpoint` in `src/data/site.js`.
- **Sample content:** names, reviews, awards, figures, projects, articles, contact details and social links come from the template. The terms and privacy pages still have blanks in square brackets.
- **Licence:** the template is by Thaer Swailem and free on the Framer Marketplace, for unlimited own or client projects. Do not resell it as a template. The licence is written for use in Framer, so check it before you publish this version.
- **Left out:** the Framer promo buttons ("Remix for Free", "Similar Templates", "Made in Framer").
- **Changed on purpose:** on phones the team introduction wraps to fit. In the original it runs off the screen.
