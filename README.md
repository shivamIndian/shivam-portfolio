# Shivam Sharma — Developer Portfolio

A responsive dark-theme developer portfolio built with React, TypeScript, and Vite. It uses plain CSS for styling and has no UI-library dependency.

## Run locally

```bash
npm install
npm run dev
```

Open the local URL printed by Vite.

## Production build

```bash
npm run build
npm run preview
```

The production-ready website is generated in `dist/`.

## Personalize before publishing

Edit `src/data.ts`:

- Add your email address to `profile.email`.
- Add your actual GitHub and LinkedIn profile URLs to `profile.github` and `profile.linkedin`.
- Add a hosted resume URL to `profile.resumeUrl` if you want a Resume link in the navigation.
- Add real GitHub and live-demo URLs to each project's `githubUrl` and `liveUrl` when available.
- Verify the project descriptions and tags against the exact work you want to show publicly. Some project tags describe capabilities rather than a confirmed technology stack.

Empty contact/profile URLs are intentionally hidden, so the website does not display invented links. The Experience section is kept broad because exact employer names and a non-overlapping employment timeline were not available in the details used to draft this version.

## Deploy

### Vercel

1. Push this folder to a GitHub repository.
2. Import the repository in Vercel.
3. Keep the framework preset as **Vite**.
4. Build command: `npm run build`.
5. Output directory: `dist`.
6. Deploy.

### Netlify

- Build command: `npm run build`
- Publish directory: `dist`

## Notes

- No backend is required for this static portfolio.
- Contact is implemented as a `mailto:` link once an email is configured.
- Project cards currently use CSS-built artwork instead of external images, so the site has no image asset dependencies.
