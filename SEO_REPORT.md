# CodeKilid SEO, performance and accessibility report

Audit date — December 20, 2026

## 1. Initial SEO audit

The portfolio is a multi-route React 19.3.1 application built with Vite 8.4.1, TypeScript and Tailwind CSS 4.3.5. npm is the package manager. The public routes are `/`, `/about` and `/projects`. The detail route `/projects/:slug` had no published slugs in the project data. Home sections use fragment links. Service drawers are query-string states of existing routes.

The baseline Vite build emitted one HTML shell containing an empty React root, one shared title and one shared description. Vercel rewrote unmatched page URLs to the home shell. React supplied the content and the not-found view after JavaScript ran. The repository provided a sample origin in documentation and an HTML verification token. Neither identified the canonical production origin.

## 2. Existing practices worth keeping

- The document already declared UTF-8, a responsive viewport, Persian language and RTL direction. It also had a branded SVG favicon and initialized the chosen color scheme before first paint.
- Pages used meaningful Persian content, major headings, landmarks and crawlable React Router links. Several features already used native controls, including disclosure elements, project tabs, a dialog and labeled contact fields.
- Images were largely local WebP files. Several had alt text, dimensions and lazy loading. Yekan Bakh was served locally with `font-display: swap`.
- The production build already minified CSS and JavaScript. The existing Vercel contact function had isolated tests and returned `no-store` for its responses.

## 3. Issues found and severity

| Severity | Finding | Effect |
| --- | --- | --- |
| High | Empty initial HTML and one global title and description | Crawlers and share previews depended on client rendering and received limited route context. |
| High | Catch-all Vercel rewrite returned the home document for unknown URLs | Invalid URLs could appear as soft 404s. |
| High | Missing canonical URLs, sitemap and robots file | Search engines had few signals for discovery and duplicate consolidation. |
| Medium | Missing social metadata and JSON-LD. The verification file was outside Vite's public directory. | Share previews lacked route information, and the token was absent from the baseline output. |
| Medium | The initial bundle included all pages and service drawers. Five active font faces used WOFF and several screenshots had one large source. | First visits downloaded and evaluated code for other routes. Some devices fetched more image data than necessary. |
| Medium | Light-theme contrast, keyboard focus, motion controls, course-link accessible names and form feedback needed work. The mobile services link had a missing fragment target. | Some interactions were harder to perceive or navigate. |

## 4. Implemented improvements

