# Marianus Given Talenta — Developer Portfolio

Personal portfolio website of a Full-Stack Web Developer, built for recruiters first and clients second.
One fast home page, a dedicated page for every featured project, and an SEO setup that makes the
site easy for search engines and link previews to understand.

**Live site:** [portofolio-marianus-given.vercel.app](https://portofolio-marianus-given.vercel.app)

![Home page](docs/screenshot-home.jpg)

<details>
<summary>More screenshots</summary>

![Selected projects](docs/screenshot-projects.jpg)

![Project detail page](docs/screenshot-project-page.jpg)

<img src="docs/screenshot-mobile.jpg" alt="Mobile view" width="280" />
s
</details>

## Tech stack

| Area | Choice |
|---|---|
| Framework | Next.js 16 (App Router) |
| UI | React 19, TypeScript |
| Styling | Tailwind CSS v4 (design tokens in CSS) |
| Fonts | Space Grotesk (headings), Inter (body), self-hosted |
| Hosting | Vercel |

## Getting started

Requires Node.js 20.9 or newer.

```bash
git clone https://github.com/MGT06/portofolio.git
cd portofolio
npm install
npm run dev
```

Open <http://localhost:3000>. Other scripts:

```bash
npm run build   # production build
npm run start   # serve the production build locally
```



## Customizing the content

Almost everything is edited in **`src/data.ts`**:

| To change | Edit |
|---|---|
| Name, role, tagline, links, availability | `profile` |
| About text and the three stat cards | `about` |
| Projects (cards and detail pages) | `projects` |
| Skill groups | `skills` |
| Work experience | `experience` |
| Schools and certifications | `education`, `certifications` |

Other places:

- **Photo and CV:** replace `public/profile.jpg` and `public/CV.pdf` (keep the file names, or update
  `photo` and `cvUrl` in `data.ts`).
- **Page title and description:** `src/lib/site.ts`.
- **Colors:** the `@theme` block in `src/app/globals.css`.
- **Contact form:** opens the visitor's email client with the message pre-filled (`mailto:`), so it
  needs no backend.

Project URLs are generated from the project title, e.g. "EventHub" becomes `/projects/eventhub`.
Renaming a project changes its URL.

### Design tokens

| Token | Value | Used for |
|---|---|---|
| `primary` | `#F6FAF7` | Page background |
| `secondary` | `#E7EAA8` | Hero gradient, section backgrounds, badges (fills only, never text) |
| `accent` | `#3D6B3F` | Links and small accent text |
| `ink` | `#1F3A2E` | Main text, primary buttons, footer |
| `muted` | `#4A5D52` | Secondary text |
| `line` | `#DDE6DF` | Borders |

## SEO implementation

| What | Where |
|---|---|
| Title, description, Open Graph, Twitter card | `src/lib/site.ts`, `src/app/layout.tsx`, each page's `metadata` |
| Canonical URLs | `alternates.canonical` on each page |
| Structured data (`Person`) | `src/app/page.tsx` |
| Social preview images | `src/app/opengraph-image.tsx`, `src/app/og/[slug]/route.tsx` |
| Sitemap and robots | `src/app/sitemap.ts`, `src/app/robots.ts` |
| Search Console verification | `public/google….html` |

The site address is defined once in `src/lib/site.ts` (it can also be set with the
`NEXT_PUBLIC_SITE_URL` environment variable). If the address ever changes, update it there and keep the
old address as a permanent redirect so existing backlinks keep working.

## Deployment

The site is deployed on [Vercel](https://vercel.com). Every push to `main` goes to production, and every
other branch or pull request gets its own preview URL.

`vercel.json` pins the framework to Next.js for this code. If a build ever fails with
"No Output Directory named dist", clear the Output Directory override in the Vercel project's
**Settings → Build & Development**.

After deploying, submit `https://<your-site>/sitemap.xml` in Google Search Console.

## Contact

- GitHub: [@MGT06](https://github.com/MGT06)
- LinkedIn: [Marianus Given Talenta](https://www.linkedin.com/in/marianus-given-talenta/)