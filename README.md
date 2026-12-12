# adityakumargupta.info.np

Personal portfolio built with [Astro](https://astro.build). No framework runtime, just static HTML, CSS and a little JS.

## Edit your content
Everything (name, links, skills, experience, projects) is in **`src/data/site.ts`**.

## Run locally
```bash
npm install
npm run dev        # http://localhost:4321
npm run build      # outputs ./dist
```

## Deploy (GitHub Pages + custom domain)
1. Push this folder to a GitHub repo (branch `main`).
2. Repo **Settings → Pages → Source: GitHub Actions**. The workflow in `.github/workflows` builds and deploys on every push.
3. Under **Settings → Pages → Custom domain** enter `adityakumargupta.info.np` and tick *Enforce HTTPS*. (`public/CNAME` is already included.)
4. At your DNS provider, point the domain to GitHub Pages:
   - `A` records for the apex: `185.199.108.153`, `185.199.109.153`, `185.199.110.153`, `185.199.111.153`
   - or a `CNAME` for `www` → `<your-username>.github.io`

## Spotify player
Change the playlist in `src/data/site.ts` → `spotify.url` (Spotify → Share → Copy link).
