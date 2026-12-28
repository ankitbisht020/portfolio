# Ankit Bisht · Portfolio

**Live site: [ankitbisht.vercel.app](https://ankitbisht.vercel.app)**

My personal portfolio and freelance site, built with Next.js, Tailwind CSS and Firebase.
All content (projects, skills, services, FAQ and more) lives in a Firebase Realtime Database,
so the site updates within a minute of an edit, without a redeploy.

## Features

- **Freelance-ready:** services with "Get a quote" buttons, how-I-work steps, FAQ, client testimonials
  and an availability badge, all editable from Firebase.
- **Project enquiry form:** project type and budget fields, EmailJS delivery and an optional auto-reply.
- **Interactive extras:** a working terminal (`help`, `services`, `hire`…), a ⌘K / Ctrl+K command menu,
  and an AI assistant that answers questions from the portfolio data.
- **Seasonal mode:** snow, a Santa hat and a Christmas greeting from Dec 15 to Dec 25, then snow and a
  New Year greeting until Jan 6, switched on and off by date.
- **SEO:** generated link-preview image, structured data, sitemap and robots.txt.
- Dark mode, reduced-motion support, Vercel Analytics.

## Tech stack

[Next.js](https://nextjs.org) · [React](https://react.dev) · [Tailwind CSS](https://tailwindcss.com) ·
[Framer Motion](https://www.framer.com/motion) · [Firebase](https://firebase.google.com) ·
[EmailJS](https://www.emailjs.com) · [Vercel](https://vercel.com)

## Run locally

```bash
git clone https://github.com/ankitbisht020/portfolio.git
cd portfolio
npm install
```

Create a `.env` file with at least:

```
NEXT_PUBLIC_FIREBASE_DATABASE_URL=https://<your-db>.firebaseio.com
```

Then run `npm run dev` and open http://localhost:3000.

[data.json](data.json) shows the shape of the Firebase data. [UPGRADE.md](UPGRADE.md) lists every
environment variable and the optional freelance content you can add.

## Credits

Started from [next-portfolio](https://github.com/jigar-sable/next-portfolio) by Jigar Sable (MIT licence)
and since extended with the features above.