- Build-time rendering uses Vite's SSR build and React's static renderer. The production output contains real headings, text, navigation and route-specific metadata on every public URL. React hydrates the public pages and handles client navigation. The shared error document is rendered from a known path at build time and uses a client mount when opened on a missing URL. [Vite pre-rendering guide](https://vite.dev/guide/ssr.html#pre-rendering-ssg)
- The typed metadata system supplies Persian titles and descriptions, robots directives, canonical URLs, Open Graph and X/Twitter Card metadata. The JSON-LD graph describes the organization, site and current page using `WebPage`, `AboutPage` or `CollectionPage` as appropriate. Social images reuse existing assets.
- The build emits `robots.txt` and, with a production origin, `sitemap.xml`. Canonicals and sitemap entries use extensionless URLs. Vercel maps public requests to the matching HTML, redirects trailing slashes and HTML aliases, and can serve the generated `404.html` for unknown paths. Hashed assets receive a one-year immutable cache policy. Vercel negotiates compression for supported content types. [Vercel configuration](https://vercel.com/docs/project-configuration/vercel-json) · [Custom 404 pages](https://vercel.com/docs/routing/custom-404-pages) · [CDN compression](https://vercel.com/docs/how-vercel-cdn-works/compression)
- The site now loads route and service-drawer code on demand. Tailwind 4 scans the source directory and HTML template explicitly, so build output and documentation cannot add generated utilities. The audit found the existing custom animation and service-process CSS in use. The service-process stylesheet now loads with the drawer. The existing breakpoints and theme tokens were retained. Added a foreground color token for contrast and narrow-width rules to stabilize the hero text and project tabs while fonts load.
- Converted the five used Persian font faces losslessly to WOFF2. FontTools checks compared the character maps, spacing metrics and OpenType layout tables. The faces retain `font-display: swap`. Initial HTML preloads a heading face on each current public page and the homepage body face, which supplies the measured mobile LCP text.
- Added responsive WebP sources for the team image and project screenshots, intrinsic dimensions, and lazy loading for lower-page gallery images. The team hero was the measured About page LCP image and receives high priority. The homepage's measured LCP was text. The original full-size project shots are still reachable from the gallery.
- Improved visible focus, contrast, keyboard navigation, dialog focus return and mobile menu dismissal. Added a pause control for decorative motion and respected the operating system's reduced-motion preference. The form now focuses the active step and submission confirmation, with persistent length guidance for the description. Footer course links reach the relevant section or card. The 404 is now in Persian.

## 5. Changed files

| Area | Files |
| --- | --- |
| Build, hosting and documentation | `package.json`, `vite.config.ts`, `index.html`, `vercel.json`, `tsconfig.app.json`, `tsconfig.node.json`, `.env.example`, `README.md`, `SEO_REPORT.md` |
| Pre-rendering, metadata and routes | New `scripts/prerender.mjs`, `src/prerender.tsx`, `src/app/routes/routeDefinitions.ts`, `src/app/seo/metadata.ts`, `src/app/seo/structuredData.ts`, `src/app/seo/usePageHead.ts` and `src/app/layout/MotionPreference.ts`. Updated `src/main.tsx`, `src/app/routes/AppRoutes.tsx`, `src/app/layout/MainLayout.tsx` and `src/pages/NotFoundPage.tsx`. |
| Shared UI and styles | New `src/components/MotionToggle.tsx`. Updated `Header.tsx`, `Footer.tsx`, `MobileNavigation.tsx`, `ServicesDropdown.tsx` and `ThemeToggle.tsx` in the same directory, plus `src/index.css`. |
| Home and About | `HomePage.tsx`, `HomeHero.tsx`, `IndustryExpertise.tsx`, `ContactSection.tsx`, `TrainingCourses.tsx`, `useTypingCycle.ts`, `AboutPage.tsx`, `TeamSection.tsx` and `team.ts` under `src/features/`. |
| Projects and services | `ProjectsPage.tsx`, `ProjectDetailsPage.tsx`, `ProjectSpotlight.tsx`, `WebDevelopmentModal.tsx`, `WebBuildProcess.tsx`, `WebDevelopmentQuestions.tsx` and `web-build-process.css` under `src/features/`. |
| Assets | New `public/apple-touch-icon.png`. Moved `google7a7b14499aae97b4.html` to `public/` with its original contents. Added `team-hero-v2-800.webp` and the six `-640.webp` variants of the dashboard, property listings, both ERC-3525 screenshots and both Kayar screenshots in `src/assets/`. The five active WOFF2 files replace their WOFF originals. Removed the unused Yekan Bakh Light, Thin and ExtraBold WOFFs and Poppins ExtraBold TTF. |

## 6. Dependencies

No application or build dependencies were added or removed. The existing Vite, React and React Router versions support this build. Lighthouse, axe-core and FontTools were temporary audit tools installed outside the project. The npm lockfile is unchanged.

## 7. Measurements and validation

The baseline was commit `48545e6`, built with the locked dependencies. Lighthouse 13.9.1 used Chrome and Vite preview over loopback. The configured build used the reserved fixture origin `https://portfolio.example` for canonical and sitemap checks. These are individual lab runs.

| Page and run | Performance | Accessibility | Best practices | SEO | LCP | CLS | TBT | Transferred |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| Home mobile, baseline | 67 | 97 | 100 | 92 | 2.52 s | 0.164 | 801 ms | 347.0 kB |
| Home mobile, updated | 98 | 100 | 100 | 100 | 1.37 s | <0.001 | 138 ms | 315.9 kB |
| Home mobile, repeat | 100 | 100 | 100 | 100 | 0.91 s | 0.003 | 2 ms | 315.9 kB |
| Home desktop, baseline | 94 | 97 | 100 | 92 | 0.67 s | 0.085 | 150 ms | 347.0 kB |
| Home desktop, updated | 100 | 100 | 100 | 100 | 0.25 s | 0.003 | 0 ms | 315.9 kB |
| About mobile, updated | 100 | 100 | 100 | 100 | 1.43 s | 0.023 | 0 ms | 352.9 kB |
| Projects mobile, updated | 98 | 100 | 100 | 100 | 0.91 s | 0.088 | 0 ms | 338.8 kB |

All updated runs shown met the Lighthouse, LCP and CLS targets. The two mobile homepage runs illustrate lab variability. Baseline Lighthouse runs cover the homepage.

Sizes below are decimal kB measured from the build files. Gzip values were computed with the same Node zlib settings for both builds. Initial route JavaScript includes the common entry and that route's required chunks.

| Asset | Baseline raw / gzip | Updated raw / gzip |
| --- | ---: | ---: |
| Initial JavaScript, home | 391.8 / 117.0 | 327.4 / 102.3 |
| Initial JavaScript, About | 391.8 / 117.0 | 303.3 / 96.8 |
| Initial JavaScript, Projects | 391.8 / 117.0 | 308.6 / 96.7 |
| All JavaScript chunks | 391.8 / 117.0 | 399.7 / 124.3 |
| Initial CSS | 89.8 / 16.9 | 88.3 / 16.6 |
| All CSS | 89.8 / 16.9 | 90.6 / 17.5 |
| Five shipped font faces | 189.4 raw | 152.1 raw |

The HTML grows because it carries visible content, from 1.6 kB for the baseline shell to 63.2 kB for Home, 49.6 kB for About and 49.1 kB for Projects, before compression. The responsive image variants increase the set of available files while reducing selected downloads. For example, the 640-pixel dashboard source is 17.0 kB, and the 1280-pixel source is 47.3 kB.

**Completed locally**

- TypeScript build checks, Oxlint and the existing contact test suite passed. The production build also passed with an explicit origin, a simulated Vercel production origin, a simulated Vercel preview and no configured origin.
- Checked source HTML for Persian RTL, primary headings, unique route metadata, canonicals, social image URLs, JSON-LD, duplicate IDs, internal links and fragments, image alt attributes and dimensions, and build asset paths. Parsed the sitemap XML and compared its entries with the public routes. Fetched the sitemap, robots and verification files over HTTP.
- With JavaScript disabled, Chrome showed each public page with HTTP 200 and received HTTP 404 with the Persian error document for unknown top-level and project URLs. A temporary project fixture generated a nested HTML page, an internal link and a sitemap entry.
- Chrome checks covered hydration and console errors, route navigation and focus, project-tab arrows, dialog opening and Escape, mobile-menu Escape, contact-step focus and reduced motion. A simulated contact failure and retry preserved the entered data, and success moved focus to the confirmation. The Projects view also worked after a direct refresh. Reviewed desktop and mobile layouts at 1440, 390 and 320 CSS pixels. Automated axe checks returned zero violations on the tested page and drawer states.

## 8. Remaining SEO and accessibility work

- **Production verification pending.** Live response codes, redirects, header delivery, actual social preview crops, Search Console verification and indexing were outside this local audit.
- **Field metrics pending.** INP and the 75th-percentile Core Web Vitals require production traffic. Lighthouse total blocking time is a lab metric and is reported separately.
- **Manual accessibility verification pending.** Test Persian pronunciation, contact announcements and focus order with a screen reader and review the site at 200% zoom. The viewport and automated tests cover the states listed above.
- **Content decisions.** The current services and courses remain within the existing pages or drawers. Give them separate, indexable URLs only if the site will publish substantial standalone content. Verify existing marketing counters and performance claims before reusing them in search copy or structured data.

## 9. Manual configuration

The canonical origin defaults to `https://www.codekilid.com`, following the domain supplied for this site. Set `SITE_ORIGIN` to override it when using a different production domain. Production builds generate the sitemap and absolute canonical/social URLs without additional environment variables; a Vercel deployment hostname never replaces the brand domain automatically. Vercel previews and development builds use `noindex` while retaining the production canonical.

For another static host, publish only `dist/`. Map extensionless URLs to the matching HTML files, use a real HTTP 404 response with `404.html`, and configure redirects for trailing slashes and public HTML aliases. The existing contact form uses the Vercel function and its Bale environment variables when deployed there. [Contact configuration](README.md#contact-messages-through-bale-on-vercel)

## 10. Google Search Console setup

1. Open Google Search Console and add a Domain property for the production domain. Publish the DNS verification record Google gives you, then select **Verify**. [Google ownership verification](https://support.google.com/webmasters/answer/9008080)
2. For a URL-prefix property, use the exact canonical HTTPS origin. If this account's verification wizard lists `google7a7b14499aae97b4.html`, confirm that file opens directly at the origin root, then verify. Use the account's own verification file if the wizard lists a different filename. Keep the active token in `public/`. [Google HTML file verification](https://support.google.com/webmasters/answer/9008080)
3. Use **URL Inspection** on Home, About and Projects after publishing. Check that Google sees the expected content and canonical URL. [URL Inspection documentation](https://support.google.com/webmasters/answer/9012289)

## 11. Sitemap submission

Open `/sitemap.xml` on the canonical origin and confirm it returns HTTP 200. In the verified Search Console property, open **Sitemaps**, enter `sitemap.xml` and select **Submit**. Check the report for the fetch status and any parsing or indexing warnings. The sitemap address is also advertised in production `robots.txt`. [Google Sitemaps report](https://support.google.com/webmasters/answer/7451001)

## 12. Production checklist

- [ ] Confirm the canonical HTTPS origin and redirect secondary domains to it.
- [ ] Build with the production configuration and check the initial metadata for Home, About and Projects.
- [ ] Check direct navigation and refresh on each public route. Confirm slash and HTML aliases redirect and invalid top-level and nested paths return HTTP 404.
- [ ] Confirm `robots.txt`, `sitemap.xml`, the verification file, social images and icons are reachable.
- [ ] Check immutable caching on hashed assets and compression on compatible responses. Confirm Search Console can reach the production URLs.
- [ ] Verify a contact submission in the configured production environment, then submit the sitemap and monitor indexing and field performance.

No deployment or external configuration changes were made as part of this audit.

## 13. Maintaining SEO when adding pages

- For a new standalone page, register its lazy component and metadata in `src/app/routes/routeDefinitions.ts`. Supply a distinct Persian title and description, a descriptive H1, useful content, and relevant crawlable internal links. Add the matching Vercel route and extension redirect for a new top-level route.
- For a project detail, add a lowercase, hyphen-separated slug and publishable content to `src/features/projects/data/projects.ts`. The projects index, pre-render list, route metadata and sitemap derive from those entries.
- Use informative alt text or an empty alt attribute according to the image's purpose. Size images and use responsive sources for large artwork. Add structured data only when it reflects visible content. Keep same-page fragment entries out of the sitemap.
- Rebuild, inspect the new HTML with JavaScript disabled, check its canonical, sitemap entry and links, and verify its hosted status after publication.

## 14. Brand metadata follow-up — December 21, 2026

Updated the `seo` branch's existing metadata system with the CodeKilid English name, Persian brand aliases in `WebSite` and `Organization` schema, `fa-IR` structured-data language, descriptive page titles, and large image preview permission. A branded 1200 × 630 PNG replaces the generic social images; its editable HTML artwork is in `scripts/social-preview.html`. The structured-data logo continues to use the existing public SVG favicon.

The default production origin is now `https://www.codekilid.com`. `SITE_ORIGIN` remains available for an explicit override. Public page prerendering, client navigation metadata updates, preview `noindex`, and the custom 404 behavior are retained. The original Lighthouse measurements above describe the previous audit and have not been rerun for this follow-up.

Run `npm run test:seo` to build and validate the generated HTML, route-specific metadata, schema brand aliases, production/preview indexing directives, referenced assets, sitemap, and social image dimensions. Live domain redirects and Search Console submission still require deployment verification.
