# Joe Mark — Portfolio Website

Personal portfolio for Joe Mark, Digital Marketer & Agency Founder.

Built with **React 18** + **Tailwind CSS 3** — single-page, fully responsive, smooth-scroll layout.

---

## Project Structure

```
src/
├── components/
│   ├── Navbar.jsx          — Sticky nav with mobile hamburger menu
│   ├── Hero.jsx            — Full-screen hero with CTA + quick stats
│   ├── About.jsx           — Bio, photo, specialty chips
│   ├── Services.jsx        — 6-card services grid
│   ├── CaseStudies.jsx     — 4 result cards with metric blocks
│   ├── Skills.jsx          — Skill bars + tool chip grid
│   ├── Testimonials.jsx    — Carousel with dot/arrow nav
│   ├── Contact.jsx         — Contact form + email/LinkedIn links
│   └── Footer.jsx          — Simple footer
├── hooks/
│   └── useScrollReveal.js  — IntersectionObserver scroll animations
├── App.jsx                 — Root component
├── index.jsx               — ReactDOM entry point
└── index.css               — Tailwind directives + reveal animation CSS
```

---

## Running Locally

### Prerequisites
- Node.js 18+ and npm

### Steps

```bash
# 1. Install dependencies
npm install

# 2. Start dev server (opens at http://localhost:3000)
npm start
```

---

## Building for Production

```bash
npm run build
```

Outputs a static bundle to the `build/` folder — ready to deploy.

---

## Deploying

### Vercel (recommended)
1. Push to GitHub
2. Go to [vercel.com](https://vercel.com) → New Project → Import your repo
3. Vercel auto-detects Create React App — just click **Deploy**
4. Done. Auto-deploys on every `git push`.

### Netlify
1. Push to GitHub
2. Go to [netlify.com](https://netlify.com) → Add new site → Import from Git
3. Build command: `npm run build`
4. Publish directory: `build`
5. Click **Deploy**

---

## Customisation Checklist

Search the codebase for `// TODO:` comments — each one marks something to personalise:

| Location | What to update |
|---|---|
| `Hero.jsx` | Quick-stat numbers (ad spend, leads, campaigns) |
| `Hero.jsx` | Tagline copy |
| `About.jsx` | 3 bio paragraphs + years of experience badge |
| `About.jsx` | Your photo (replace the placeholder `<div>`) |
| `CaseStudies.jsx` | All metric values (X%, $X, X K+) + client names + descriptions |
| `Skills.jsx` | Skill bar percentages + tool emoji → real SVG logos |
| `Testimonials.jsx` | 3 real client quotes, names, titles, companies |
| `Contact.jsx` | Email address + LinkedIn URL |
| `Contact.jsx` | Form handler (Formspree / EmailJS) to replace `console.log` |
| `Footer.jsx` | LinkedIn URL |
| `public/index.html` | `<title>` tag + meta description + favicon |

---

## Color Palette

| Token | Hex | Usage |
|---|---|---|
| Navy base | `#060a3e` | Hero bg, dark sections, nav |
| Navy mid | `#0f145e` | Text headings, card accents |
| Navy light | `#1a237e` | Gradient steps |
| Orange 500 | `#f97316` | CTA buttons, highlights |
| Orange 400 | `#fb923c` | Hover states, accents |

To change the accent colour (e.g. teal instead of orange) — find/replace `orange-` in all component files.

---

## Adding a Real Form Backend

The contact form calls `console.log` on submit. To make it actually send messages:

**Option A — Formspree (no backend needed):**
```jsx
// In Contact.jsx handleSubmit, replace the setTimeout block with:
const res = await fetch("https://formspree.io/f/YOUR_FORM_ID", {
  method: "POST",
  headers: { "Content-Type": "application/json" },
  body: JSON.stringify(form),
});
if (res.ok) setStatus("sent");
```

**Option B — EmailJS:**
Install `@emailjs/browser`, follow their React quickstart, and call `emailjs.send(...)` in `handleSubmit`.
