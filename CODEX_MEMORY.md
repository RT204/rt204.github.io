# Portfolio project memory

Updated: 2026-12-05 (America/New_York).

## Website versions

- **A / original:** https://rt204.github.io/ — the existing React/Vite engineering portfolio. Its source is `src/`.
- **B / Komorebi Atelier:** https://rt204.github.io/atelier/ — the secondary, disposable design experiment. All editable B source and assets are in `public/atelier/`.
- **C / engineering-led studio:** https://rt204.github.io/version-c/ — the professional, project-first prototype built from `Requirement.md` and the supplied résumé. All C pages, scripts, styles, and assets are isolated in `public/version-c/`. Dedicated case studies are at `/version-c/projects/?project=baler` (also `robots`, `sensor`, `sdvx`); a curated printable résumé is at `/version-c/resume.html`.
- **C.2 / frozen saved version:** `versions/version-c-2/index.html`; complete downloadable backup: `versions/version-c-2.zip`. Saved 2026-11-14 from commit `c0f1f8c9490e93ba8eb4ede52630e38c8ba4ff82`. Includes all pages and assets, the circular RT mark, direct copy, expanded project cards, Experience 02 / Skills 03 ordering, and prominent résumé links with no Atelier navigation. Internal links use explicit `index.html` filenames so the saved site can be opened directly from disk. See `versions/version-c-2/SNAPSHOT.md` and `SNAPSHOT.json` for provenance and checksums. This copy is independent of future live C edits; preserve it unless the user requests changing or deleting it.
- **Standalone secondary file:** `portfolio-atelier-secondary.html` in the repository root. Open it directly in a browser. Artwork, project photos, CSS, and JavaScript are embedded; no sibling asset directory or development server is required. Optional Google Fonts need internet; system fonts work offline. Archive links point to the live original portfolio.
- The standalone file is a snapshot, not automatically synchronized with `public/atelier/`. Refresh it explicitly when saving a newer B version.

## User's design direction

Keep an independently deletable alternative for comparing designs. The user asked for an expressive, distinctive design inspired by their supplied sunlit Japanese café image and Hatsune Miku, with animated scenery reminiscent of Live2D. Preserve the original portfolio when working on this experiment unless the user asks to replace it.

The B direction is **Komorebi** (木漏れ日): warm cream, sage and eucalyptus greens, dusty turquoise, ivy, sunbeams, a café/workshop atmosphere, and a handmade engineering journal. Avoid replacing this direction with a generic card-based landing page.

## Implementation and assets

### Version C direction

The latest requirements prioritize engineering work, clickable cards that open project pages, résumé-grounded skillsets, and a small amount of Live2D-style motion. C uses a restrained sage/ink palette, clear sans-serif type, technical drawing accents, large real project visuals, explicit individual contributions, and outcomes. The About résumé panel now uses the user-supplied photograph in `public/version-c/assets/ray-toma-portrait.png`, replacing the animated Miku companion. The original PNG is preserved; the panel uses responsive cropping and lazy loading. Design references: MIT Mechanical Engineering Communication Lab's portfolio guide and Thanh Tran's engineering portfolio. Original layout/copy; no reference-site assets are copied.

Latest C revision: the user requested a replacement for the square logo, plainer wording, more information on project cards, Experience as section 02 followed by Skills as 03, removal of Atelier links, and stronger résumé links. C now uses an open circular RT mark, factual project names and copy, roles plus technical contribution bullets on cards, and green résumé buttons in the header, introduction, and about panel. Keep this order and do not reintroduce Atelier navigation or slogan-style copy unless requested. The B site itself is retained. Public C assets generally use `?v=2` cache-busting parameters; the homepage loads `studio.css?v=3` for the photo-panel revision. Bump these on future changes when necessary.

The source PDF is `Ray Toma Resume (F26) BSMS V2 wip.pdf`; it stays outside the public directory. Prefer its facts over conflicting older site copy. **The baler improvement is 30% in the supplied résumé, not B's 40%.** The sensor's $4,000 figure is the OEM replacement cost, not verified net savings. Education: B.S. Mechanical Engineering expected May 2027; M.S. Mechanical Engineering expected May 2028; Computer Science minor; Georgia Tech. Contact links use the résumé's email and LinkedIn. C does not publish the original WIP PDF or phone number.

Project image orientation (2026-12-05): the user confirmed the current `src/assets/` orientation is correct. The seven robot, sensor, and Sound Voltex JPEGs were copied exactly into `public/version-c/assets/`, preserving EXIF orientation 6 (90° clockwise). Browser image rendering handles this metadata; do not add another CSS rotation to these images. Project heroes, library thumbnails, galleries, and zoom views use `?v=3` image URLs through `projectImageUrl` in `studio.js`; the project page loads `studio.js?v=3`. Homepage previews also use refreshed URLs and dimensions matching the oriented assets. Baler images and their existing 180° CSS correction were preserved, along with B and the frozen C.2 snapshot.

