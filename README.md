# Marius Ranta · Portfolio

Home is at `/`, with `/home` redirecting there. The dedicated pages are `/resume`, `/projects`, `/blog`, and `/about`. The sample project is at `/projects/ai-wearable-hackathon`.

## Local development

Use Node.js 22 or newer.

```sh
npm install
npm run dev
```

Check and serve the production build with `npm run lint`, `npm run build`, and `npm start`.

## Content

- The Home portrait uses `public/marius_ranta_sf_nov_2026.jpeg`. Edit the bio copy or portrait description in `components/home-bio.tsx`.

- Replace the sample experience and writing entries in `app/page.tsx`. Add writing links when URLs are available.
- Replace the sample project fields and prose in `content/ai-wearable-hackathon.mdx`. Add the real thumbnail to `public/` and update the image path and alt text in MDX. If the slug changes, update the URL in this README. To display a metric or technology pills on Home, set an optional `metric` string or `technologies` list in the MDX project metadata.
- Set the GitHub and LinkedIn profile URLs and the email address in `socialDestinations` in `components/home-sidebar.tsx`. Links appear when their destinations are supplied.

Register notes in `lib/notes.ts` and set `publishedOn` when they are ready for the archive. Use second-level headings for sections. The sidebar contents are generated from those headings.

## Vercel

Import `mariusranta/marius` using Vercel’s GitHub integration and the Next.js framework preset. Use the repository root and `main` as the Production Branch. With Git deployments enabled, non-production branches receive preview deployments and pushes to `main` deploy to production. The application requires no environment variables.
