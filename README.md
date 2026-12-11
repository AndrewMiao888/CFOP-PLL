# Cube Academy recreation + Cubeflow studio

The root landing page `/` preserves the original Cubeflow studio from before the Academy recreation. The Cube Academy clone is separately mounted at `/cubeacademy/`, with explicit prefixed routes and its own navigation; the official `cube.academy` domain and existing external link remain untouched. The Academy routes use Nuxt 4 file-based routing, typed content, responsive shared components, search and category filters, local progress, favourites and six algorithm collections. The existing studio remains available both at `/studio` from the original landing and at `/cubeacademy/studio` from the clone, with five method tracks, 155 F2L/OLL/PLL cases, personal algorithms, a manual colour-entry solver and PDF exports.

The reference video was not accessible in the available browser environment. See `docs/INVESTIGATION.md` and `docs/ROUTE_CHECKLIST.md` for the evidence, assumptions, route coverage and remaining V2 fidelity work.

## Run locally

```bash
npm install
npm run dev
```

Open the address printed by Nuxt (normally `http://127.0.0.1:3000`).

```bash
npm run typecheck
npm run build
npm run preview
npm run test:academy
```

For the browser smoke test, build first, then run `npm run test:smoke`. It starts a production preview on port 4173 and checks the five method tracks, lesson and method editing, embedded videos, 155 built-in cases, yellow painting, piece swaps, arrows, custom case persistence, the solver, PDF output, and mobile layout. Install a Playwright Chromium browser with `npx playwright install chromium` if Chrome is not already installed. You can also set `CHROME_PATH` to a browser executable.

## Deploy to Vercel

The existing Vercel project serves both experiences: `/` is the original Cubeflow landing/studio, and `/cubeacademy/` is the new clone. The app keeps a root asset base and uses explicit `/cubeacademy` route aliases, including direct server route handlers for the clone’s CMS and protected PDF endpoints. Reference PDFs are also available under the clone path. The separate official `cube.academy` website is not modified.

