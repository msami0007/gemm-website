# GEMM website (Next.js)

The redesigned gemm.me site as a Next.js app (App Router, JavaScript). It is exported as plain static HTML, so it can be hosted anywhere. It is a design only: forms, login and payments are front-end demos and send nothing.

## Run it

```powershell
npm install
npm run dev        # http://localhost:3000
```

## Build and host

```powershell
npm run build      # writes the finished site to ./out
```

- **Vercel / Netlify / Cloudflare Pages:** import the folder. Build command `npm run build`, output directory `out`.
- **Any static host (cPanel, S3, nginx, GitHub Pages):** upload the contents of `out/`. Pages live at `/about/`, `/forum/` and so on (`trailingSlash: true`), so no rewrite rules are needed. A custom domain at the site root works as is. For a sub-folder, set `basePath` in `next.config.mjs`.

## Layout

| Path | What it is |
|---|---|
| `app/layout.jsx` | Page shell: announcement strip, header, footer, scripts, font |
| `app/<route>/page.jsx` | One file per page (43 pages), each with its own title and description |
| `components/Header.jsx` | Navbar. Client component that highlights the current page |
| `components/Footer.jsx`, `Announce.jsx` | Footer and announcement strip |
| `components/SiteEffects.jsx` | Starts the page animations and interactions on every page, and cleans up on navigation |
| `lib/site.js` | All animation and interaction code (hero, menus, sliders, form checks, scroll reveals) |
| `app/globals.css` | All styles (unchanged from the static site) |
| `public/img/` | Images |

## Notes

- Navigation uses `next/link` (client-side, no full reload). `lib/site.js` is started by `SiteEffects` on each page and undoes everything it set up when the page changes (listeners, timers, scroll triggers, smooth scroll). GSAP and Lenis are npm packages, not CDN scripts.
- Link prefetching is off (`prefetch={false}`), because the static export's prefetch files return 404 on plain static hosts. Navigation fetches the next page when clicked.
- Images use `next/image` with the original sizes (`images.unoptimized` is on because the site is a static export, so files are served as they are).
- Forms, login and payments are front-end demos and send nothing.
- Page text is copied from the live gemm.me where it existed. Placeholder copy (application, private equity and KYC pages) should be replaced before launch.
