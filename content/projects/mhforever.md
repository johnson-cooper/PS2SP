---
name: MHForever
slug: mhforever
summary: >-
  Unofficial native ports of the classic Monster Hunter games for Windows, Linux
  and Android, via static recompilation. Freedom, Freedom 2, Freedom Unite and
  Portable 3rd (PSP), Dos (PS2), 4 Ultimate and 4G (3DS). No emulator. Bring
  your own copy.
categories:
  - emulators
  - preservation
  - development
tags:
  - auto-discovered
features: []
authors: []
license: GPL-3.0
homepage: 'https://mango77x.github.io/MHForever-site/'
source:
  provider: github
  repository: Mango77x/MHForever
  repositoryId: '1426205383'
repository:
  archived: false
  defaultBranch: main
  stars: 147
  forks: 20
  lastCommit: '2026-12-29T23:08:02Z'
latestRelease:
  tag: v0.25.0
  name: 'MHForever 0.25.0: Monster Hunter 3 Ultimate'
  publishedAt: '2026-12-28T15:31:21Z'
  url: 'https://github.com/Mango77x/MHForever/releases/tag/v0.25.0'
activity:
  lastSynchronized: '2026-12-29T23:40:24.843Z'
automation:
  sync: true
  github:
    repoEtag: W/"435aa4d6c6dd8e26348147e938f154c8ca61fb758efcda00b09534c3b7cf31de"
    releasesEtag: W/"c16cbf8826bce8548029b77d5b83a0ece1ecbc1c2562293eace289b7e26604d4"
discovery:
  method: 'incremental:ps2 in:name,description'
  confidence: 100
  evidence:
    - repository description explicitly identifies PS2
    - README explicitly mentions PlayStation 2
    - published GitHub release present
    - release metadata identifies PS2
  maturity: released-active
verified: false
featured: false
hidden: false
---
Automatically discovered by PS2SP. Relevance evidence is recorded in frontmatter; human curation can expand this entry without disabling automated repository metadata synchronization.
