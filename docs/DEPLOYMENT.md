# Deployment

## Recommended (free)

1. **Vercel or Netlify** — connect the GitHub repo, build command `npm run build`, output `dist`.
2. **GitHub Pages** — set `base` in `vite.config.ts` if the site is served from a subpath (`/repo-name/`), then enable Pages from the `dist` branch or GitHub Actions.

## Do not

- Push GitHub **account passwords**. GitHub rejects password git auth.
- Put tokens in this repository.
- Buy a domain until you confirm the host and DNS.

After a password is exposed in chat, change it on GitHub immediately and use a PAT or SSH key.
