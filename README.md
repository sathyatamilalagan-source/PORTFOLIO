# Your Name — Portfolio Website

A premium, dark-themed, glassmorphism personal portfolio built with **only HTML, CSS, and vanilla JavaScript** — no frameworks, no build step.

## 📁 Project structure

```
Portfolio/
├── index.html
├── style.css
├── script.js
├── README.md
├── favicon.ico
└── assets/
    ├── images/
    │   └── og-cover.jpg        (social share preview placeholder)
    ├── icons/
    └── resume/
        └── PLACE_YOUR_RESUME_HERE.txt
```

## ▶️ How to run

1. Open the `Portfolio` folder in **VS Code**.
2. Install the **Live Server** extension (if you don't already have it).
3. Right-click `index.html` → **Open with Live Server**.
4. The site opens in your browser at `http://127.0.0.1:5500` (or similar).

No install, no npm, no build tools — it just runs.

## ✅ Personalize before publishing (checklist)

The content facts (education, skills, experience, project, languages) were taken
directly from the details you provided. A few personal fields were **left as
clearly-labeled placeholders** since they weren't provided — search each file
for these and replace them:

| Placeholder | Where it appears | Replace with |
|---|---|---|
| `Your Name` | `index.html` (title, hero, footer), `README.md` | Your real full name |
| `Electrical & Electronics Engineer` | `index.html` `<title>`, meta tags | Your preferred job title, if different |
| `your.email@example.com` | Hero contact link, Contact section | Your real email |
| `+91 00000 00000` | Contact section | Your real phone number |
| `Coimbatore, Tamil Nadu, India` | Contact section | Your real location |
| `#` (social links) | Hero + Footer social icons | Your real LinkedIn / GitHub URLs |
| `assets/resume/Your-Name-Resume.pdf` | Nav bar + Hero "Download Resume" button | Drop your real PDF in `assets/resume/` with this exact filename |
| `assets/images/og-cover.jpg` | Meta `og:image` | Replace with a real 1200×630 preview image if you want a custom social-share card |
| Map placeholder (Contact section) | `index.html` `.map-placeholder` | Replace the inline SVG with a real embedded Google Map `<iframe>` |
| Contact form action | `script.js` `contactForm` submit handler | Currently front-end only (shows a status message). Connect it to a real backend or a form service like Formspree to actually receive messages |

Tip: use **Find & Replace across files** in VS Code (`Ctrl/Cmd + Shift + H`) to
swap `Your Name`, the email, and the phone number everywhere in one go.

## 🎨 Design system

| Token | Value |
|---|---|
| Background | `#050816` |
| Primary | `#7C3AED` |
| Secondary | `#A855F7` |
| Accent | `#06B6D4` |
| Display font | Space Grotesk |
| Body font | Inter |
| Mono/data font | JetBrains Mono |

Signature visual motif: an animated **circuit-node network** in the hero
background and circuit-styled connecting lines in the education/experience
timelines — tying the visuals directly to the Electrical & Electronics
Engineering subject matter, rather than generic particle effects.

## ✨ Included animations

Loader intro, typing effect, scroll-reveal on every section, animated
counters, animated skill/score bars, floating hero illustration, mouse
cursor glow, button ripple, circuit canvas background, hover glow on cards,
smooth scroll, back-to-top button.

## ♿ Accessibility & SEO

- Semantic landmarks (`header`, `nav`, `main`, `section`, `footer`)
- Visible keyboard focus states on all interactive elements
- `aria-label`s on icon-only buttons/links
- `prefers-reduced-motion` respected — animations are disabled/shortened automatically
- Meta description, keywords, and Open Graph tags included in `<head>`

## 📱 Responsiveness

Tested breakpoints at ~1024px (tablet), ~768px (mobile nav collapse), and
~480px (small phones). No horizontal overflow at any width.

## 🧩 Notes

- The **project image**, **hero illustration**, and **map** use custom inline
  SVG placeholders styled to match the theme (no external images/network
  requests required, no "Lorem Ipsum").
- All colors are CSS variables in `style.css` (`:root`) — change the theme by
  editing them in one place.
