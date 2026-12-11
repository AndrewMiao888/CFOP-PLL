# Route inventory and implementation checklist

| Route | Purpose | Key interactions | Evidence | Status |
|---|---|---|---|---|
| `/` | Original Cubeflow landing and legacy studio | Search, learning studio navigation, solver | Existing workspace | Preserved |
| `/cubeacademy/` | Academy clone landing | Academy navigation, tutorials and collections | Project hosting target | Implemented and route-tested |
| `/cubeacademy/learn` | Tutorial catalogue | Category filters, search, empty state | Public site | Implemented |
| `/cubeacademy/learn/[slug]` | Nine tutorial series | Progress, copy moves, section navigation | Public site + connective copy | Implemented |
| `/cubeacademy/algorithms` | Algorithm catalogue | Category filters, search | Public site | Implemented |
| `/cubeacademy/algorithms/[slug]` | Six case collections | Search, copy, favourites, CubeHead OLL/PLL diagrams | Public site + verified local cases | Implemented |
| `/cubeacademy/buyers-guide` | 3×3 recommendations | Filters, saved selection, official link | Public site | Implemented |
| `/cubeacademy/cfop-pack` | Pack overview | Official pack CTA | Public site | Implemented |
| `/cubeacademy/studio` | Existing advanced cubing studio | Lessons, diagrams, solver and PDF tools | Existing workspace; not confirmed V2 | Preserved |
| `/cubeacademy/legal/[page]` | About, privacy and contact | Navigation and official link | Implementation need | Implemented |

## Remaining fidelity work

- [ ] Inspect the reference video when a working browser, transcript or screenshots are supplied.
- [ ] Attach each V2-only route and state to a screenshot or timestamp.
- [ ] Replace the tutorial player placeholder with verified public video URLs and chapters where permitted.
- [ ] Run screenshot comparisons at 390, 768, 1280 and 1440 px after references arrive.
