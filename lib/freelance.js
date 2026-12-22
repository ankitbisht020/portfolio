// Freelance content shown in the Services, Process, FAQ and Testimonials sections,
// the hero badge and the contact form.
//
// Everything here is a default. Add a node with the same name in Firebase
// (freelance, services, process, faq, testimonials) to replace it without
// touching code. See UPGRADE.md for the exact shape of each one.

export const DEFAULT_FREELANCE = {
  available: true, // false shows an amber "booked" badge instead of the green one
  status: 'Available for freelance projects',
  responseTime: '24 hours',
  budgets: ['Under $500', '$500 – $2,000', '$2,000 – $5,000', '$5,000+', 'Not sure yet'],
};

// icon: web | api | ai | site | mobile | fix | data | design | shop | code
export const DEFAULT_SERVICES = [
  {
    icon: 'web',
    title: 'Web apps & SaaS',
    desc: 'Full-stack products taken from idea to launch, with clean code your team can keep building on.',
    points: ['Auth, dashboards and admin panels', 'Integrations with the tools you already use', 'Deployed, tested and documented'],
  },
  {
    icon: 'api',
    title: 'APIs & backend',
    desc: 'Fast, secure APIs and real-time systems designed to hold up in production.',
    points: ['REST and real-time APIs', 'Database design and tuning', 'Cloud deployment and monitoring'],
  },
  {
    icon: 'ai',
    title: 'AI features',
    desc: 'Chat assistants, smart search and automation added to your product or workflow.',
    points: ['Chatbots that answer from your own data', 'Automating repetitive work', 'Guardrails on cost and quality'],
  },
  {
    icon: 'site',
    title: 'Websites & landing pages',
    desc: 'Fast, SEO-friendly sites that turn visitors into enquiries.',
    points: ['Responsive on every screen', 'Tuned for speed and search', 'Content you can update yourself'],
  },
];

export const DEFAULT_PROCESS = [
  { title: 'Discovery call', desc: 'A short call about your goals, your users and your deadline.' },
  { title: 'Plan & quote', desc: 'A clear scope, timeline and written quote before any work starts.' },
  { title: 'Build & review', desc: 'Regular progress updates and a live preview link you can test as it grows.' },
  { title: 'Launch & support', desc: 'I deploy it, hand everything over, and stay available for fixes after launch.' },
];

export const DEFAULT_FAQ = [
  {
    q: 'How much does a project cost?',
    a: 'It depends on the scope. After a short call I send a written quote, either a fixed price or a weekly rate, so there are no surprises.',
  },
  {
    q: 'How long does a project take?',
    a: 'A landing page usually takes 1–2 weeks and a full web app 4–8 weeks. You get a timeline together with the quote.',
  },
  {
    q: 'Do you work with clients outside India?',
    a: 'Yes. I work remotely with clients in any time zone and keep regular overlap hours for calls.',
  },
  {
    q: 'What do you need from me to get started?',
    a: 'A short description of the idea, any designs or sites you like, and access to existing code or accounts if there are any.',
  },
  {
    q: 'Who owns the code?',
    a: 'You do. Once the project is paid for, the code, designs and accounts are fully yours.',
  },
  {
    q: 'Can you help after launch?',
    a: 'Yes. Bugs found after launch get fixed, and monthly maintenance is available if you need ongoing help.',
  },
];

// Firebase returns an object instead of an array when list keys have gaps.
const toList = (value) => {
  if (Array.isArray(value)) return value.filter(Boolean);
  if (value && typeof value === 'object') return Object.values(value).filter(Boolean);
  return [];
};

const listOr = (value, fallback) => {
  const list = toList(value);
  return list.length ? list : fallback;
};

export const withFreelanceDefaults = (data) => {
  if (!data || typeof data !== 'object') return data;
  const freelance = { ...DEFAULT_FREELANCE, ...(data.freelance || {}) };
  freelance.budgets = listOr(freelance.budgets, DEFAULT_FREELANCE.budgets);

  return {
    ...data,
    freelance,
    services: listOr(data.services, DEFAULT_SERVICES),
    process: listOr(data.process, DEFAULT_PROCESS),
    faq: listOr(data.faq, DEFAULT_FAQ),
    testimonials: toList(data.testimonials).filter((t) => t.quote && t.name),
  };
};
