# Adding content

`projects.json` and `competitions.json` are plain JSON arrays — no CMS, no database. Add a new
entry by appending an object to the array. The schema in `src/content.config.ts` validates every
field at build time, so a typo or missing required field fails `pnpm build` / `pnpm dev` instead
of quietly rendering wrong on the site.

JSON doesn't support comments, which is why this file exists instead of inline notes in the data
files.

## Adding a project

Append an object to `projects.json`:

```json
{
  "slug": "my-new-project",
  "title": "My new project",
  "blurb": "One sentence describing it.",
  "description": "Two to four sentences with more detail — what it does, why you built it, what was hard about it.",
  "tags": ["web"],
  "stack": ["Astro", "TypeScript"],
  "year": 2026,
  "github": "https://github.com/pranav-atreya10/my-new-project",
  "demo": "https://my-new-project.example.com",
  "featured": false,
  "scope": "weekend"
}
```

- **`slug`** — required, must be unique. This becomes the URL: `slug: "my-new-project"` → `/projects/my-new-project`. Lowercase, hyphen-separated, no spaces.
- **`title`, `blurb`, `description`** — required strings.
- **`tags`** — required, at least one. Lowercase, e.g. `"web"`, `"games"`, `"ai"`. These power the filter buttons on `/projects`, so reuse existing tags where it makes sense instead of inventing near-duplicates.
- **`stack`** — required, at least one technology.
- **`year`** — required, a plain number (no quotes).
- **`github`, `demo`** — optional. Omit the key entirely if it doesn't apply (don't set it to an empty string).
- **`featured`** — required `true`/`false`. Featured projects show on the home page and render first/larger on `/projects`.
- **`scope`** — required, must be exactly one of `"weekend"`, `"few weeks"`, or `"ongoing"`.

## Adding a competition

Append an object to `competitions.json`:

```json
{
  "slug": "my-competition-2026",
  "name": "Competition name",
  "date": "2026-03-15",
  "type": "hackathon",
  "what": "One or two sentences on what you built or solved.",
  "result": "Winner",
  "link": "https://example.com"
}
```

- **`slug`** — required, must be unique (not shown on the site, just needs to not collide).
- **`name`, `date`, `type`, `what`** — required. `date` is `YYYY-MM-DD`. `type` is a free-text label like `"hackathon"`, `"CTF"`, `"olympiad"`.
- **`result`** — optional. Leave the key out entirely if you didn't place — the entry still shows on the timeline, it just won't have a result line.
- **`link`** — optional.
