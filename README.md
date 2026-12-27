# EKSON Technology Website (GitHub Pages Edition)

Static multi-page corporate website for **EKSON Technology** (technology arm of Almotahida Group), rebuilt specifically for zero-server deployment on **GitHub Pages** (and also compatible with Vercel, Netlify, or any static host).

## Tech Stack

- **Frontend:** React 19, Vite (`base: './'`), React Router 7 (`HashRouter` — works natively on GitHub Pages with no 404 on refresh)
- **Styling:** Tailwind CSS v4 (`@tailwindcss/vite`) — sharp high-contrast minimal design system using EKSON brand colors (`#0B627D`, `#31B0D7`, `#183B48`, `#09181F`, `#F5F7F8`)
- **Motion & UX:** Framer Motion, GSAP + ScrollTrigger, Lenis smooth scrolling
- **Icons:** Lucide React (`lucide-react`)

## Publish Directly on GitHub Pages (Step by Step)

1. **Create a new repository** on [github.com/new](https://github.com/new) (Public for free GitHub Pages).
2. **Upload this folder's files** (either via `git push` below, OR via **Add file → Upload files** on GitHub — make sure the hidden `.github/workflows/deploy.yml` file is included; using `git` is the most reliable way to include hidden files).
   ```bash
   git init
   git add .
   git commit -m "Initial commit: EKSON Technology website"
   git branch -M main
   git remote add origin https://github.com/<your-username>/<your-repo>.git
   git push -u origin main
   ```
3. In your GitHub repo, go to **Settings → Pages**.
4. Under **Build and deployment → Source**, select **`GitHub Actions`**.
5. GitHub automatically runs `.github/workflows/deploy.yml`, builds `dist/`, and publishes your live website to:
   `https://<your-username>.github.io/<your-repo>/`

*(If you connect a custom domain like `ekson.co`, add it under **Settings → Pages → Custom domain** — relative `./assets/...` paths work on both subpaths and custom domains automatically.)*

## Routes

| Route | Description |
| --- | --- |
| `#/` | Home — Hero, Trusted By logo slider, Why EKSON, High-Risk Jobs, Solving Long & Complex Training, Core Capabilities, Newsletter |
| `#/services` | Core Services & Interactive Motion Simulators configurator (Studio renders + Real Hardware Reference toggle) |
| `#/solutions` | Customized Solutions directory |
| `#/solutions/:brand` | One-page brand definitions for `careerx`, `xabilitys`, `spaces`, `guidesift`, `workskillplus`, `kubix` |
| `#/events` | Events & Live Activations with multi-photo gallery modal |
| `#/blog` | Official delegation visits & Industry Guides with filters and reader modal |
| `#/contact` | Contact details, inquiry form, and newsletter signup |

## Connect Live Email Delivery for Forms (Optional)

Because GitHub Pages has no backend server, the **Newsletter** and **Contact** forms work safely out of the box using browser validation + `localStorage` / pre-filled `mailto:info@ekson.co` drafts.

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
