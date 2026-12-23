# Portfolio — Muhammad Muneeb

Source code for my personal portfolio. You pick a door to enter each area of my work. Projects are shown with real screens and figures, small live simulations, or concept art that is labelled as such.

![Next.js](https://img.shields.io/badge/Next.js-000000?style=flat-square&logo=nextdotjs&logoColor=white) ![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?style=flat-square&logo=typescript&logoColor=white) ![GSAP](https://img.shields.io/badge/GSAP-0AE448?style=flat-square&logo=greensock&logoColor=black) ![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-0F172A?style=flat-square&logo=tailwindcss&logoColor=38BDF8) ![License: MIT](https://img.shields.io/badge/License-MIT-7F5AF0?style=flat-square)

**Live site:** https://m-muneeb.netlify.app/

Design and motion inspired by [therishithakor.com](https://therishithakor.com/). The code and wording are my own.

## What's on it

- **Home**
  - Light hero with a notepad that flips through my roles while the photo changes with it.
  - A "What I can do" card that opens with a particle burst.
- **Doors:** four rooms (Web Development, Computer Vision, AI/ML Research, Open Source).
  - Hover a door and it opens a crack, the others fade, and a checklist of what's inside slides in beside it.
  - Click it and the door opens fully, its light comes on, and you walk in until the doorway fills the screen. Two screens with the room's name then slide apart to reveal the page.
  - Going from one room to another: the screens close, you back out through the door into a hallway, it shuts, and you walk along to the next door.
- **Clothesline**
  - Project pictures pegged to a line.
  - On wide screens the section stays in place while scrolling moves the line sideways, and the background changes colour for each project.
- **Gallery pages**
  - Masked title reveal, and project cards that stack as you scroll (each stops near the top and the next slides over it).
  - Live simulations (flood-risk grid, vehicle tracking, crypto signals, flower classifier).
  - A reading-progress bar along the bottom.
- **My Story:** a timeline that stays in place while you scroll.
  - A green dot slides down the line.
  - The big year fades to the next one, with sonar rings behind it.
- **Project pages:** each main project has its own page at `/work/<name>/` with how it works, results and limits.
- **Writing:** articles at `/writing/<name>/` about how the projects were built, with code samples and the mistakes made on the way.
- **Hire me:** a five-question brief that slides between steps, with a gentle stop for budgets under $500. It is sent through EmailJS.
- **Everywhere**
  - Light and dark mode. The pull cord on the right edge is the light switch: click or drag the bead down. The choice is remembered, and the first visit follows the device setting.
  - Fade transitions between the other pages.
  - Local time in the header and footer.
- **Built properly**
  - Static export (no server needed).
  - Keyboard and screen-reader friendly, with colour contrast checked with axe.
  - Respects `prefers-reduced-motion`.
  - A title, description and preview image for every page, a sitemap, `robots.txt` and schema.org data (person, projects, papers, breadcrumbs).

## Project structure

```
src/
  app/                  pages: home, [gallery] (4 doors), work, work/[slug] (projects), writing, writing/[slug] (articles), my-story, contact, 404, sitemap, robots
  components/           Nav, Rope, Footer, HireModal, CTA, MaskText, Story, ContactForm
  components/home/      Hero, AbilityCard, Doors, Clothesline, HomeShell
  components/gallery/   Gallery, Mockup
  components/demos/     FloodDemo, TrafficDemo, CryptoDemo, FlowerDemo
  lib/data.ts           text and project content
  lib/caseStudies.ts    text for the project pages
  lib/articles.ts       text for the articles
  lib/updated.ts        date of the last content change, for search engines
  lib/seo.ts            page titles, previews and structured data
  lib/transition.tsx    page transitions and the Hire me state
  lib/hooks.ts          small hooks (in view, on screen, animation frame, local time)
public/img/             screenshots, project figures, concept art and portrait (WebP)
public/og/              link-preview images for project pages
```

To change any text on the site, edit `src/lib/data.ts` or, for project pages, `src/lib/caseStudies.ts`. Articles are in `src/lib/articles.ts`. When you change the main pages, also change the date in `src/lib/updated.ts`.

## Run locally

```bash
git clone https://github.com/Muneeb759/portfolio-muneeb.git
cd portfolio-muneeb
npm install
npm run dev        # http://localhost:3000
npm run build      # static site in out/
npm run lint       # ESLint + TypeScript
```

Netlify builds with `npm run build` and publishes the `out` folder (see `netlify.toml`).

## Author

**Muhammad Muneeb** · [Portfolio](https://m-muneeb.netlify.app/) · [LinkedIn](https://www.linkedin.com/in/muhammad-muneeb19/) · [GitHub](https://github.com/Muneeb759)

## License

Released under the [MIT License](LICENSE).
