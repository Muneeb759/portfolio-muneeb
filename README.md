# Portfolio — Muhammad Muneeb

Source code for my personal portfolio: a single-page React + TypeScript site styled like a lab notebook, where each project comes with a small live simulation.

![React](https://img.shields.io/badge/React-20232A?style=flat-square&logo=react&logoColor=61DAFB) ![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?style=flat-square&logo=typescript&logoColor=white) ![Vite](https://img.shields.io/badge/Vite-646CFF?style=flat-square&logo=vite&logoColor=white) ![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-0F172A?style=flat-square&logo=tailwindcss&logoColor=38BDF8) ![License: MIT](https://img.shields.io/badge/License-MIT-7F5AF0?style=flat-square)

**Live site:** https://m-muneeb.netlify.app/

## Features

- One scrolling page: hero, selected projects, experience, technical skills, research & publications, education, certifications and contact
- Light and dark theme: follows the device setting until the visitor picks one, and remembers the choice
- Hero portrait with animated YOLO-style detection boxes
- Live simulations for the three selected projects: FloodSight risk grid with a rainfall slider, a vehicle-tracking feed with a count line and OCR log, and a crypto signal chart
- Works on phones: menu button with a full-width menu below 768px
- Contact form powered by EmailJS (loaded only when a message is sent), plus a mailto link and copy-to-clipboard email
- Accessibility: skip link, labelled form fields, keyboard-friendly menu, colour contrast checked to WCAG AA in both themes
- SEO: page description, Open Graph and Twitter tags, schema.org Person data, `robots.txt` and `sitemap.xml`
- Respects `prefers-reduced-motion`; demos pause when off screen; images are WebP

## Project structure

```
src/
  App.tsx
  data.ts          (all content: projects, experience, education, papers, skills, certifications)
  hooks.ts         (scroll reveal, on-screen, animation frame, clock, theme)
  index.css        (theme colours for light and dark mode)
  components/      (Nav, Hero, Projects, Experience, Skills, Research, Credentials, Contact)
  components/demos (FloodDemo, TrafficDemo, CryptoDemo)
public/            (favicon.svg, og.jpg, robots.txt, sitemap.xml, _redirects)
```

To change any text on the site, edit `src/data.ts`.

## Run locally

```bash
git clone https://github.com/Muneeb759/portfolio-muneeb.git
cd portfolio-muneeb
npm install
npm run dev
```

Vite prints the local URL (usually http://localhost:5173).

## Author

**Muhammad Muneeb** · [Portfolio](https://m-muneeb.netlify.app/) · [LinkedIn](https://www.linkedin.com/in/muhammad-muneeb19/) · [GitHub](https://github.com/Muneeb759)

## License

Released under the [MIT License](LICENSE).
