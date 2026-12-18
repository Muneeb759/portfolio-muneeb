# Portfolio — Muhammad Muneeb

Source code for my personal portfolio: a single-page React + TypeScript site styled like a lab notebook, where each project comes with a small live simulation.

![React](https://img.shields.io/badge/React-20232A?style=flat-square&logo=react&logoColor=61DAFB) ![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?style=flat-square&logo=typescript&logoColor=white) ![Vite](https://img.shields.io/badge/Vite-646CFF?style=flat-square&logo=vite&logoColor=white) ![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-0F172A?style=flat-square&logo=tailwindcss&logoColor=38BDF8) ![License: MIT](https://img.shields.io/badge/License-MIT-7F5AF0?style=flat-square)

**Live site:** https://m-muneeb.netlify.app/

## Features

- One scrolling page: hero, projects, training log (experience), research, stack and contact
- Hero portrait with animated YOLO-style detection boxes
- Live simulations for each project: FloodSight risk grid with a rainfall slider, a vehicle-tracking feed with a count line and OCR log, a crypto signal chart and a 17-class softmax
- Sticky "training log" timeline with a rolling year and a falling loss curve
- Contact form powered by EmailJS, plus copy-to-clipboard email
- Respects `prefers-reduced-motion`; demos pause when off screen
- Open Graph preview image, favicon and a Netlify `_redirects` file so old links still load

## Project structure

```
src/
  App.tsx
  data.ts          (all content: projects, experience, papers, stack, certifications)
  hooks.ts         (scroll reveal, on-screen, animation frame, clock)
  components/      (Nav, Hero, Work, TrainingLog, Research, Stack, Contact)
  components/demos (FloodDemo, TrafficDemo, CryptoDemo, FlowerDemo)
public/            (favicon.svg, og.jpg, _redirects)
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
