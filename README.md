# Jahnvi Srivastava — Portfolio

Personal portfolio of **Jahnvi Srivastava**, Full Stack Developer and B.Tech CSE student at Amity University Mumbai.

**Stack:** React 19 · Vite · Tailwind CSS v4 · EmailJS

**Design:** clean, left-aligned layout with a fixed top navbar, Google Sans, light/dark theme (raspberry accent, violet secondary) with a circular-reveal toggle, and restrained scroll animations (animated project visuals, count-up stats, expandable sections). Responsive for phones, tablets and iPad; all motion respects `prefers-reduced-motion`.

## Sections
Hero · Experience · Projects (8, filterable) · Skills · Hackathons · Certifications · Education & Leadership · Contact

## Editing content
All text lives in [`src/data.js`](src/data.js) — experience, projects, skills, education, certifications.
Project card visuals live in [`src/components/Visuals.jsx`](src/components/Visuals.jsx); set each project's `visual` key in `data.js`.
Certificate images live in `src/assets/certs/`; the downloadable resume is `src/assets/JahnviSrivastava_Resume.pdf` (replace the file to update it).
To update the resume, replace `public/JahnviSrivastava_Resume.pdf`.

## Run locally
```bash
npm install
npm run dev
```

The contact form uses EmailJS. Create a `.env` file:
```
VITE_EMAILJS_SERVICE_ID=...
VITE_EMAILJS_TEMPLATE_ID=...
VITE_EMAILJS_PUBLIC_KEY=...
```

## Build
```bash
npm run build
```

## Author
Jahnvi Srivastava — [GitHub](https://github.com/jahnvisrivastava01) · [LinkedIn](https://www.linkedin.com/in/jahnvisrivastava20)
