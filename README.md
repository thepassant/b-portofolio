# Bassant Ahmed · The Engineer's Quest

My personal portfolio, designed as a game-style **quest map**. Visitors follow a glowing trail through a night-time mountain scene, and each stop on the path is a numbered level with its own page:

| Level | Page          | Route         |
| ----- | ------------- | ------------- |
| 1     | About me      | `/about`      |
| 2     | Skills        | `/skills`     |
| 3     | My work       | `/projects`   |
| 4     | Experience    | `/experience` |
| 5     | Community     | `/community`  |
| 6     | Let's connect | `/contact`    |

Built with **React 19 + TypeScript**, bundled with **webpack 5**, installable as a **PWA**, and deployed on **Cloudflare Workers** (static assets plus a small Worker for the contact form).

## Table of contents

- [Tech stack](#tech-stack)
- [Getting started](#getting-started)
- [Available scripts](#available-scripts)
- [Project structure](#project-structure)
- [Updating the content](#updating-the-content)
- [Progressive web app](#progressive-web-app)
- [Deploying to Cloudflare](#deploying-to-cloudflare)
- [Contact form](#contact-form)
- [Still to do](#still-to-do)
- [Credits](#credits)
- [License](#license)

## Tech stack

- React 19, TypeScript, React Router 7
- webpack 5, Babel, SCSS, PostCSS
- Workbox (service worker) and `webpack-pwa-manifest`
- Jest and React Testing Library
- ESLint and Prettier
- Cloudflare Workers with static assets, deployed with Wrangler
- Resend for delivering contact form messages by email

The project is set up from [webpack-react-typescript-boilerplate](https://github.com/DonAdam2/webpack-react-typescript-boilerplate), so the boilerplate's tooling (aliases, environments, code generator, Docker setup) still applies.

## Getting started

Prerequisites: Node.js 24 (see `.nvmrc`; at least 22.12, because Babel 8 is ESM-only) and pnpm 10.

```bash
git clone git@github.com:thepassant/b-portofolio.git
cd b-portofolio
pnpm install
pnpm start
```

The site opens at [http://localhost:3000](http://localhost:3000). The webpack dev server doesn't run the Worker, so the contact form shows its error message there; use `pnpm preview` to try the form locally (see [Contact form](#contact-form)).

## Available scripts

| Script                | What it does                                                                           |
| --------------------- | -------------------------------------------------------------------------------------- |
| `pnpm start`          | Starts the dev server with hot reloading on port 3000                                  |
| `pnpm build`          | Builds the production site into `dist/` (fails on lint or type errors)                 |
| `pnpm preview`        | Builds, then runs the site and the Worker locally in Cloudflare's runtime on port 8787 |
| `pnpm run deploy`     | Builds and deploys to Cloudflare with Wrangler                                         |
| `pnpm build:serve`    | Serves `dist/` as a plain static site on port 8080                                     |
| `pnpm test`           | Runs the Jest test suite                                                               |
| `pnpm test:coverage`  | Runs the tests with a coverage report                                                  |
| `pnpm analyze-bundle` | Opens the webpack bundle analyzer                                                      |
| `pnpm generate`       | Generates components, pages, hooks and more with plop                                  |

## Project structure

```
├── buildTools/              webpack configuration (common, dev, prod) and site meta info
├── cloudflare/_headers      response headers for the static files, copied into dist/ on build
├── environments/            .env (production) and .env.development
├── public/
│   ├── assets/images/       favicon, social preview image and PWA icons
│   └── index.html           HTML template (meta tags and fonts)
├── worker/
│   └── index.ts             Cloudflare Worker: handles POST /api/contact
├── wrangler.jsonc           Cloudflare configuration (Worker, static assets, variables)
├── .dev.vars.example        template for the Worker's local secrets
└── src/
    ├── App.tsx              routes (the home page loads first, level pages are lazy-loaded)
    ├── constants/
    │   └── PortfolioData.ts all of the portfolio content
    ├── components/
    │   ├── levelPageLayout/ shared layout for every level page (progress, previous/next)
    │   └── shared/          Icon, NightSky, LevelBadge, HomeLevelBar, SocialLinks, Footer, ScrollToTop
    ├── hooks/               useDocumentTitle
    ├── pages/               HomePage (quest map) + one folder per level + NotFoundPage
    ├── routing/             URLs and the boilerplate route guards
    ├── scss/
    │   └── pages/_quest.scss the quest map theme
    └── serviceWorker/       Workbox service worker and its registration
```

## Updating the content

All the text on the site lives in **`src/constants/PortfolioData.ts`**: profile details, level summaries, skills, projects, experience, community and talks. Edit that file and the pages update; no component changes needed.

A few fields are left empty on purpose, and the UI hides them until they are filled in:

- `profile.email`: shows your email in the footer, on the home page and on the contact page
- `profile.cvUrl`: shows "Download CV" buttons. Put the PDF in `public/assets/files/` and set the path, for example `'/assets/files/Bassant-Ahmed-CV.pdf'`
- `talks`: add talks and blog posts to show the "Talks & writing" list on the Community page

The search engine and social meta info (title, description, keywords) lives in `buildTools/constants.js`. To change the social preview image or favicon, replace `public/assets/images/metaImage.jpg` and `favicon.png`, keeping the same file names.

## Progressive web app

- `src/serviceWorker/swSource.ts` precaches the build, serves `index.html` for every route (so the site works offline) and caches Google Fonts, images and static files
- `src/serviceWorker/swRegistration.ts` registers the service worker in production only, and asks the visitor to refresh when a new version is available
- The manifest is generated by `WebpackPwaManifest` in `buildTools/webpack.prod.js`, using the icons in `public/assets/images/pwa/`
- The Cloudflare `_headers` file is excluded from precaching (`exclude: ['_headers']` in `InjectManifest`), and `_headers` tells browsers never to cache `serviceWorker.js`, so updates reach visitors quickly

The service worker only runs in production builds. To try it locally, run `pnpm preview` and open [http://localhost:8787](http://localhost:8787).

## Deploying to Cloudflare

The site runs as one Cloudflare Worker. `wrangler.jsonc` tells Cloudflare to serve the built files in `dist/`, and runs `worker/index.ts` for page requests and `/api/*`. The JS, CSS, images, service worker and manifest skip the Worker and are served directly.

**Routing:** `not_found_handling: "single-page-application"` returns `index.html` for any path that isn't a file, so refreshing or sharing a link like `/projects` works. The Worker keeps a list of the app's routes (imported from `src/routing/routingConstants/AppUrls.ts`). Any other page still loads the app, which shows its "You wandered off the path" page, but with a **404** status, so search engines don't index made-up URLs. When you add a new route, add it to `PAGE_ROUTES` in `worker/index.ts` too.

**Headers:** `cloudflare/_headers` is copied into `dist/` on every build. It turns off caching for the service worker, caches the hashed JS and CSS files for a year, and adds a few security headers.

### Option 1: deploy from GitHub (recommended)

1. In the Cloudflare dashboard, go to **Workers & Pages → Create → Import a repository** and pick this repo.
2. Use these build settings:
   - Build command: `pnpm build`
   - Deploy command: `npx wrangler deploy`
3. Under **Settings → Variables and Secrets**, add the contact form secrets (see [Contact form](#contact-form)) and, optionally, a `PRODUCTION_DOMAIN` build variable.
4. Every push to `main` now builds and deploys the site.

### Option 2: deploy from your machine

```bash
npx wrangler login
pnpm run deploy
```

### Production domain

`PRODUCTION_DOMAIN` in `environments/.env` is used to build the absolute URLs in the social share meta tags (`og:image`, `og:url`, `twitter:image`). After the first deploy, set it to the address Cloudflare gives you (`https://b-portofolio.<your-subdomain>.workers.dev`) or to your custom domain. A `PRODUCTION_DOMAIN` build variable in Cloudflare overrides the file.

## Contact form

The form on `/contact` posts JSON to `/api/contact`. The Worker in `worker/index.ts`:

1. refuses requests posted from other websites
2. silently drops submissions that fill in the hidden honeypot field (bots)
3. validates the name, email, topic and message again on the server
4. emails the message to you through [Resend](https://resend.com), with the visitor's address as the reply-to, so you can just hit reply

Setup:

1. Create a free Resend account and an API key.
2. Add two secrets to the Worker, in the dashboard (**Settings → Variables and Secrets**) or from the terminal:

   ```bash
   npx wrangler secret put RESEND_API_KEY
   npx wrangler secret put CONTACT_TO_EMAIL
   ```

3. `CONTACT_FROM_EMAIL` is set in `wrangler.jsonc` to Resend's shared test sender, `onboarding@resend.dev`, which can only deliver to the email address on your Resend account. To send from your own address, verify your domain in Resend and change the variable.

Until the secrets are set, the form shows its "didn't go through" message, which points visitors to LinkedIn.

To try the form locally, copy `.dev.vars.example` to `.dev.vars`, fill in your values, and run `pnpm preview`. `.dev.vars` is git-ignored.

## Still to do

- [ ] Add my email and CV to `PortfolioData.ts`
- [ ] Add screenshots or diagrams for the featured projects, and link each project to its own repo
- [ ] Write up the job-search agent case study and link it
- [ ] Set the real production domain in `environments/.env`
- [ ] Add the Resend secrets to the Worker after the first deploy

## Credits

- Project setup based on [webpack-react-typescript-boilerplate](https://github.com/DonAdam2/webpack-react-typescript-boilerplate) by Adam Morsi (MIT, see `LICENSE`)
- Fonts: [Fredoka](https://fonts.google.com/specimen/Fredoka) and [Nunito](https://fonts.google.com/specimen/Nunito) from Google Fonts

## License

MIT, see [`LICENSE`](LICENSE).
