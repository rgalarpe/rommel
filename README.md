# ROMMEL.DEV — Synthwave Developer & Designer Portfolio

Hello friends, acquaintances, colleagues, future colleagues, clients, overlords, and bosses 👋

This is me, **Rommel**, building this portfolio with my sheer will—lol, just kidding. Some parts were crafted manually on my end, while most of it was built alongside **Google Antigravity** and **Google Stitch**. Both are great tools, by the way: **Antigravity** for the heavy lifting in code, and **Google Stitch** for UI wireframing so you don't spend three hours pushing pixels around until you start questioning your life decisions xD.

The visual direction leans into **synthwave** pulled toward **electric blue/cyan and crimson red**—a subtle nod to *The Matrix* (Red Pill / Blue Pill) and *WandaVision*. Cool, right?

Anyway, I'll let my AI take over from here for the proper technical notes and documentation.

---

## Technical Documentation *(AI-Generated, Human-Approved)*

### 1. Design System & Visual Identity
- **Synthwave Duality Palette:** Deep dark void surfaces (`#15121d` / `#100c18`) accented by luminous cyan (`#00f3ff`) and crimson-magenta (`#ff4a8d`), styled with **Tailwind CSS v4** (`@theme` tokens in `src/index.css`) and frosted glassmorphism panels (`backdrop-blur-xl`).
- **Typography:** `Space Grotesk` for display & section headings, `Inter` for body readability, and `JetBrains Mono` for terminal commands, telemetry badges, and metadata.
- **Matrix Easter Egg (`#services`):** A two-column **Select Your Reality** section pairing the **Blue Pill** (*Full-Stack Web Engineering*) and **Red Pill** (*Editorial Design & Video Production*).
- **Personal Touchpoints:** Dual-layer studio-to-synthwave hover portrait, authentic life metrics (`44 Mountains`, `26 Provinces`, and a subtly bouncing **`∞ Memories`** button that opens a YouTube playback modal), plus a collapsible **Verified Credentials** archive drawer.
- **Responsive Layout:** Tuned across desktop, tablet, and mobile viewports with a clean `< 1024px` slide-down navigation drawer and `overflow-x-clip` containment.

### 2. Interactive Magnetic Grid Background
- Powered by a fixed full-viewport HTML5 `<canvas>` (`src/components/MagneticGrid.jsx`) rendering a `48px × 48px` synthwave grid.
- **Spring-Damped Magnetic Warp:** Grid intersections within a `185px` radius gently bend toward the cursor (`13px` max pull) and elastically settle back when the pointer moves away.
- **Subtle Neon Magnetism Glow:** Uses additive (`lighter`) blending to cast a soft cyan/violet/magenta aura beneath the cursor, illuminating warped grid lines and intersection nodes without distracting from foreground text.
- **Performance-Conscious:** Automatically pauses its `requestAnimationFrame` loop once vertices settle.

### 3. Scroll Choreography & Micro-Interactions
- Built with a lightweight, zero-dependency `IntersectionObserver` wrapper (`src/components/Reveal.jsx`) using GPU-accelerated `opacity` and `transform` transitions.
- **Above-the-Fold Hero:** Sized to `min-h-[calc(100dvh-4rem)]` so only the navbar and hero appear on initial load; the interactive terminal sits cleanly below the fold and triggers a `700ms` boot-up slide-in when scrolled into view.
- **Distinct Per-Section Motion:** Directional glides for dual panels (`slide-left` / `slide-right`), timeline card reveals off the neon spine, `zoom-up` project & credential cards, and refined hover states (`-translate-y-1`, accent border glow, and `scale-[1.02]` thumbnail zoom).

### 4. Terminal-Style Approach
- **Developer Diagnostics Terminal (`HeroSection.jsx`):** Simulates a live cloud-node readout (`rommel@synthcore-node-01`) printing a formatted `manifest.json` with core stack, multimedia & AI tools, hobbies, and personal trivia, complete with a stepped 1Hz blinking cursor.
- **Command-Output Footer (`Footer.jsx`):** Left-aligned executed terminal command (`$ ./rommel.is-a.dev --owner`) followed by `© Rommel Galarpe 2026` and a blinking cursor.
- **Live Payload Console (`ContactSection.jsx`):** Real-time `[200 OK]` / `[ERR]` terminal output beneath the contact form reflecting actual API responses.

### 5. Contact Hub & Real Email Delivery (Cloudflare Pages + Resend)
- **Direct Channels:** Clickable `mailto:` email, **WhatsApp** card that opens a scannable QR code modal, **Calendly** 30-minute booking link, and brand-icon links for **GitHub**, **LinkedIn**, and **Instagram**.
- **`$ SEND_PAYLOAD` Form & Pages Function (`functions/api/contact.js`):**
  - Deployed on **Cloudflare Pages** (`wrangler.toml`), serving the Vite build from `dist` and automatically exposing `functions/api/contact.js` at `POST /api/contact`.
  - Validates `name`, `email`, `subject`, and `message` with length limits and includes a silent hidden `website` honeypot field to filter automated bots.
  - Dispatches formatted **dark synthwave HTML receipts** (plus plain-text fallback) via the **Resend API** directly to Rommel's inbox with `reply_to` bound to the visitor's email address—so replying in Gmail goes straight back to the sender.

---

## Tech Stack

- **Frontend:** React 19, Vite 6, Tailwind CSS v4
- **Backend / Hosting:** Cloudflare Pages + Pages Functions (`wrangler.toml`, `functions/api/contact.js`)
- **Email Gateway:** Resend API

---

## Local Development & Deployment

### Run Frontend Locally
```bash
npm install
npm run dev
```

### Test Full Stack Locally (Frontend + `/api/contact`)
```bash
cp .dev.vars.example .dev.vars
# Add your RESEND_API_KEY=re_... inside .dev.vars
npm run build
npx wrangler pages dev dist
```

### Production Deployment (Cloudflare Pages)
- **Build command:** `npm run build`
- **Build output directory:** `dist`
- **Required Secret:** Set `RESEND_API_KEY` under **Cloudflare Dashboard → Workers & Pages → `rommel` → Settings → Variables and Secrets**.
