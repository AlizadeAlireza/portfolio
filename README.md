# Codekilid Portfolio

React and TypeScript starter powered by Vite, with Tailwind CSS configured through `@tailwindcss/vite`.

## Development

```sh
npm install
npm run dev
```

The React Router layout renders a shared header, footer, and main content. Public routes are `/`, `/about`, `/projects`, and detail pages registered in `src/features/projects/data/projects.ts`. Use `Link` or `NavLink` for internal navigation. Each project detail entry is linked from the projects page.

## Checks and production

```sh
npm run lint
npm run test:contact
npm run build
npm run preview
```

The build produces a static site in `dist/`. React pre-renders each public URL with its Persian content and metadata, then hydrates it in the browser. The transient `dist-ssr/` directory is only used during the build.

Set `SITE_ORIGIN` to the canonical production HTTPS origin, without a trailing slash. On Vercel the build can use `VERCEL_PROJECT_PRODUCTION_URL` when `SITE_ORIGIN` is absent. A local build without an origin omits the canonical, absolute social image, and sitemap. Vercel preview builds use a `noindex` directive.

Vercel serves pre-rendered pages at their extensionless routes and handles unmatched URLs with a 404. On another static host, map extensionless routes to their matching HTML, serve `404.html` with HTTP 404, and redirect trailing slashes and public `.html` aliases to their canonical URLs. See [SEO_REPORT.md](SEO_REPORT.md) for indexing setup and the deployment checklist.

## Landing page

The home page uses Persian text, local Yekan Bakh fonts, a responsive RTL header, and a mobile navigation menu. `src/components/Logo.tsx` displays the supplied `src/assets/logo.svg` with its original proportions. The same asset is used as the browser favicon.

Use Tailwind utilities in components for layout, appearance, responsive behavior, and interaction states. `src/index.css` configures Tailwind source detection, the theme, and the local WOFF2 fonts.

The project and contact buttons link to the three-step contact form. `/api/contact` sends each request and the visitor's contact details to the configured Bale chat. The visitor stays on the website.

## Contact messages through Bale on Vercel

Import this repository into Vercel using the Vite preset. `vercel.json` maps page URLs to their static documents and keeps the existing API function. The `api/contact.js` function requires a Node.js runtime; static-only hosting and `vite preview` cannot deliver requests.

In **Vercel → Project Settings → Environment Variables**, set the variables listed in `.env.example` for the environments where the form should work, then redeploy:

- `BALE_BOT_TOKEN`: your bot's secret token
- `BALE_CHAT_ID`: one recipient chat ID or a comma-separated list such as `123456789,987654321`; every recipient receives each submission
- `SITE_ORIGIN`: canonical production HTTPS origin. It also provides an explicit allowed browser origin for the contact endpoint.

Create a bot through [Bale BotFather](https://ble.ir/botfather). Start a conversation with the bot, or add it to your team group with permission to send messages, then send a message there. Obtain that conversation's `message.chat.id` using `getUpdates` in the [official Bale API documentation](https://docs.bale.ai/). An existing webhook must be disabled before using `getUpdates`. Keep the destination private because submissions contain contact information.

Set the token directly in Vercel or an ignored `.env.local` file; never use a `VITE_` prefix. Use a token and chat ID created in Bale; Telegram credentials cannot be reused. Remove obsolete Telegram variables. This integration sends website requests to your team in Bale. It does not route team replies back to the visitor; use the visitor's supplied email for follow-up. Bidirectional chat requires a separate conversation and identity flow.

For local development, set the server variables in an ignored `.env.local` file and run `npm run dev`. The Vite development middleware runs the same contact handler as Vercel. Restart the dev server after changing environment variables. `npx vercel dev` is also supported. Run `npm run test:contact` for isolated API validation and delivery-result tests, without sending real messages.

If local submissions return 502 and the terminal reports `BALE_TIMEOUT` or `BALE_CONNECTION_FAILED`, the Node.js server cannot reach Bale. When using a local HTTP(S) proxy, set `BALE_PROXY_URL=http://127.0.0.1:YOUR_PROXY_PORT` in `.env.local` and restart Vite. Use the actual HTTP proxy port from your VPN/proxy client; a browser-only proxy does not route Node.js requests. Leave this variable unset on Vercel when direct access works. Other safe server error codes distinguish invalid tokens, forbidden chats, rejected requests, and Bale rate limits. Tokens and upstream error text are never logged.

The endpoint validates field sizes, rejects foreign browser origins, includes a honeypot, and applies a best-effort per-instance IP limit (five attempts per ten minutes). Configure Vercel Firewall rate limiting for shared protection across instances. Provider errors return a generic failure and preserve the visitor's entries; success appears only after Bale confirms delivery to every configured recipient. If only some deliveries succeed, the form reports failure; retrying may send a duplicate to recipients who already received it. Verify a real submission from Vercel after configuring the bot, including connectivity to Bale from the deployed function's region.

The active hero is `src/assets/team-hero-v2.webp`. Portraits and project screenshots also use optimized WebP assets sized for their display. Unused source images and earlier hero variants have been removed.
