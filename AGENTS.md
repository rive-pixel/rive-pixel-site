# rive & pixel. website

The public website of rive & pixel., a two-person web studio in Geneva (Danny Petitguyot runs it,
Amine Benlaroui designs and builds). One home page, a legal notice, a privacy page. French only.
Next.js (App Router), fully static, no database, no environment variables. Hosted on Vercel:
every push to `main` is live about a minute later at https://rive-pixel.vercel.app.

The person asking for changes is usually Danny. He is not a developer: explain in plain words what
you changed and what he will see.

## Run it

First time on a new Mac: paste `SETUP-DANNY.md` from the agency's `rive-pixel/playbook` repo into Codex; it installs everything, this site included (`~/Projects/rive-pixel/rive-pixel-site`).

```
pnpm i        # once, and after a dependency change
pnpm dev      # http://localhost:3000
pnpm check    # typecheck + lint + content test + production build
```

## Where to change what

Almost everything is in **`content/site.ts`**. Components in `components/` only lay it out and hold no copy.

| To change… | Edit |
|---|---|
| A price | `content/site.ts`: `startingPrice` (Essentiel and the first screen), `packages[].price`, `offer.upkeep.price` |
| A package (name, for whom, delay, what is included) | `content/site.ts`: `packages` |
| The free first meeting text | `content/site.ts`: `offer.firstMeeting` |
| Phone number | `content/site.ts`: `phone` (all three fields, same number) |
| WhatsApp prefilled message | `content/site.ts`: `whatsappMessage` |
| Address | `content/site.ts`: `address` |
| Headline, intro, first-screen facts | `content/site.ts`: `hero` |
| Method steps | `content/site.ts`: `method.steps` |
| Team | `content/site.ts`: `team` (portrait in `public/team/`) |
| Client sites shown in Réalisations | `content/site.ts`: `works` (images in `public/work/<slug>/`) |
| Menu labels | `content/site.ts`: `nav` |
| Legal notice, privacy page | `content/site.ts`: `legalNotice`, `privacy` (update the `updated` date) |
| Google title and description | `content/site.ts`: `seo` |
| Site address (after buying a domain) | `content/site.ts`: `siteUrl` |
| QR-code page `/qr` (shown on a phone to a shop owner; follows `siteUrl` by itself) | `content/site.ts`: `qrPage` |
| Colours, fonts, spacing | `app/globals.css`, only if asked (see `brand/README.md`) |
| Social preview image | `app/opengraph-image.tsx` (generated from the content) |
| Favicon | `app/icon.svg`, `app/apple-icon.tsx` |

## Add a client site to Réalisations

1. Three screenshots of the live site, desktop browser view, **1600 px wide** (height about
   730 to 910 px), JPEG around 80 % quality: one large (the most telling page) and two smaller ones.
2. Put them in `public/work/<slug>/`, where `<slug>` is the client's name in lowercase with dashes
   (`cafe-du-lac`).
3. Add an object to `works` in `content/site.ts` (copy an existing one): name, one-sentence
   summary, kind of site, live URL, and for each screen its path, real `width` and `height`
   (`sips -g pixelWidth -g pixelHeight file.jpg` on a Mac), and a French alt text saying what
   the screen shows. Rows alternate colour and side by themselves.
4. If the section's lead says "Deux sites", update `workSection.lead`.

## Rules

- **Copy in French, plain words.** Short sentences, no "seamless", no stacked adjectives, no hype.
- **Swiss price notation**: `490.-`, `1'900.-`, `49.-` (the test refuses anything else).
- **Never invent facts, clients, numbers or quotes.** Only real, live client sites, described with
  what is true. If you do not know a fact, ask Danny.
- **Keep the design system** in `brand/README.md`: do not change colours, fonts or layout unless
  Danny asks for it.
- **No tracking, analytics, cookies or third-party scripts** without first updating the privacy
  page (`privacy` in `content/site.ts`) to say what is collected and why.
- **The repository is public.** Never commit secrets, passwords, API keys, `.env` files, or private
  client data (invoices, contracts, personal phone numbers or e-mails of clients).
- Images: real screenshots only, never tinted or cut; every image needs a French alt text.
- If a request is unclear, ask Danny before guessing.

## Before changing anything

Run `git pull` first: Danny and Amine both change this site.

## Before pushing

1. Run `pnpm check` and fix everything it reports.
2. Commit with a clear message saying what changed (`Vitrine price: 2'100.-`).
3. Push to `main`. The site is live about a minute later at the URL above; open it on a phone to check.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->
