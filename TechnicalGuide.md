# TechnicalGuide.md

The living technical guide for the ToddTech LLC public site. It describes what is built and why, as it exists today. Workflow rules live in the global CLAUDE.md; resume-facing project context lives in `ProjectExperience.md` (governed by `AGENTS.md`); change history lives in git log and PR descriptions.

## What this site is

The hiring portfolio of Todd Wyatt at toddtech.llc. It is not a services marketing site: its audience is hiring managers, CTOs, and recruiters, and its job is to show what Todd builds, that it runs in production, how he thinks, and how to reach him. ToddTech LLC is the wordmark (the domain matches) and the contracting vehicle for subcontract and corp-to-corp work, so it stays visible but secondary to Todd's name and role. Target roles, in preference order: applied AI and forward deployed engineering first, .NET and modernization work second; copy that lists roles keeps that order and uses the phrase "forward deployed engineer" verbatim because recruiters search for it. Every claim on the site is interview-defensible and sourced from the sibling repos' `ProjectExperience.md` files or Todd's resume.

It is a small, fully static site with one interactive feature: a spam-protected contact form. There is no database, no auth, and no user-generated content. Everything renders at build time except the contact form's server action.

## Stack

- Next.js 16 (App Router, Turbopack builds) on Vercel, with Vercel Analytics.
- React 19 with the React Compiler enabled (`reactCompiler: true` in `next.config.ts`).
- TypeScript, strict. Path alias `@/*` maps to `src/*`.
- Tailwind CSS v4 via `@tailwindcss/postcss`. Theme extensions live in `src/app/globals.css` under `@theme inline`; there is no tailwind.config file.
- pnpm only. The lockfile is `pnpm-lock.yaml`; never run npm or yarn here.
- Fonts via `next/font/google`, self-hosted at build time: Geist (body, `--font-geist-sans`), Geist Mono, Space Mono (`--font-display`, used for nav brand and eyebrow labels).

## Route map

Three routes, all prerendered:

- `/` (`src/app/page.tsx`): the entire homepage in one file. Sections in order: fixed `SiteNav`, full-viewport hero with staggered `animate-fade-up` entrances (name and role, production subhead, availability line, CTAs to the work and GitHub, trust line), `Portfolio` (the project card grid, `id="portfolio"`) directly under the hero because it is the strongest content, a six-tile Capabilities grid (each tile ends with a "Proof" line naming the project or employer that demonstrates it), "How I work" (six border-left points), About (`id="about"`, one paragraph), and the contact section (`id="contact"`) with a contact-info card and a "Roles I'm targeting" card beside `ContactForm`. Section copy lives in typed arrays at the top of the file; the sections are plain JSX over them. In-page nav links use `/#portfolio`, `/#about`, and `/#contact` anchors; anchored sections carry `scroll-mt-16` to clear the fixed nav. A resume link and a LinkedIn link are intentionally absent until the PDF and URL exist.
- `/portfolio/[slug]` (`src/app/portfolio/[slug]/page.tsx`): one shared detail template for every project, statically generated via `generateStaticParams` over the data module. Unknown slugs hit `notFound()` and the custom `not-found.tsx`.
- Everything else falls through to the root `not-found` handling.

## Data-driven portfolio

`src/data/portfolio.ts` is the single source of truth for project content. The `Project` interface drives both the homepage card grid (`Portfolio.tsx`) and the detail template. Adding or editing a project is a data edit plus images in `public/images/`; no new pages.

Behavior encoded in the template, worth knowing before editing:

