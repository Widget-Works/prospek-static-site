# prospek.app

Marketing site for Prospek (WhatsApp + Instagram DM CRM for Indonesian SMEs). Built with [Astro](https://astro.build) as a static site and served by GitHub Pages at https://prospek.app.

## Commands

```sh
npm ci            # install (Node 22.23+)
npm run dev       # local dev server at http://localhost:4321
npm run build     # static build into dist/
npm run preview   # serve dist/ locally
```

## Where things live

| Path | What |
|---|---|
| `src/layouts/Base.astro` | Every page's head (meta, GA4 `G-CC4RFBJJSY`, fonts), header, footer and `script.js` include. Search Console verification is on the home page only. |
| `src/pages/` | Pages. `index.astro`, `privacy-policy.astro`, `terms-of-service.astro`, `data-deletion.astro`, `register.astro`. `build.format: 'preserve'` keeps the old URLs (`/privacy-policy.html` etc.). |
| `src/pages/blog/`, `src/pages/use-cases/` | Index and detail templates for the content collections. |
| `src/content/blog/`, `src/content/use-cases/` | Markdown entries. Schema in `src/content.config.ts`. |
| `public/script.js` | WhatsApp door buttons, trial form (POST to the trial webhook), register form. Served as-is, not bundled. |
| `public/styles/` | `site.css` (page styles, Hallmark stamp on top), `tokens.css` (colours, faces, spacing), `base.css`. Served as-is. |
| `public/assets/` | Logo files, product screenshots, favicon, `tokens.css` (brand token source, also used for video production). |
| `public/CNAME`, `public/robots.txt` | Custom domain and robots. The sitemap (`sitemap-index.xml`) is generated at build. |
| `.claude/skills/` | Vendored design skills (Hallmark, Impeccable). Not published. |

## Add a blog post or use case

Agent-first: an agent (or a person) adds one Markdown file and opens a PR. Nothing is published until the PR is merged with `draft: false`.

1. Create `src/content/blog/<slug>.md` or `src/content/use-cases/<slug>.md`. The file name becomes the URL: `/blog/<slug>.html`. Lowercase, hyphens, no spaces. Files starting with `_` are ignored.
2. Front matter (all checked at build; a wrong field fails the build):

   ```md
   ---
   title: "Judul artikel"
   description: "Satu kalimat, 10 sampai 200 karakter, dipakai untuk meta description."
   date: 2026-12-10
   draft: true          # default true; set false only when the owner approved the copy
   lang: id             # id or en
   ---
   ```

3. Write the body in Markdown. Bahasa Indonesia with "kamu". Follow the site's claim rules: no invented customer stories, numbers, quotes or logos; no AI claims; no QR, "unofficial" or WhatsApp API comparison wording; broadcast mentions carry the risk note.
4. `npm run build` and check the page in `npm run preview`. Drafts never reach `dist/`.
5. Open a PR. The owner reviews the copy; flipping `draft: false` in the PR is what publishes it.

The two `contoh-draf.md` files are templates and stay `draft: true`. The `/blog/` and `/use-cases/` index pages say "Belum ada ..." with `noindex` and stay out of the sitemap until something is published.

## Deploy

`.github/workflows/deploy.yml` builds on every push to `main` (and on manual run) and deploys `dist/` with the official GitHub Pages actions. The repository's Pages setting must be **Source: GitHub Actions** (Settings > Pages); a branch-based Pages source would serve the repo root instead, which no longer contains the site.

## Forms and webhooks

- Trial form (`#trial` on the home page) POSTs JSON to `https://control.widgetworks.id/webhook/prospek-trial-request`: `contact_name, email, business_name, whatsapp, segment, team_size, monthly_chats, wa_numbers, instagram, how_found, utm_source, utm_medium, utm_campaign, utm_content, src_code, page_url, website` (honeypot) and `fill_ms`.
- Register form (`/register.html`, not linked from any nav) POSTs to `https://control.widgetworks.id/webhook/registration-form`.
- WhatsApp door buttons carry `data-wa-code` (WEB-HERO, WEB-VIDEO, WEB-PRICING-STARTER, WEB-PRICING-ADV, WEB-FAQ); `script.js` turns them into wa.me links with the code and cleaned utm values.
