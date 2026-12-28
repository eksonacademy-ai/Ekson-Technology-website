# EKSON Technology Website (GitHub Pages Edition)

Static multi-page corporate website for **EKSON Technology** (technology arm of Almotahida Group), rebuilt specifically for zero-server deployment on **GitHub Pages** (and also compatible with Vercel, Netlify, or any static host).

## Tech Stack

- **Frontend:** React 19, Vite (`base: './'`), React Router 7 (`HashRouter` — works natively on GitHub Pages with no 404 on refresh)
- **Styling:** Tailwind CSS v4 (`@tailwindcss/vite`) with **Helvetica Neue / Helvetica** typography and official EKSON brand palette (`#0B627D`, `#31B0D7`, `#7B7A88`, `#183B48`, `#F4F5F6`), diagonal geometric accents, and transparent dark-mode logo (`ekson-logo-dark.png`)
- **Motion & UX:** Framer Motion (`MotionPrimitives` scroll reveals, parallax, counters, marquee), Lenis smooth scrolling, Radix Tabs & Dialog, Embla Carousel, Sonner notifications
- **Icons:** Lucide React (`lucide-react`)

## Publish Directly on GitHub Pages (Step by Step)

1. **Create a new repository** on [github.com/new](https://github.com/new) (Public for free GitHub Pages).
2. **Upload this folder's files** (either via `git push` below, OR via **Add file → Upload files** on GitHub — make sure `.github/workflows/deploy.yml` and `src/data/eksonData.js` are included; using `git` is the most reliable way to include hidden files and nested folders).
   ```bash
   git init
   git add .
   git commit -m "Update: About page, Framer Motion animations, Lucide icons"
   git branch -M main
   git remote add origin https://github.com/<your-username>/<your-repo>.git
   git push -u origin main
   ```
3. In your GitHub repo, go to **Settings → Pages**.
4. Under **Build and deployment → Source**, select **`GitHub Actions`**.
5. GitHub automatically runs `.github/workflows/deploy.yml`, builds `dist/`, and publishes your live website to:
   `https://<your-username>.github.io/<your-repo>/`

*(If you connect a custom domain like `eksontech.com`, add it under **Settings → Pages → Custom domain** — relative `./assets/...` paths work on both subpaths and custom domains automatically.)*

## Routes

| Route | Description |
| --- | --- |
| `#/` | Home — Full-bleed high-voltage VR Hero, Capability ticker, Trusted By logo slider, Why EKSON, High-Risk & Extreme-Danger Scenarios (underwater welding, blocked-exit fire, confined space, high-voltage tower), Solving Long & Complex Training, Core Capabilities, Industries showcase, Newsletter |
| `#/about` | About Us — Company overview, animated KPI counters, 2018–2026 scroll-drawn timeline, Vision & Mission, Values, In-House capabilities, Partners, and direct contact CTA |
| `#/services` | Core Services overview & Motion Simulators studio configurator (Apex Cockpit, Compact 2DOF, Industrial 3DOF Tripod, Multi-Seat Crew Theater) |
| `#/services/:slug` | Dedicated service pages for `custom-vr`, `motion-simulators`, `training-platform` |
| `#/industries` | Industries directory showcasing four core sectors and use-case counts |
| `#/industries/:slug` | Dedicated industry pages with unique imagery & structured Problem / Challenge / Solution case studies (`oil-gas`, `healthcare`, `construction`, `education`) |
| `#/solutions` | Customized Solutions directory |
| `#/solutions/:brand` | One-page brand definitions for `careerx`, `xabilitys`, `spaces`, `guidesift`, `kubix` |
| `#/events` | Events & Live Activations with multi-photo gallery modal |
| `#/blog` | Official delegation visits & Industry Guides with filters and reader modal |
| `#/contact` | Contact details, inquiry form, and newsletter signup |

## Connect Live Email Delivery for Forms (Optional)

Because GitHub Pages has no backend server, the **Newsletter** and **Contact** forms work safely out of the box using browser validation + `localStorage` / pre-filled `mailto:info@eksontech.com` drafts.

To receive submissions directly in your inbox without running a server:
1. Create a free form at [formspree.io](https://formspree.io) (or Web3Forms).
2. Paste the endpoint URLs into `FORMS_CONFIG` at the top of `src/data/eksonData.js`:
   ```js
   export const FORMS_CONFIG = {
     newsletterEndpoint: 'https://formspree.io/f/YOUR_NEWSLETTER_ID',
     contactEndpoint: 'https://formspree.io/f/YOUR_CONTACT_ID'
   };
   ```
3. Push to GitHub — GitHub Actions rebuilds and deploys automatically.

## Local Preview (Optional)

Do **not** double-click `index.html` directly (`file://`). Instead:
- **Windows:** Double-click **`start-windows.bat`** (requires Node.js LTS from [nodejs.org](https://nodejs.org/)).
- **Terminal:**
  ```bash
  npm install
  npm run build
  npm run preview
  ```
