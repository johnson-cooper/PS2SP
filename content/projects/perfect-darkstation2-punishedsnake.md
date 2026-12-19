---
name: perfect-darkstation2
slug: perfect-darkstation2-punishedsnake
summary: work in progress port of n64decomp/perfect_dark to PS2
categories:
  - ports
tags:
  - fork
  - auto-discovered
features: []
authors: []
license: MIT
homepage: null
source:
  provider: github
  repository: PunishedSnake/perfect-darkstation2
  repositoryId: '1345976910'
repository:
  archived: false
  defaultBranch: ps2
  stars: 1
  forks: 1
  lastCommit: '2026-11-15T21:43:27Z'
latestRelease:
  tag: tools-spu2bank-v1
  name: SPU2 sound bank tool (tools-spu2bank-v1)
  publishedAt: '2026-11-14T22:42:13Z'
  url: >-
    https://github.com/PunishedSnake/perfect-darkstation2/releases/tag/tools-spu2bank-v1
activity:
  lastSynchronized: '2026-12-19T22:11:14.320Z'
automation:
  sync: true
  github:
    repoEtag: W/"b1722c167f3e7c35ecc4d82546a5a7deb9dfc4d9cec80ec7da8f5ce6c776daba"
    releasesEtag: W/"3f1076d1ef0e7e7f041dd3ffe4d8e3bf04e327660bb2159fb3945d87b62e731c"
discovery:
  method: 'incremental:"ps2 port" in:name,description,readme'
  confidence: 100
  evidence:
    - repository description explicitly identifies PS2
    - README explicitly mentions PlayStation 2
    - README contains PS2 development/toolchain evidence
    - GitHub fork of another repository
  maturity: active-wip
verified: false
featured: false
hidden: false
relationships:
  forkOf: perfect-dark-pc-port/perfect_dark
  source: n64decomp/perfect_dark
---
Automatically discovered by PS2SP. Relevance evidence is recorded in frontmatter; human curation can expand this entry without disabling automated repository metadata synchronization.
