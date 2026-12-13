# AsterCrest — Studio Website

Production website for **AsterCrest**, an independent technology studio building AI solutions, enterprise software, automation systems and data platforms.

> Engineering the next. Building what matters.

- Primary domain: `astercrest.in` (`astercrest.net` and `astercrest.org` redirect to it once attached in Vercel)
- Contact: `astercrest@gmail.com`

## Tech stack

| Area | Choice |
| --- | --- |
| Framework | Next.js 16 (App Router, Server Components, Cache Components, Turbopack) |
| Language | TypeScript |
| Styling | Tailwind CSS v4, design tokens in `src/app/globals.css` |
| UI primitives | shadcn/ui (new-york, Radix) in `src/components/ui` |
| Motion | Motion (Framer Motion) + CSS keyframes, reduced-motion aware |
| Icons | Lucide |
| Forms | React Hook Form + Zod (shared schema on client and server) |
| Email | Resend, called only from a server route |
| Hosting | Vercel (free tier compatible) |

## Project structure

```
src/
  app/                      Routes (App Router)
    page.tsx                Home
    services/               Services
    work/                   Portfolio + /work/[slug] case studies (statically generated)
    about/  contact/  privacy/
    api/contact/route.ts    Contact form endpoint (Resend)
    opengraph-image.tsx     Social images (also per case study)
    sitemap.ts robots.ts manifest.ts icon.svg apple-icon.png
  components/
    brand/ layout/ home/ services/ work/ contact/ shared/ motion/ ui/
  content/                  All copy and data: site.ts, services.ts, projects.ts
  lib/                      SEO helpers, contact schema, server utilities, OG template
assets/                     Fonts used to render Open Graph images (SIL OFL)
```

Content is data-driven. To edit services or case studies, change `src/content/services.ts` or `src/content/projects.ts`; pages, filters, sitemap, structured data and OG images update automatically. To add a project mockup, add a component to `src/components/work/mockups.tsx` and register its slug in the `map` at the bottom of that file.

## Local development

Requirements: Node.js 20.9+ (22 LTS recommended) and npm.

```bash
npm install
cp .env.example .env.local   # then fill in the values
npm run dev                  # http://localhost:3000
```

Other scripts:

```bash
npm run build    # production build (type-checks and prerenders every page)
npm run start    # serve the production build
npm run lint     # ESLint
```

## Environment variables

| Variable | Required | Description |
| --- | --- | --- |
| `NEXT_PUBLIC_SITE_URL` | Optional | Canonical origin, no trailing slash, used for canonical URLs, sitemap, robots and Open Graph. If unset, the site uses Vercel's production domain (`VERCEL_PROJECT_PRODUCTION_URL`): the `*.vercel.app` address until a custom domain is attached, then the custom domain. Only set it to `https://astercrest.in` once that domain actually serves the site. |
| `RESEND_API_KEY` | Yes, for the form | Server-only Resend API key. Never prefix it with `NEXT_PUBLIC_`. Without it the form returns a friendly “email us directly” message. |
| `CONTACT_TO_EMAIL` | No | Recipient for enquiries. Defaults to `astercrest@gmail.com`. |
| `CONTACT_FROM_EMAIL` | Yes, in production | Sender address on a domain verified in Resend, e.g. `AsterCrest Website <hello@astercrest.in>`. Defaults to Resend’s test sender `onboarding@resend.dev`. |

All secrets are read on the server only (`src/app/api/contact/route.ts`, `src/lib/server/*`, which import `server-only`). `.env*` files are git-ignored except `.env.example`.

## Contact form setup (Resend)

