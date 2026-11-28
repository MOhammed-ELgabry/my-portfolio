# Mohammed Elgabry — Portfolio

Personal portfolio showcasing my projects, experience and skills as a Frontend / React developer.

**Live site:** https://my-portfolio-black-delta-33.vercel.app

## Tech Stack

- [React](https://react.dev) + [Vite](https://vite.dev)
- [Tailwind CSS](https://tailwindcss.com)
- [Framer Motion](https://motion.dev) for animations
- [Lenis](https://lenis.darkroom.engineering) for smooth scrolling
- [React Icons](https://react-icons.github.io/react-icons)
- [Formspree](https://formspree.io) for the contact form
- Deployed on [Vercel](https://vercel.com)

## Getting Started

```bash
npm install
npm run dev
```

Other scripts:

| Command           | Description                    |
| ----------------- | ------------------------------ |
| `npm run build`   | Production build into `dist/`  |
| `npm run preview` | Preview the production build   |
| `npm run lint`    | Run ESLint                     |

## Environment Variables

Copy `.env.example` to `.env` and fill in the values:

```bash
cp .env.example .env
```

| Variable            | Description                                                                                          |
| ------------------- | ---------------------------------------------------------------------------------------------------- |
| `VITE_FORMSPREE_ID` | Your Formspree form ID (the part after `https://formspree.io/f/`). Used by the contact form to send messages. |

If `VITE_FORMSPREE_ID` is not set, the contact form falls back to opening the visitor's email client (`mailto:`) with the message pre-filled, so no message is lost.

On Vercel, add `VITE_FORMSPREE_ID` under **Project Settings → Environment Variables** and redeploy.

> `.env` is git-ignored — never commit real values.
