# Glasgow Indians Association website

Built with Next.js, TypeScript and Tailwind CSS.

## Run it locally

You need Node.js 22.21 or later (24 recommended).

```
npm install
npm run dev
```

Open http://localhost:3000. The design system is at `/design-system`.
Copy `.env.example` to `.env.local` to change settings.

## Checks

| Command | What it does |
|---|---|
| `npm test` | Unit tests |
| `npm run lint` | Code style |
| `npm run typecheck` | Type checks |
| `npm run build` | Production build, listing any unconfirmed facts |

## Where things are

- `src/content/site-facts.ts`: facts about GIA, including `[TO CONFIRM]` items
- `src/content/photos.ts`: photos for fixed pages, with placeholders until supplied
- `src/content/`: also holds the menu, the four themes and the festival calendar
- `src/app/globals.css`: colours, fonts and motion
- `src/components/ui`: buttons, cards, badges and layout
- `src/components/motifs`: rangoli, garland and divider artwork
- `public/assets`: logo and photos

## Preview site

Every push to `main` runs the checks and publishes a preview to
https://dubeyvisuals.github.io/glasgow-indians-association/. Search engines are
asked not to list it while the content is being approved. The settings are in
`.github/workflows/preview.yml` and `next.config.ts` (`PREVIEW=true`).
