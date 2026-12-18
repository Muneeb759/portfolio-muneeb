# Portfolio — Muhammad Muneeb

Source code for my personal portfolio: a React + TypeScript site with a 3D animated background.

![React](https://img.shields.io/badge/React-20232A?style=flat-square&logo=react&logoColor=61DAFB) ![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?style=flat-square&logo=typescript&logoColor=white) ![Vite](https://img.shields.io/badge/Vite-646CFF?style=flat-square&logo=vite&logoColor=white) ![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-0F172A?style=flat-square&logo=tailwindcss&logoColor=38BDF8) ![Three.js](https://img.shields.io/badge/Three.js-000000?style=flat-square&logo=threedotjs&logoColor=white) ![License: MIT](https://img.shields.io/badge/License-MIT-7F5AF0?style=flat-square)

**Live site:** https://m-muneeb.netlify.app/

## Features

- Pages for About, Projects, Skills, Experience and Contact
- 3D background with React Three Fiber and Drei
- Light and dark theme through `ThemeContext`
- Contact form powered by EmailJS
- Styled with Tailwind CSS

## Project structure

```
src/
  App.tsx
  components/  (Background, Navbar, Footer, ProfilePicture)
  context/     (ThemeContext)
  pages/       (Home, About, Projects, Skills, Experience, Contact)
```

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
