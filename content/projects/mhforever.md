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
  stars: 134
  forks: 19
  lastCommit: '2026-12-23T17:30:19Z'
latestRelease:
  tag: v0.20.0
  name: >-
    MHForever 0.20.0: Dos, the first PS2 game, and damage numbers in Freedom
    Unite
  publishedAt: '2026-12-23T11:16:43Z'
  url: 'https://github.com/Mango77x/MHForever/releases/tag/v0.20.0'
activity:
  lastSynchronized: '2026-12-23T18:13:38.289Z'
automation:
  sync: true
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
