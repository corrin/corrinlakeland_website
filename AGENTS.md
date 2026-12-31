# corrinlakeland.com

Corrin Lakeland's personal site. Static Astro + Tailwind, built and deployed to
GitHub Pages by `.github/workflows/deploy.yml` on every push to `main`.

## Editing

- **Add a note:** create `src/content/notes/<personal|professional>/<year>/<month>/<slug>.md`.
  The path is the public URL; month has no leading zero. The lists and RSS feed update themselves.

  ```md
  ---
  title: "Playing go again"
  date: 2024-04-22
  ---

  Body in Markdown, starting at `##` for headings (the title is the h1).
  ```

- **Images** sit beside the note: `![What it shows](./photo.jpg)`. Always write alt text.
- **Videos** go in `public/media/<slug>/` as compressed H.264 MP4s (GitHub rejects files over 100 MB)
  with a poster image. Copy the `<figure>` markup in `an-ultimate-frisbee-simulator.md`.
- **Edit a page:** `src/content/pages/` holds About, the CV and Shared files.
- **CV:** the master is the `.odt` in Corrin's Dropbox CV folder. Edit that first, then export
  Word and PDF from it with LibreOffice. The page, the Word and PDF
  downloads in `public/s/`, and that source must say the same thing, so change them together.
  No date of birth on any of them.
- **Share a file:** put it in `public/s/`, then link to `/s/<name>` from
  `src/content/pages/shared-files.md`.
- Menu, header and footer are in `src/layouts/Base.astro`; colours and font are in
  `src/styles/global.css`.
- Everything here is public, drafts included. Don't commit anything private.
- Write as Corrin and keep existing wording unless asked to change it.

## Published addresses are permanent

Never move or rename a published note without adding a redirect in `astro.config.mjs`.
`pnpm test` fails if any address in `scripts/legacy-urls.txt` disappears.

## Commands

Needs Node 26 (`nvm use`); in WSL a bare `pnpm` may resolve to the Windows install,
so use `npx pnpm@10.32.1 <command>`.

```sh
pnpm dev      # http://localhost:4321
pnpm check && pnpm build && pnpm test    # run before pushing; test reads dist/
```
