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
  stars: 141
  forks: 20
  lastCommit: '2026-12-27T23:02:11Z'
latestRelease:
  tag: v0.24.2
  name: >-
    MHForever 0.24.2: mods and HD textures in Dos, damage numbers in Portable
    3rd
  publishedAt: '2026-12-27T23:02:12Z'
  url: 'https://github.com/Mango77x/MHForever/releases/tag/v0.24.2'
activity:
  lastSynchronized: '2026-12-27T23:55:02.644Z'
automation:
  sync: true
  github:
    repoEtag: W/"24f6122e0fbed3bf60b3654ce4ed59732d01aa98cf13561f41b1b8ca134afa76"
    releasesEtag: W/"4101bfe6e211971ee0d83ac5488e459d34805de834939df561d880ae413159e6"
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
