# Malraju Suhitha Rao | Portfolio

A responsive portfolio featuring eight projects and four internships. Built with React, TypeScript, Vite, Tailwind CSS, and Framer Motion.

![Portfolio homepage](public/preview.jpg)

## Run locally

Use Node.js 22.12 or newer. From the folder containing package.json, run the following commands.

```sh
npm ci
npm run dev
```

## Deploy to Vercel

The project includes vercel.json for a Vite build. To publish from a terminal, use the Vercel CLI in the folder containing package.json. Sign in and confirm the account before deploying.

```sh
npx vercel login
npx vercel whoami
npx vercel --prod
```

Choose your personal team and create a new project on the first deployment. The build command is `npm run build` and the output folder is `dist`. No private environment variables are needed.

## Content

The opening portrait is stored in `src/assets/suhitha.webp`. The site uses a WebGL smoke effect with a Canvas fallback. The contact form opens the visitor's email app.

Personal images are reserved for the portfolio owner. Font licenses are included under `public/fonts`.