- `heroImage` is a switch. When present, the hero shows a large zoomable screenshot (`HeroScreenshot`, lightbox on click) and the gallery renders as a captioned grid (`ProjectGalleryGrid`). When absent, the gallery renders as a strip (`ProjectGallery`) below the hero instead.
- `appScreenshot` is optional and renders a second zoomable frame (the same `HeroScreenshot`, not preloaded) at the foot of the hero, under the tagline and links. It is for projects whose `heroImage` is art rather than the app: Aviary leads with the blue jay photo illustration and shows the dashboard there. Aviary's `thumbnail` (homepage card and Open Graph image) is still the dashboard screenshot.
- The hero frame takes its aspect ratio from the image's own `width`/`height` rather than a fixed one, so hero art of any shape shows whole. Getting those two numbers right in the data therefore affects layout, not just lightbox zoom quality.
- `description`, `designDecisions`, and `aiIntegrations` are all optional; their sections render only when present and non-empty. `description` is optional because a project fronted by a how-it-works video does not need an Overview section repeating it in prose; Hearth omits it entirely.
- `publicPages` is optional and, when present, renders a "Live and open to the public" section directly under the how-it-works video (before Tech Stack): a heading and intro from the data, one link card per page (eyebrow, title, description, and the bare URL, opening in a new tab), and an optional small-print `sourcesNote`. It exists because Hearth's two public water quality pages (`hearth.toddtech.llc/water/kalamazoo-mi` and `/water/portage-mi`) are the only running product surface an anonymous visitor can open, so they are featured rather than buried in a caption. The copy there deliberately stresses that every finding comes from EPA records and the utility's published annual report; keep that emphasis when editing, and keep volatile numbers (violation counts, sample values) out of the static copy since the live pages update on their own.
- `howItWorksVideo` and `tourVideo` are optional `Video` entries (`src`, `poster`, `title`, `width`, `height`) rendered by `ProjectVideo`: a native `<video>` with controls, `playsInline`, `preload="metadata"`, and a poster, framed like the hero screenshot. `howItWorksVideo` renders directly under the hero divider, under a kicker carrying the video's `title`; `tourVideo` takes the screenshot gallery's slot after Overview, under an "Inside the app" kicker with the video's `title` as heading. Aviary uses both, with an empty `screenshots` array so no gallery renders; Hearth uses `howItWorksVideo` only and keeps its gallery. The files are self-hosted in `public/video/<slug>/`, remuxed with `-movflags +faststart` so playback starts before the download finishes, with posters cut from the title card. They deliberately do not autoplay: each runs close to a minute or more, and autoplay would start them before the reader scrolls to them (the short `featureVideo` below is the one exception). Third-party video URLs (for example GitHub README attachments, which redirect to short-lived signed links) are not used as sources.
- `featureVideo` is an optional `FeatureVideo` (a `Video` plus `kicker`, `heading`, and `lede`) for a short showcase of a headline feature. It renders first under the hero divider, above `howItWorksVideo`, with a pulsing-dot kicker, a heading, and one line of lede. Aviary uses it for the Feeder (`public/video/aviary/feeder.mp4`, 30 s, 1920x1080, real recorded songs and ambient sound on an AAC track, `+faststart`; poster `feeder-poster.jpg` is a frame from the clip). Its `Video` sets `autoplay: true`, which is the one exception to the no-autoplay rule: `ProjectVideo` (a client component for this) plays it muted and looped only while at least 40% of it is on screen, pauses it when scrolled away, and leaves it on its poster under `prefers-reduced-motion`. Controls stay visible so the reader can turn the sound on. Keep `autoplay` to clips of about half a minute; the long walkthroughs keep waiting for a click.
- `features` is an optional list of `{ title, body }` bullets rendered inside the Overview section after the `description` paragraphs, each with a bold lead-in. Aviary keeps one opening paragraph and puts a marketing-style feature summary of the whole platform here (Todd's direction, issue #44). Keep each bullet to a sentence or two and in plain words, like the rest of the copy.
- `order` controls grid ordering, and prev/next navigation on detail pages follows the same ordering via `getAdjacentProjects`.
- `status` maps to a badge; `live` shows no badge on the homepage cards but does show one on detail pages.
- Screenshot dimensions in the data are real pixel dimensions; the lightbox uses them for zoom quality.

Portfolio prose is Todd's voice and is treated as copy, not filler. Trim or rewrite only with explicit direction, and keep facts verifiable against the source project repos. The reader is a hiring manager or technical lead skimming a portfolio, not an engineer deploying the system: body copy, captions, Design Decisions, and Integration descriptions stay in plain words, with "AI" the only acronym allowed. Vendor and product names live in the Tech Stack tags and the provider tag on each Integration card, not in the prose. Facts must still match the source project repos (the Aviary platform lives in `C:\WEBDEV\project-squirrel-grok`; check its TechnicalGuide.md and Servers/ runbooks before making claims about station status or hardware).

## How-it-works videos

Aviary and Hearth lead with a short Claude Design explainer video (the `howItWorksVideo` field above) instead of architecture prose. Both replaced hand-built spec-sheet infographic components, which have been deleted along with the slug lookup that picked them and the Archivo font only they used; the videos say the same things and get watched. The videos come from Claude Design exports (Hearth's source lives at `C:\WEBDEV\hearth\public\video`), so a content change is a re-export and a file swap, not a code edit.

Aviary's how-it-works video carries a quiet ambient soundtrack built from the Aviary stations' own best recordings (overlapping calls, the House Finch among them, over a soft water bed); the guided tour is silent, and the Feeder showcase carries the scene's own songs and ambient sound but starts muted. Claude Design exports the picture and the sound separately, so they are muxed with ffmpeg: video stream copied untouched, the WAV encoded to AAC at 160 kbps, `+faststart`. The soundtrack's low level is deliberate; do not normalize it up. Because the picture stream is copied, the existing poster stays valid.

Because the video carries the architecture, the page around it is deliberately thin. Aviary dropped several paragraphs of prose and its AI Integrations grid, and its tour video replaced a captioned screenshot grid. Hearth dropped its Overview section entirely, cut its screenshot captions to a sentence or two apiece, cut Selected Design Decisions to the only two the video does not already carry (terminal-vs-retryable workflow errors, and JSONB promotion), and keeps a deliberately terse AI Integrations grid where each card names one call and its one constraint rather than re-explaining the pipeline. Keep that discipline when editing: if the video says it, the prose beside it should not say it again at length.

Échoes has no video, which is why these sections are optional rather than deleted: it keeps an Overview, but a three-paragraph one that leads with what the archive is, puts the Family Researcher second, and closes with how uploads become searchable. Its captions, three Design Decisions, and five Integration cards follow the same terseness as Hearth.

The Conservatory and the Quarry have no video either and follow the Échoes shape: a three-paragraph Overview, a captioned screenshot grid, two Design Decisions, and three terse Integration cards. Both carry `repoUrl` (their repos are public) and a `liveUrlNote` saying they run privately on the family's home network. Their screenshots are captured from the running apps on the house LAN (`conservatory.lan`, `quarry.lan`) with headless Chromium at a 1280 px viewport and 1.25 device scale, so full-width shots are 1600 px wide and card crops are the card plus a 20 px margin, saved as JPEG. Re-capture rather than edit them when the apps change. Source facts live in `~/projects/conservatory` and `~/projects/quarry` (each repo's README is the design brief and `docs/guide/` the as-built state); the Quarry's accuracy figures (38 expert-identified specimens, four models, agreement right nearly nine times in ten) come from its Phase 0 spike and must stay as the repo states them.

Facts in any copy written around the videos must match the source project repos (the Aviary platform lives in `C:\WEBDEV\project-squirrel-grok`; check its TechnicalGuide.md and `Servers/` runbooks before making claims about station status or hardware).

## Contact pipeline

The one dynamic path on the site. `ContactForm.tsx` (client) posts to `submitContact` in `src/app/contact/actions.ts` (server action) via `useActionState`. The action, in order: requires name, email, and message; enforces length caps; validates email shape; requires and verifies a Cloudflare Turnstile token against `siteverify`; HTML-escapes every field; sends one email through Resend with `replyTo` set to the visitor. The submit button stays disabled until Turnstile issues a token. The destination address never appears in markup; that is the point of the design.

Environment variables (set in Vercel, mirrored in `.env.local`):

- `RESEND_API_KEY`: Resend credential.
- `CONTACT_EMAIL`: destination inbox. The action fails soft with a user-facing error if unset.
- `RESEND_FROM_EMAIL`: optional; defaults to `ToddTech LLC <noreply@toddtech.llc>`.
- `NEXT_PUBLIC_TURNSTILE_SITE_KEY` / `TURNSTILE_SECRET_KEY`: Turnstile pair; the public key is client-visible by design.

## Design language

Dark, technical, cyan-accented. The ground is `#030712` with two fixed radial cyan glows and a masked dot-grid overlay, all defined on `body` in `globals.css`; page components sit on transparent backgrounds and inherit it. Recurring vocabulary: `bg-gray-800/50 border border-gray-700 rounded-xl` cards with `hover:border-cyan-500/50`, uppercase letter-spaced cyan kickers above section headings, gradient hairline dividers, and cyan glow shadows on primary CTAs. Keyframe animations (`fade-up`, `pulse-dot`, `scroll-line`) live in `globals.css` and are used on the homepage hero only. Styling is Tailwind utilities plus the occasional inline style for one-off gradients and shadows; no CSS modules, no styled-components. Images go through `next/image` with explicit `sizes`.

`SiteNav` is a client component so the mobile menu can hold state. Desktop shows Work, About, GitHub (external, new tab), and the Contact button; below `md` a single button toggles a panel under the bar with the same links stacked. The button carries `aria-expanded` and `aria-controls`, its accessible label flips between "Open menu" and "Close menu", and the panel closes on link tap and on Escape. No dependency beyond the two lucide glyphs; the panel reuses the nav's glass treatment.

Site metadata (title, description, Open Graph) is defined once in `src/app/layout.tsx`; the homepage overrides only the title with an `absolute` value so the `%s | ToddTech LLC` template does not double the suffix. Project pages set their own Open Graph block from the portfolio data.

Security headers (nosniff, frame deny, referrer policy, permissions policy) are set globally in `next.config.ts`.

## Testing and CI state

There is currently no test suite and no `test` script; nothing in the codebase meets the bar for unit coverage (no pure logic beyond trivial formatting). If ranking, parsing, or other pure logic ever lands, add Vitest per the standard workflow at that point. Quality gates today are `pnpm build`, `pnpm lint`, and the Vercel preview deployment on every PR. Merges to main deploy production automatically via Vercel.
