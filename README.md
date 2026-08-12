# pranavatreya.com

Personal portfolio for Pranav Atreya — projects and competitions.

hi

## Stack

- [Astro](https://astro.build) (static output) + TypeScript
- Tailwind CSS v4
- Astro content collections for projects and competitions — no CMS, no database
- React only for the projects tag filter (`client:load`); everything else ships zero client JS
- Deployed to Vercel

## Commands

| Command       | Action                                      |
| :------------ | :------------------------------------------ |
| `pnpm install` | Install dependencies                        |
| `pnpm dev`     | Start local dev server at `localhost:4321`  |
| `pnpm build`   | Type-check and build to `./dist/`           |
| `pnpm preview` | Preview the production build locally        |
| `pnpm check`   | Type-check `.astro` files                   |

## Content

Projects and competitions live in single JSON files under `src/content/`, each with a schema
in `src/content.config.ts`. See `src/content/HOW-TO-ADD.md` for how to add an entry.
# pranavatreya-website