1. Create a free account at [resend.com](https://resend.com).
2. **Domains → Add domain** → `astercrest.in`. Add the DNS records Resend shows (SPF/DKIM `TXT`/`MX`, and optionally DMARC) at your DNS provider and wait for verification.
3. **API Keys → Create API key** with “Sending access”. Copy it.
4. Set `RESEND_API_KEY`, `CONTACT_FROM_EMAIL` (an address on the verified domain) and optionally `CONTACT_TO_EMAIL` in `.env.local` and in Vercel (see below).
5. Submit the form on `/contact`. The email arrives with **Reply-To** set to the enquirer, so you can reply directly.

Before the domain is verified you can test with `CONTACT_FROM_EMAIL="AsterCrest Website <onboarding@resend.dev>"`; Resend then only delivers to the email address that owns the Resend account, so sign up with `astercrest@gmail.com` if you test this way.

### How the endpoint is protected

- Shared Zod schema validated again on the server (`src/lib/contact-schema.ts`).
- Honeypot field and a minimum fill time; bot submissions get a silent success response.
- Same-origin check on `Origin`, 20 KB body limit.
- Per-IP rate limit (5 enquiries / 10 minutes). It is in-memory and per serverless instance, so treat it as best effort; for stricter limits plug in Upstash Redis or Vercel KV in `src/lib/server/rate-limit.ts`.
- All user input is HTML-escaped in the email template.

## Deploying to Vercel (free tier)

1. Push this project to a GitHub repository.
2. In Vercel, **Add New → Project → Import** the repository. The framework is detected as Next.js; keep the default build settings.
3. In **Settings → Environment Variables** add the variables above for **Production** (and **Preview** if you want the form to work on preview deployments).
4. Deploy. Every push to the default branch deploys to production; pull requests get preview URLs.

Preview deployments automatically serve a `Disallow: /` robots.txt (based on `VERCEL_ENV`) so they are not indexed.

## Domain configuration

1. In the Vercel project, open **Settings → Domains** and add `astercrest.in`. Set it as the primary/production domain.
2. Add `www.astercrest.in`, `astercrest.net`, `www.astercrest.net`, `astercrest.org` and `www.astercrest.org`. For each, choose **Redirect to `astercrest.in`** (308). `next.config.ts` also contains host-based permanent redirects as a fallback.
3. At your registrar, create the DNS records Vercel shows for each domain (typically an `A` record for the apex pointing to Vercel’s IP and a `CNAME` for `www` pointing to Vercel’s DNS target). Alternatively switch the domains’ nameservers to Vercel.
4. Wait for DNS to propagate; Vercel issues TLS certificates automatically.
5. Make sure `astercrest.in` is the project's production domain (or set `NEXT_PUBLIC_SITE_URL=https://astercrest.in`) and redeploy, so canonical URLs point at it.
6. After launch, submit `https://astercrest.in/sitemap.xml` in Google Search Console and Bing Webmaster Tools.

## SEO, accessibility and performance

- Per-page titles, descriptions, canonical URLs, Open Graph and Twitter cards (`src/lib/seo.ts`).
- Generated social images for the site and for every case study.
- `sitemap.xml`, `robots.txt`, web manifest, SVG favicon and Apple touch icon.
- JSON-LD: Organization, WebSite, Service catalogue, CreativeWork case studies, BreadcrumbList, ContactPage.
- Semantic landmarks, skip link, visible focus states, labelled form controls with linked error messages, keyboard-operable navigation, filters and selects.
- `prefers-reduced-motion` respected in CSS and Motion; the hero canvas renders a single static frame and pauses when off-screen or when the tab is hidden.
- All routes are statically prerendered except the contact API and social images.
- Security headers (HSTS, `X-Frame-Options`, `X-Content-Type-Options`, `Referrer-Policy`, `Permissions-Policy`).

Lighthouse (mobile, local production build) scored 96–100 for performance, 96–100 for accessibility and 100 for best practices and SEO on every page tested.

## Content guidelines

The portfolio presents **AsterCrest studio builds**. Do not add client names, logos, testimonials, awards, certifications or measured business results unless they are real and you have permission to publish them. The animated counters on the About page only display figures derived from the site’s own content.

The Privacy Policy is a practical starting point written for this site’s actual data flows (contact form, Resend, Vercel). Have it reviewed for your jurisdiction before launch.

## Licences

Space Grotesk and Inter are licensed under the SIL Open Font License 1.1.