### Version B implementation

- B is standalone HTML/CSS/JavaScript, without additional application dependencies or changes to the original React routes.
- Generated background: `public/atelier/assets/atelier-scene.webp`.
- Generated transparent character: `public/atelier/assets/miku.webp`.
- Generated using the built-in image generation tool. Full prompts and provenance: `public/atelier/ART-DIRECTION.md`.
- Animation uses separately masked body/hair layers, breathing and sway, pointer parallax, sunbeams, shadows, leaves, and dust. It is layered web animation, not a rigged Live2D Cubism model.
- Features: project category filters, native project dialogs, keyboard dismissal and focus return, expandable field notes, motion pause, afternoon/golden-hour modes, and optional synthesized ambience.
- Respect reduced motion. Sound requires a user click and pauses in background tabs. Motion and lighting preferences use browser local storage.
- A/B is currently a manual design comparison, without random assignment or analytics.

## Saving, publishing, and removal

- Repository: `git@github.com:RT204/rt204.github.io.git`; deployment branch: `main`.
- GitHub Actions workflow: `.github/workflows/vite-static.yaml`; builds Vite and publishes `dist/` to GitHub Pages. Files under `public/` are copied into the deployment.
- Last verified B deployment: commit `f86d4953a3d336d96d2339374070ea0c4b721991`, adding only `public/atelier/`. Original portfolio HTML and bundle fingerprints were unchanged.
- Verified C deployment: commit `ec26bfd3a9293936c02c66fc1df114e3e1e6380b`, adding only `public/version-c/`. Live C HTML, CSS, JavaScript, project pages, résumé, and character artwork matched local checked files. A and B were verified unchanged. Browser checks covered all four case studies, filters, image zoom, reduced motion, direct reloads, and 320–1440px layouts. The curated résumé prints on one A4 page.
- Photo-panel deployment (2026-11-25): commit `c2b6924`, GitHub Actions run `45698644951`. Replaces the generated résumé-panel companion with the exact user-supplied PNG and responsive static photo styles. Isolated Linux production build passed; GitHub Pages deployment succeeded.
- Previous verified C revision: `c0f1f8c9490e93ba8eb4ede52630e38c8ba4ff82`. Open circular RT logo; plain factual copy; expanded roles/contributions on homepage and library cards; section order Projects → Experience → Skills → About; no Atelier links; prominent résumé buttons. Build and browser checks passed, résumé print remained one page, and the live files including the `?v=2` assets matched the checked source.
- To remove the live B experiment, delete only `public/atelier/` and redeploy. Keep the standalone snapshot if a backup is desired.
- Saving a backup or memory does not imply another deployment. Do not publish or commit unrelated user files.
- The C.2 save created only a local snapshot and ZIP, and updated this memory file. It did not change or redeploy the live website. New saved versions should use a new name instead of overwriting C.2.

## Verification and environment notes

- Local directory URL fix (2026-12-05): Vite's public-file middleware skips directory URLs such as `/version-c/`, letting the React SPA fallback serve the main app, which has no matching route and renders blank. `vite.config.ts` now includes a `public-directory-indexes` plugin that rewrites existing public directory URLs to their `index.html` before Vite's middleware, preserves queries, and redirects missing trailing slashes. It also handles `/version-c/projects/` and `/atelier/`. Restart `npm run dev` to load the config; `/version-c/index.html` is an explicit-file fallback. Original behavior was reproduced, then HTTP regression checks passed for the C homepage, all four case-study URLs, résumé, assets, B, original React routes, query-preserving redirects, and HEAD. TypeScript, config lint, and production build passed in an isolated Linux install under `/tmp`; the user's Windows dependencies were preserved. No deployment was performed.
- Production build and browser interactions passed. Checked desktop 1440px, phone 390px, and additional 320px, 768px, and 1024px layouts; reduced motion, filters, all project dialogs, lighting persistence, sound toggle, and keyboard focus were checked.
- Standalone secondary HTML was verified directly from a `file://` URL with browser networking disabled: embedded scenery and character, project filters, all four project image dialogs, and absolute live archive links passed without JavaScript errors.
- Existing `node_modules/` contains Windows native dependencies. Running Vite directly with Linux Node can fail on missing Rolldown bindings. Use an isolated Linux install for Linux verification rather than overwriting the user's Windows dependencies.
- `Requirement.md` existed as an untracked user file during this save operation and was left untouched.
