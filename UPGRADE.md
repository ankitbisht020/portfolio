# Portfolio upgrade notes

## What changed
- SEO: real `<title>`, description and Open Graph tags generated from Firebase data (`app/page.jsx`).
- Speed: page is cached and re-reads Firebase every 60s (`revalidate = 60`); social icons no longer bundle all of Font Awesome (632 kB → 213 kB first load JS).
- New sections: Impact (animated stats + achievements), Terminal (interactive CLI).
- ⌘K / Ctrl+K command menu, reading progress bar, active nav highlighting.
- Projects: "All" filter, animated filtering, tilt on hover, tech chips, details modal, links visible on mobile.
- Ask AI chat widget + `app/api/ask/route.js` (hidden until configured).
- Recruiter-facing CTA replaces the "fork this template" banner.
- Contact: copy-email / mailto buttons, EmailJS keys via env vars, focus rings.

## Environment variables (Vercel → Settings → Environment Variables)
| Variable | Required | Notes |
|---|---|---|
| `NEXT_PUBLIC_FIREBASE_DATABASE_URL` | yes | Already set. |
| `NEXT_PUBLIC_CONTACT_EMAIL` | no | Defaults to ankitbisht9837@gmail.com |
| `NEXT_PUBLIC_EMAILJS_SERVICE_ID` | no | Falls back to the current value |
| `NEXT_PUBLIC_EMAILJS_TEMPLATE_ID` | no | Message-to-owner template; falls back to `template_g5os26u` |
| `NEXT_PUBLIC_EMAILJS_PUBLIC_KEY` | no | Falls back to the current value |
| `NEXT_PUBLIC_EMAILJS_AUTOREPLY_TEMPLATE_ID` | no | Second EmailJS template that auto-replies to the visitor; skipped when unset |
| `AI_API_KEY` + `AI_MODEL` | for Ask AI | Chat widget only appears when both are set |
| `AI_BASE_URL` | no | Any OpenAI-compatible API. Default `https://api.openai.com/v1`; Groq: `https://api.groq.com/openai/v1` |
| `AI_FALLBACK_API_KEY` + `AI_FALLBACK_MODEL` (+ `AI_FALLBACK_BASE_URL`) | no | Used only if the primary provider fails |
| `NEXT_PUBLIC_SITE_URL` | no | Your public address, e.g. `https://ankitbisht.dev`. Used for SEO tags, the sitemap and link previews. Defaults to the Vercel production domain |
| `NEXT_PUBLIC_SEASON` | no | Set to `off` to disable the Christmas / New Year decorations |

Redeploy after adding variables.

## Optional Firebase data
- `stats` (array): numbers for the Impact section, e.g. `{ "value": 35, "suffix": "%", "label": "Lower API latency" }`.
  Without it the section shows counts of projects, skills, companies and achievements.
- `projects[n].desc` (string or array of strings): shown in the project details modal.
- `projects[n].type` (optional): "Client project", "Company product" or "Personal project", shown on the project card.

## Freelance update (December 2026)

### What changed
- New sections: **Services** (with "Get a quote" buttons), **How I work**, **FAQ**, and **Testimonials** (hidden until you add some).
- Hero: "Available for freelance projects" badge, "Start a project" and "See my work" buttons.
- Header: Services link and a "Hire me" button.
- Contact: project-type and budget fields, a "what happens next" panel, an optional "Book a call" button (set `about.callUrl` to your Calendly or Cal.com link).
- Terminal: `services`, `hire`, and in season `snow` plus `xmas` (Christmas) or `newyear` (New Year). The command menu has "Start a project" and "Book a call".
- SEO: page title says "Freelance …", a generated link-preview image (`app/opengraph-image.jsx`), structured data, `sitemap.xml` and `robots.txt`.
- Seasonal mode (`lib/season.js`): snow, a Santa hat and a festive greeting from Dec 15 to Dec 25, a New Year greeting from Dec 26 to Jan 6, then everything switches off on its own. Visitors can turn the snow off with the ❄ button. Preview with `?season=christmas`, `?season=newyear` or `?season=off`.
- Removed unused packages (SendGrid, axios, Firebase SDK, `@next/font`, `@react-icons/all-files`) and replaced the deprecated `emailjs-com` with `@emailjs/browser`.

### Editing the freelance content from Firebase
The sections use the defaults in `lib/freelance.js` until you add these nodes at the top level of the database. Any node you add replaces the default for that section.

```json
{
  "freelance": {
    "available": true,
    "status": "Available for freelance projects",
    "responseTime": "24 hours",
    "budgets": ["Under $500", "$500 – $2,000", "$2,000 – $5,000", "$5,000+", "Not sure yet"]
  },
  "services": [
    {
      "icon": "web",
      "title": "Web apps & SaaS",
      "desc": "One or two sentences.",
      "points": ["Short benefit", "Short benefit"],
      "price": "$800"
    }
  ],
  "process": [{ "title": "Discovery call", "desc": "One sentence." }],
  "faq": [{ "q": "Question?", "a": "Answer." }],
  "testimonials": [
    {
      "name": "Client name",
      "role": "Founder, Company",
      "quote": "What they said.",
      "image": "https://… (optional)",
      "link": "https://linkedin.com/in/… (optional)"
    }
  ]
}
```

- `available: false` turns the badge amber; change `status` to something like "Booked until February".
- `icon` is one of `web`, `api`, `ai`, `site`, `mobile`, `fix`, `data`, `design`, `shop`, `code`.
- `price` is optional and shows as "From …".
- Only add testimonials from real clients, with their permission.

### EmailJS
The contact form now also sends `project_type` and `budget`. They are already added to the top of
`message`, so nothing breaks; you can use `{{project_type}}` and `{{budget}}` in the EmailJS template
if you want them as separate lines.
