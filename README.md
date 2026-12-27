# Jahnvi Srivastava — Portfolio

Personal portfolio of **Jahnvi Srivastava**, Full Stack Developer and B.Tech CSE student at Amity University Mumbai.

**Stack:** React 19 · Vite · Tailwind CSS v4 · EmailJS

**Design:** midnight navy and neon blue in light and dark themes, Google Sans with a Space Grotesk animated name, and restrained scroll animations. Responsive across phones, tablets and desktops.

## Sections
Hero · Experience · Education & Leadership · Projects (10, filterable) · Skills · Hackathons · Certifications · Contact

## Editing content
- Text content is mainly in [`src/data.js`](src/data.js).
- Project visuals are in [`src/components/Visuals.jsx`](src/components/Visuals.jsx); set each project's `visual` key in `data.js`.
- Certificate images are in `src/assets/certs/`.
- To update the resume, replace `src/assets/JahnviSrivastava_Resume.pdf`.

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
