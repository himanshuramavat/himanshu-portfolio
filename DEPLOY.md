# Deploy Guide

Build, push to GitHub, deploy to Netlify.

---

## 1. Build Locally

```bash
npm install
npm run build
```

Build must pass clean before push. Output goes to `.next/` (ignored by git).

---

## 2. Files to Push

### Commit

- `app/` — routes, layouts, pages
- `components/` — UI + sections
- `data/` — projects, skills, case studies
- `lib/` — utils, hashnode client
- `public/` — static assets, resume.pdf
- `package.json`, `package-lock.json`
- `next.config.ts`, `tsconfig.json`
- `components.json`, `eslint.config.*`
- `postcss.config.*`, `tailwind.config.*` (if exist)
- `CLAUDE.md`, `README.md`, `DEPLOY.md`
- `.gitignore`

### Skip (handled by `.gitignore`)

- `node_modules/`
- `.next/`, `out/`, `build/`
- `.env*` — secrets
- `.netlify/`, `.vercel/`
- `.claude/`, `.vscode/`, `.idea/`
- `*.zip` (Archive.zip)
- `.DS_Store`
- `*.tsbuildinfo`, `next-env.d.ts`

---

## 3. Push to GitHub

First time:

```bash
git init                      # only if not already a repo
git add .
git commit -m "feat: portfolio site with blog, case studies, SEO"
git branch -M main
git remote add origin https://github.com/<user>/<repo>.git
git push -u origin main
```

Subsequent pushes:

```bash
git add .
git commit -m "<conventional commit msg>"
git push
```

---

## 4. Deploy on Netlify

### Connect repo

1. Log in → [app.netlify.com](https://app.netlify.com)
2. **Add new site** → **Import an existing project**
3. **Deploy with GitHub** → authorize → select repo

### Build settings (auto-detected)

| Field | Value |
|-------|-------|
| Build command | `npm run build` |
| Publish directory | `.next` |
| Install command | `npm install` |
| Node version | 20.x (set in **Site settings → Environment**) |

Netlify auto-installs `@netlify/plugin-nextjs` for SSR/ISR.

### Environment variables

**Site settings → Environment variables → Add:**

| Key | Value |
|-----|-------|
| `HASHNODE_HOST` | `yourname.hashnode.dev` |
| `NODE_VERSION` | `20` |

Add other secrets as needed.

### Deploy

Click **Deploy site**. First build takes ~2–4 min. Watch logs for errors.

---

## 5. Custom Domain

1. **Domain settings** → **Add custom domain** → `himanshuramavat.in`
2. Update DNS at registrar:
   - **A record** `@` → Netlify load balancer IP (shown in panel)
   - **CNAME** `www` → `<site>.netlify.app`
3. Netlify auto-provisions Let's Encrypt SSL.

---

## 6. Netlify Forms

Already wired in `components/sections/Contact.tsx`:
- `data-netlify="true"`
- Hidden `<input name="form-name">`
- POST to `/`

After first deploy → **Forms** tab → enable notifications (email/Slack/webhook).

---

## 7. Continuous Deploy

Every push to `main` → Netlify auto-rebuilds + deploys.

PRs → deploy preview URL auto-generated.

---

## Pre-push Checklist

- [ ] `npm run build` passes
- [ ] `npm run lint` clean
- [ ] No `.env` / secrets staged
- [ ] `Archive.zip` not tracked
- [ ] Resume PDF in `public/resume.pdf`
- [ ] External image domains added in `next.config.ts`

---

## Troubleshooting

| Issue | Fix |
|-------|-----|
| Build fail on Netlify but pass local | Match Node version → set `NODE_VERSION=20` env |
| Image domain blocked | Add to `images.remotePatterns` in `next.config.ts` |
| Form submit 404 | Verify hidden `form-name` input + `data-netlify="true"` on `<form>` |
| Hashnode posts empty | Check `HASHNODE_HOST` env var set in Netlify |
| Stale build cache | Netlify → **Deploys** → **Trigger deploy** → **Clear cache and deploy** |
