# Portfolio Website

## Project root

The project root is the folder containing `package.json`. Open that folder in VS Code to access the complete project.

## Where to find things

- `src\data\portfolioData.js` — portfolio text and data, including profile details, skills, projects, education, and certificates.
- `src\pages\` — the Home, Skills, Projects, Education, Certificates, and Contact sections.
- `src\components\` — shared layout and reusable visual components.
- `src\App.jsx` — assembles the page sections.
- `src\App.css` and `src\index.css` — application and global styles.
- `src\` — source images and other files imported by the React app.
- `public\` — static assets served from the site root, including the project fallback image and certificate placeholder. Certificate PDFs go in `public\certificates\pdfs\`, and certificate images go in `public\certificates\images\`; add their details to the `certificates` array in `src\data\portfolioData.js`.
- `index.html` — the HTML entry point.
- `package.json` — project scripts and dependencies.
- `vite.config.js` — Vite configuration.

## Start the project

Install [Node.js](https://nodejs.org/) first. Then open PowerShell or a VS Code terminal and run:

```powershell
cd "C:\Users\prajj\OneDrive\Desktop\MY-PORTFOLIO-master"
npm install
npm run dev
```

Open the local URL printed by Vite in the terminal (usually `http://localhost:5173/`). Leave the terminal running while you work; press `Ctrl+C` to stop the development server.

## Contact form

The contact form opens the visitor's default email app using the email in `src\data\portfolioData.js`. To send messages directly from the website instead, add `VITE_EMAILJS_SERVICE_ID`, `VITE_EMAILJS_TEMPLATE_ID`, and `VITE_EMAILJS_PUBLIC_KEY` to `.env.local`. That file is ignored by Git; do not commit service credentials.

## Build for production

```powershell
npm run build
```

The production files are written to `dist\`. To preview that build locally, run:

```powershell
npm run preview
```
