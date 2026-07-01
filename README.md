# Gonçalo Pereira — Personal Website

Personal portfolio website built with a hacker/terminal aesthetic.

## Stack

- **React 19** + **TypeScript** + **Vite**
- **Tailwind CSS v4**
- **Framer Motion** — animations
- **cmdk** — command palette (Ctrl+K)
- **react-syntax-highlighter** — skills JSON block
- **react-type-animation** — typewriter effect

## Features

- Boot sequence intro (once per session)
- Matrix rain background
- Glitch text animations
- Dark / Light / System theme toggle
- Ctrl+K command palette
- Fully responsive

## Getting started

```bash
npm install
npm run dev
```

## Personalisation

All content lives in one file:

```
src/data/content.ts
```

Edit your name, bio, skills, experience, and projects there — no other files need to change.

## Deploy

```bash
npm run build
vercel --prod
```
