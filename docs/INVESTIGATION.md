# Cube Academy V2 investigation

Date: 10 October 2026 (Australia/Adelaide)

## What was inspectable

- The supplied YouTube URL could not be fetched by the web tool. The available browser-control surface reported that no supported browser was connected, so the footage, captions, timestamps and responsive demonstrations were not observable.
- The official [Future of Cube Academy page](https://www.cube.academy/future) is readable and exposes four V2 screenshot links, but the image CDN returned cache-miss errors in this environment. The screenshots themselves could not be visually inspected.
- The public Cube Academy site and indexed pages were inspectable as structured page content. Confirmed public categories include tutorials, algorithm collections, a 3×3 buyer’s guide and the CFOP Pack.
- The pre-existing workspace was inspected. It already contained a substantial Nuxt 4 cubing studio with lessons, 155 F2L/OLL/PLL cases, diagrams, a solver, local persistence, PDFs and browser checks. This work was preserved at `/studio`.

## Confirmed pages and features

- Landing page with Tutorials, Algorithms, Buyer’s Guide and CFOP Pack entry points.
- Tutorial overview with Beginner, CFOP, Improve and All filters.
- Nine tutorial series: First Solve, Cube Notation, Finger Tricks, Beginner CFOP, Cross, F2L, Last Layer, How to Be Sub [x], and Speed Cubing Skills.
- Algorithm overview with Popular, Beginner, F2L, Last Layer and All filters.
- Six algorithm collections: Beginner, 2 Look OLL, 2 Look PLL, Intuitive F2L, Full OLL and Full PLL.
- Buyer’s guide featuring premium, value, budget and smart 3×3 recommendations.
- CFOP Pack overview split into Alg, Practice and Pro collections.

## Design characteristics and missing evidence

The public content uses short learning copy, prominent headings, overview cards, category filters, difficulty labels, item counts and direct start-learning actions. Structured extraction did not expose trustworthy computed CSS, exact fonts, animations or responsive screenshots. The implementation uses an original, tuneable token system rather than claiming pixel accuracy.

Missing evidence includes every V2-only screen, the video chronology and timestamps, exact desktop/mobile measurements and authoritative V2 assets. The smallest useful fidelity pack is 6–10 screenshots covering home, navigation, tutorial list/detail, algorithm list/detail and one mobile view. A timestamped transcript would resolve flow uncertainties.

## Architecture and assumptions

- Nuxt file-based routes under `app/pages`, a shared layout, reusable Academy components, typed local content and a local-storage progress composable.
- The existing advanced Cubeflow experience is preserved as a useful development studio, not claimed as a confirmed V2 screen.
- Publicly indexed Cube Academy information defines current scope. V2 fidelity remains unverified until video evidence is available.
