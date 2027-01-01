# Project: Amr Ziada Interiors

> Project brief for this client. Fill what you know; leave the rest empty.
> Claude reads this after CLAUDE.md. Anything written here wins over CLAUDE.md for this project.

---

## 👤 Client
- **Name (Arabic / English):** عمرو زيادة / Amr Ziada Interiors
- **Field:** interior design, facades, decoration
- **City:** Cairo
- **Years of experience:**
- **Target audience:** (who visits the site, age, what they want)
- **What makes them different:** (1-2 lines)

---

## 📱 Contact & Social
- **WhatsApp:** 201026000056 (confirmed by Ahmed 2026-12-28; lives in `src/data/Config.ts`)
- **Phone:**
- **Email:** [PLACEHOLDER] `hello@atelieramr.com` in Config looks like a sample; Ahmed will bring the real one
- **Instagram:**
- **TikTok:**
- **Facebook:**
- **Google Maps link / address:**
- **Old website:**

---

## 🎨 Brand
- **Logo:** provided / needs design
- **Brand colors:** (hex if known, or "pick for me")
- **Vibe:** (e.g. premium, friendly, medical, luxury, playful)
- **Design direction:** auto / soft / minimalist / brutalist / awwwards
- **Motion level:** minimal / medium / rich
- **Default language on first visit:** ar / en
- **Default theme on first visit:** system / light / dark
- **Fonts:** (leave empty to let Claude pick an Arabic + Latin pair)
- **Reference sites he likes:**
- **Things he does NOT want:**

> Fixed by CLAUDE.md for every site, no need to write here: Arabic + English, RTL, light + dark mode, client image system, auto WebP.

---

## 📄 Pages & Content
- **Pages:** Home, Projects (`#projects`), Contact (`#contact`). The page lives in the address, so Back and shared links work
- **Main CTA:** (e.g. Book on WhatsApp, Call, Order)
- **Contact method:** the contact form opens WhatsApp with the message filled in; the visitor presses send there. Nothing is stored on the site
- **Services or products:** (list, with prices if shown)
- **Copy (text):** provided by client / Claude writes it (Arabic + English)
- **Testimonials:** provided / not needed
- **Gallery / portfolio items:** (how many, which categories)

---

## 🖼️ Images & Media
- **Photos:** provided / placeholders until client uploads
- **Videos:** provided / not needed (hero video? yes / no)
- **Who uploads images later:** client (GitHub collaborator) / me
- **Client's GitHub username (if he uploads):**

---

## 🚀 Delivery
- **Platform:** GitHub Pages / Vercel / Netlify
- **Domain:** client's own (write it) / GitHub Pages link for now
- **EmailJS:** yes / no
- **Deadline:**

---

## 💬 Notes
### Decided by Ahmed, 1 Jan 2027
- The numbers (15+ years, 180 projects, 65 awards, 3 countries) are real and confirmed with Amr
- The project photos are Amr's own work
- "Coastal Retreat" lost its description because it spoke of the Atlantic while the place is Cairo. Amr sends the real text
- Arabic and light mode: yes, in a separate PR

### Still open
- `Project-4.jpg` and `Project-7.jpg` are the same file, shown as two projects (Bel Air Residence, Studio Atelier)

### How it works now
- `BackgroundVideo.tsx`: every background video is silent, loads and plays only on screen, and stays on its poster with reduced motion
- `Rotation360.tsx`: tap, click or Enter turns the card; a sideways swipe turns it too. Keep `touchAction: 'pan-y'`: without it Chrome on phones reads the swipe as Back and leaves the site
- Small accent text uses `walnut` on near-black, `walnut-light` on charcoal, cream over photos. Buttons use `walnut-dark`. All text measured at WCAG AA over the real photo and video pixels at 375, 768 and 1440
