# 🎓 Memories Stay Forever

> *"From strangers to unforgettable stories."*

A premium, **members-only digital yearbook** for the Computer Applications batch, 2023–2026 — built as a fully static React app. No database, no server: member passes are verified on the device and every archive stays local.

**Live site:** [https://memory-albums.vercel.app](https://memory-albums.vercel.app)

Built and maintained by **Sam** · [portfolio](https://portfolio-beta-sam.vercel.app)

---

## ✨ What's inside

- **Members-only access** — per-member passes verified with PBKDF2 (Web Crypto), no plaintext passwords, no backend, plus a light attempt throttle on the login screen.
- **Modern design system** — token-based styling, **dark + light themes**, four accent presets, aurora glass, fluid type, reduced-motion support.
- **Custom lightweight hero** — canvas constellation (no Three.js/VANTA CDN).
- **Albums** — College life, Tours & trips, Workplace, Events & farewell, Candid & friends.
- **Gallery** — masonry photos, a landscape video grid, search, lightbox with zoom, **timeline view**, and a full-screen **“Play yearbook” slideshow**.
- **Students** — searchable grid ⇄ carousel, sortable, with personal favourites.
- **Memory book** — save favourite students privately on the device.
- **Command palette** — press `Ctrl/⌘ + K` to search names, bios, quotes, albums and pages.
- **Settings page** — theme, accent, session details, backup/restore, clear local data.
- **Share cards** — export a 1080×1350 PNG keepsake for any student, generated on-device.
- **Print yearbook** — a print-optimised page for the whole batch, ready for “Save as PDF”.
- **Secure local store** — IndexedDB persistence with optional AES-GCM encrypted backup export/import.
- **Installable & offline** — web manifest and a service worker that caches the app shell and assets.
- **Self-hosted fonts** — Cormorant Garamond, DM Sans and Playfair Display ship with the app (no Google Fonts requests).
- **Freelance section** — packages, process and FAQ for commissioning a yearbook for any group.

---

## 🚀 Quick start

```bash
cd frontend
npm install
npm run dev          # → http://localhost:5173
```

Production build:

```bash
npm run build        # → frontend/dist/
npm run preview      # preview the production build
```

### Member passes

The current passes are **not committed to this repository**. Ask the owner, or rotate them before sharing:

```bash
# from the repository root
node scripts/generate-pass.js "Member Name" "a-long-unique-passphrase" "Student"

# or inside frontend/
npm run hash-pass "Member Name" "a-long-unique-passphrase" "Student"
```

Paste the printed object into `frontend/src/data/access.js`.

**Demo pass on the login screen.** `demoHint` in `access.js` currently points at the **Guest** pass (`Guest-2026!welcome`), which is shown publicly on the login page so anyone can preview the template. This is intentional and safe: it is the only pass allowed to appear in the UI. Every real member pass must stay private — never place one in `demoHint`, a comment, or this README. To hide the demo card entirely, set `demoHint = null`; to expose a different pass, change it to that member's plaintext pass *only* if you accept that it becomes public.

> ⚠️ **Change every pass before going live.** Because the site is static, the hashes ship to the browser; use long, unique passphrases and rotate them if the link spreads. Exposing a working demo pass means the gate is effectively open to anyone reading the page — fine for a showcase, not for a genuinely private archive.

---

## 🔐 Security boundary — read this

A browser-only app can **never** make media truly private. This project provides:

- passphrase hashing (PBKDF2-SHA256, 150k iterations) so raw passwords are not shipped;
- an IndexedDB session with a 7-day expiry;
- optional AES-GCM encryption for exported backups;
- no third-party analytics, fonts or trackers.

It does **not** protect against someone who has the device and inspects in-memory data — or someone who guesses/copies a direct media URL. Files under `public/assets` are served like any static asset.

**If you need real access control**, put the deployment behind host-level protection: Cloudflare Access, Netlify password protection, Vercel Password Protection, or HTTP basic auth. That is the only way to stop direct media URLs from working.

---

## 🗺️ Routes

| Route | Page |
|-------|------|
| `/login` | Members-only gate |
| `/` | Home · hero, story, carousel, albums, hire section |
| `/students` | All students (grid ⇄ carousel, search, sort) |
| `/gallery` | Albums, filters, search, lightbox, timeline, slideshow |
| `/student/:id` | Student profile + share card |
| `/favorites` | Personal memory book |
| `/settings` | Theme, accent, session, backup, local data |
| `/print` | Print-ready yearbook |
| `/images`, `/videos` | Redirect to `/gallery` |

---

## 📁 Project structure

```
frontend/
├── index.html                 # Shell (self-hosted fonts, no CDN scripts)
├── public/
│   ├── manifest.json          # PWA manifest
│   ├── sw.js                  # Offline shell service worker
│   ├── og-image.jpg           # Social preview
│   ├── icons/                 # SVG + PNG app icons
│   └── assets/{images,videos}
└── src/
    ├── App.jsx                # Lazy routes, error boundary, providers
    ├── index.css              # Design system (tokens, themes, print styles)
    ├── context/               # Auth, Theme, Favorites
    ├── storage/               # db.js, crypto.js (+ tests), store.js
    ├── data/
    │   ├── students.js        # Student records
    │   ├── media.json         # Albums, gallery, videos, posters, alts
    │   └── access.js          # Hashed member passes
    ├── components/            # Navbar, Hero, Gallery pieces, CommandPalette, ui
    ├── pages/                 # Home, Students, Gallery, Favorites, Profile, Settings, Print, Login
    └── utils/                 # avatar, share card, page meta, focus trap
```

---

## 🎨 Customising

| What | Where |
|------|-------|
| Student data | `frontend/src/data/students.js` |
| Albums & media | `frontend/src/data/media.json` |
| Member passes | `frontend/src/data/access.js` (+ `scripts/generate-pass.js`) |
| Theme / accent | Settings page or Navbar; tokens in `src/index.css` |
| Brand / copy | `index.html`, `FreelanceSection.jsx`, `Footer.jsx`, `README.md` |

### Adding media

Drop files into `frontend/public/assets/images/gallery/` or `frontend/public/assets/videos/`, then add an entry to `media.json`:

```json
{
  "id": "g8",
  "src": "/assets/images/gallery/new-photo.jpg",
  "album": "college",
  "title": "A caption",
  "alt": "Describe what is happening in the photo",
  "date": "2026",
  "width": 1600,
  "height": 1067
}
```

For a video, also add a `poster` image:

```json
{
  "id": "v5",
  "src": "/assets/videos/new-clip.mp4",
  "poster": "/assets/videos/posters/new-clip.jpg",
  "album": "events",
  "title": "A caption",
  "alt": "Describe the clip",
  "date": "2026",
  "duration": 30
}
```

`album` must be one of the ids in the top-level `albums` array (or add a new album there).

### Video pipeline

Videos dominate page weight. Keep clips at **720p, H.264, ~1–2 Mbps** and generate a 1280×720 poster:

```bash
# compress (from the original, not an already-compressed file)
ffmpeg -i input.mp4 \
  -vf "scale=w='min(1280,iw)':h='min(720,ih)':force_original_aspect_ratio=decrease:force_divisible_by=2" \
  -c:v libx264 -preset slow -crf 29 -pix_fmt yuv420p \
  -c:a aac -b:a 96k -ac 2 -movflags +faststart output.mp4

# poster
ffmpeg -ss 1 -i input.mp4 -frames:v 1 \
  -vf "scale=1280:720:force_original_aspect_ratio=increase,crop=1280:720" \
  -q:v 4 poster.jpg
```

Originals are kept outside the deployed app in `media-originals/` (git-ignored).

---

## 🧪 Quality checks

```bash
cd frontend
npm run lint         # ESLint (React + hooks)
npm test             # Vitest: crypto + encrypted backup round-trip
npm run build        # production build
npm run format       # Prettier
```

CI (`.github/workflows/ci.yml`) runs install → lint → test → build on every push. `.lighthouserc.json` contains performance/accessibility budgets for Lighthouse CI.

---

## 🌐 Deployment

**Live site** — [https://memory-albums.vercel.app](https://memory-albums.vercel.app)

**Vercel** — import the repo; `vercel.json` builds `frontend` and serves `frontend/dist` with SPA rewrites, long-lived asset caching, and security headers (CSP, nosniff, referrer policy, permissions policy).

**Any static host** (Netlify, GitHub Pages, Cloudflare Pages):

1. `cd frontend && npm install && npm run build`
2. Deploy `frontend/dist`
3. Configure an SPA fallback to `index.html`

> The service worker is registered in production only. Bump `VERSION` in `frontend/public/sw.js` when you change caching behaviour.

---

## 🧱 Stack

- React 18 + React Router 6 (lazy routes)
- Vite 8
- Framer Motion (respects `prefers-reduced-motion`)
- react-hot-toast
- Web Crypto API + IndexedDB (no third-party storage)
- Self-hosted Fontsource fonts
- Vitest + ESLint + Prettier

---

## 💼 Want one for your group?

This is a **freelance template by Sam**. The same experience can be crafted for college/school batches, tours & trips, workplaces & internships, farewells, reunions, weddings, baby showers, team offsites and more — private, password-gated and built around your story.

**Contact:** [portfolio-beta-sam.vercel.app](https://portfolio-beta-sam.vercel.app)

---

*Made with memories · 2023–2026 batch · template by Sam*