The primary production site is [cubeflow3d.vercel.app](https://cubeflow3d.vercel.app). The earlier `cubeflow-studio.vercel.app` and `cfop-pll.vercel.app` addresses remain available. Browser saves are specific to each domain; existing saves remain at the address where they were created. The Vercel project uses the Nuxt framework preset, also declared in `vercel.json`. From a workspace linked to the `cfop-pll` project, deploy with:

```bash
vercel deploy --prod --yes --scope synquara-it-production-teams-projects
```

Run the same browser checks against production with `node scripts/smoke.mjs https://cubeflow3d.vercel.app`. The test stores its sample cases only in its own browser profile. It also checks two-look course coverage, chapter timestamps, shared progress, custom notes and both course layouts on mobile.

The content manager uses a private Vercel Blob store and a server-side `CMS_PASSWORD_HASH` (SHA-256 of the editor code). The shared PDF access flag defaults to locked and is saved with CMS content in Blob: an editor can unlock the PDFs publicly or relock them across devices. A valid editor session works on any device and expires after one hour. Google CMS sign-in is restricted to `andrewmiao682@gmail.com`; configure `GOOGLE_CLIENT_ID` and `GOOGLE_CLIENT_SECRET` in Vercel, then add `https://cubeflow3d.vercel.app/cubeacademy/api/cms/google/callback` as an authorized redirect URI in the Google OAuth client. The optional `CMS_GOOGLE_EMAIL` variable changes the allowed account. For local CMS publishing, pull development variables with `vercel env pull`, then start Nuxt with `node --env-file=.env.local node_modules/nuxt/bin/nuxt.mjs dev --host 127.0.0.1`. Published algorithms and diagrams are shared sitewide; personal edits continue to save in the current browser.

## What users can do

- Follow the 11-lesson Beginner / LBL route from notation and finger tricks through a full solve and decorative patterns.
- Study CFOP, Roux, ZZ and Petrus roadmaps, with a guide PDF and saved progress for each method.
- Study 43 lessons across five methods, including 17 CFOP lessons with a seven-lesson F2L deep dive and five new two-look lessons. Explore 77 F2L, 57 OLL and 21 PLL cases.
- Browse locally hosted copies of the three user-selected F2L, OLL and PLL PDFs, with page navigation and editable case cards beneath each page. The creator links remain available, while Cubeflow's saved copies keep the reader working if those links disappear. The native section notes and practice planners remain in the Study notes tab.
- Edit guide titles, section headings, explanations and notes. Personalize the 28-day OLL calendar and all three PLL schedules (Easy, Moderate and Feliks), with daily completion saved locally.
- See F2L diagram angles separately from each solution’s initial y rotation. Edit that rotation, preview its holding angle, set camera azimuth and tilt, or restore the guide view. The six y2 diagrams, mirrored left-pair view, keyhole markers and PLL occurrence probabilities are included.
- Read automatic Sexy, Sledge, Hedge, Sune and mirrored trigger markings directly in library cards, guide cases and the two-look classroom. In a case or any F2L slot solution, edit move ranges, labels, setup parentheses, insertion brackets, bold emphasis, regrip stars and finger-trick notes. Annotations are tied to the move sequence; changing them never changes the moves. Automatic grouping is a study aid, not a transcription of each source’s typography.
- Edit, add, reorder or remove case and section teaching boxes. Every built-in case has finger-trick guidance and recognition prompts; section boxes cover the six F2L learning topics, trigger keys, stuck edges, PLL comparisons and practice. Notes are independently written, and some recognition prompts are calculated from the current diagram. User edits take precedence over generated defaults.
- Paint yellow-only OLL diagrams; paint PLL/F2L stickers with the six standard cube colors, swap whole edges or corners, and rotate the diagrams. OLL stays yellow-only; legacy palette data is retained but extra colors are no longer rendered.
- Add straight, curved or two-way arrows, undo/redo diagram changes, show sticker labels, and focus the F2L target pair on a rotatable 3D cube. The old move lab is removed.
- Customize F2L piece orientation with edge flips and corner twists; choose any of the four pairs to highlight. Edit arrow endpoints, colors, curve and direction, and save everything with undo/redo support. Sticker addresses, pair focus and colors carry into PDF exports.
- Follow the dedicated two-look classroom: 9 OLL algorithms (2 edge + 7 corner), 6 PLL algorithms (2 corner + 4 edge), dot handling, skips, AUF, linked case editing, shared learned status, and downloadable case/lesson guides. Both sets are also library filters.
- Learn with 23 verified CubeHead videos from Cube Academy, covering the first solve, notation, finger tricks, cross, F2L, two-look and full OLL/PLL. Chapter buttons seek directly to explanations; related-video choices extend each lesson. Roux lessons link their first/second block, CMLL and LSE tutorials, and ZBLL cases link to a dedicated explainer.
- Browse CubeHead’s full public video library from the CubeHead videos section: the channel’s uploads playlist (including Shorts) and all 15 public playlists are embedded alongside direct links to the full F2L, OLL and PLL tutorials. YouTube controls playback eligibility; private and members-only content is not copied or unlocked.
- Watch embedded video tutorials and playlists in every lesson and case; replace the video, choose a timestamp, edit the tutorial text, or hide it. YouTube controls captions and playback speed. Creator restrictions can prevent embedding, so every player includes a watch-on-YouTube link.
- Edit built-in lessons and method descriptions, create your own lessons, and restore the original content when needed.
- Search cases by name, group or moves; mark them learned or save favorites.
- Save any valid move sequence, use alternatives, check it against the current diagram, generate a fresh diagram from its inverse, and copy the inverse setup for practice. Manual study diagrams can describe impossible cube states; the checker reports whether the selected solving goal is met. View rotation does not transform the algorithm.
- Edit built-in case names, groups and recognition notes; create, edit and delete custom F2L, OLL, PLL or general practice cases. Case diagrams are generated from the inverse of the solving algorithm.
- Paint all 48 movable stickers directly on a rotatable 3D cube using six color swatches. Face shortcuts expose the back and bottom, centers stay fixed, and live validation explains incomplete colors, wrong counts, flipped edges, twisted corners, duplicated pieces and parity errors. A worker finds and independently verifies a solution of at most 20 face turns (a half turn counts as one); difficult states can take longer. Cancel anytime. Follow animated 3D turns, step backward, copy notation or export the starting cube and solution PDF. Edit colors returns to the original input; color drafts save locally.
- Generate an exactly 20-move practice scramble, load its legal state into the painter, and copy its notation. Undo restores the previous input. The current scramble and colors survive a reload. Practice scrambles are random move sequences, not official competition random-state scrambles.
- Download algorithm books with your diagrams, colors and arrows; export an individual case with its tutorial, notes and video URL; download edited learning guides or a generated solution as PDF.
- Carry named move groups and regrip flags into algorithm PDFs. Individual case exports also include marking notes and complete personalized teaching boxes, with page breaks for long content.

Progress, lesson and method edits, guide titles and section notes, practice plans, personal diagrams, arrows, videos, cases and algorithm choices are stored in `localStorage` on the current browser/device. Clearing browser data removes these personal changes. A signed-in Cubeflow user can publish reference case algorithms, diagrams and creator links to the cloud; everyone sees those published changes unless they have a personal override on their device. The original PDF copies remain intact. The guided solver produces a compact computer-generated solution; the Beginner lessons teach a repeatable human method.

Run `npm run test:solver` to verify legal and impossible states, the 20-move limit including superflip, continuation of difficult searches, all 18 face-turn animations at eight viewpoints, and access to all 54 stickers.

After building, run `npm run test:solver-browser` to check direct 3D painting, fixed centers, keyboard and touch input, drag safety, live color validation, scramble generation and persistence, Undo, search cancellation, playback, PDF export, and mobile layout. It starts a preview on port 4175; pass a deployed URL to check production.

## Case verification

Run `npm run test:guides` to verify all 155 cases are indexed, PDF page mappings, the 310 F2L starting-angle decompositions, camera defaults, keyhole markers, PLL probabilities and practice-plan coverage. After a build, `npm run test:guides-browser` checks the local PDF readers, editable F2L angles and view restoration, saved titles/notes/plans, and mobile layout. It uses port 4176, or accepts a deployed URL.

Run `npm run test:annotations` to verify that annotation rendering preserves all 487 catalog sequences and that every case has valid teaching boxes. After a build, `npm run test:annotations-browser` checks range editing, bold/regrip markings, slot annotations, box editing, persistence, PDF download and mobile layout on port 4178 (or a supplied deployed URL). Existing saved cases without annotation fields remain valid.

Run `npm run test:diagrams` to verify all 155 reference setups, 119 legacy inverse algorithms, four-way geometry, sticker mappings and whole-piece swaps. The same command verifies the two-look procedure against all 216 last-layer orientation states and all 288 oriented last-layer permutations, including dot handling, skips, corner recognition and AUF. `npm run generate:f2l` explores 150 pair configurations and generates 41 distinct unsolved cases modulo U turns. It verifies the cross and other three slots stay solved. F2L numbering follows Cubeflow’s trigger-depth order; these intuitive solutions are not necessarily move-optimal.

## Project structure

- `app/app.vue` — app shell, lessons, library, collection and local persistence.
- `app/components/CaseStudio.vue` and `CaseDiagram.vue` — editable diagrams and personal case notebook.
- `app/components/GuideLibrary.vue`, `GuideReader.vue`, `CmsPanel.vue` and `app/data/guide-index.ts` — backed-up guide PDFs, section navigation, browser CMS, and editable study notes.
- `app/components/AlgorithmNotation.vue`, `AlgorithmMarkEditor.vue`, `StudyBoxes.vue`, `app/lib/algorithm-markings.js` and `app/data/study-boxes.ts` — functional trigger annotations and editable teaching boxes.
- `app/components/TutorialVideo.vue` — lazy-loaded, privacy-enhanced YouTube player.
- `app/components/SolverPanel.vue` — manual sticker entry and animated solution playback.
- `app/data/lessons.ts` and `app/data/method-lessons.ts` — authored method tracks and lesson content.
- `app/data/cases.json` and `app/data/f2l-cases.json` — verified case catalogs.
- `app/data/f2l-lessons.ts` — extended F2L teaching sequence.
- `app/data/two-look.ts` and `app/components/TwoLookCourse.vue` — two-look curriculum, recognition cues and classroom.
- `app/utils/videos.ts` — credited video catalog, verified chapters and personalized video selection.
- `app/lib/diagram.js` — face geometry, rotations and complete piece swapping.
- `app/lib/cube-model.js` — sticker model used for diagrams and algorithm checks.
- `app/workers/solver.worker.ts` — Vite-bundled on-device solver; `app/lib/solver-state.js` validates legal states.
- `app/components/Cube3D.vue` and `app/lib/cube-3d.js` — shared 3D projection, orbit controls, face turns and PDF geometry.
- `app/utils/pdf.ts` — browser PDF generation.
- `scripts/` — source data, generation scripts, MIT notices and smoke test.

See [CREDITS.md](CREDITS.md) for third-party data and solver attribution.

## Reference editions

The ZZ method reference includes all 472 non-PLL cases from SpeedCubeDB's seven
ZBLL families, with each source setup rendered as a top-view diagram and all
1,804 listed algorithm choices. The existing 21 PLL cases complete the 493-case
ZBLL set. `npm run test:zbll` checks every setup, diagram state and algorithm.
The protected edited print PDF appends these ZBLL cases after the original
F2L/OLL/PLL pages and current CMS edit details. To build a local PDF preview,
run `python scripts/build-print-pdf.py` and then
`node scripts/build-edited-zbll-pdf.mjs`.

The library follows the user-selected Cube Academy Free F2L (77 cases, including 36 wrong-slot cases), CubeHead Full OLL (57), and CubeHead PLL (21) guides. It includes 310 editable F2L slot solutions, explicit practice setups, final PLL AUF, compact yellow OLL diagrams, and masked 3D F2L diagrams. The native diagrams, interface, and study prose are original. Complete source pages are stored in `public/reference/` as viewable backups with their original credits. The original PDF pages stay unchanged; CMS edits update the companion case cards sitewide. The reference catalog is regenerated with `npm run generate:references`. Stable IDs preserve existing personalizations. Printed alternatives that fail the setup checker are visibly flagged; every default solution is verified. Old saved diagrams remain intact until the user restores the guide defaults or angle.
