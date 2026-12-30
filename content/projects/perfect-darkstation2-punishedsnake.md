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
  lastSynchronized: '2026-12-30T22:33:47.161Z'
automation:
  sync: true
  github:
    repoEtag: W/"0b7e8e3a694d5361aa10cabc10f54798408d7ec38a4cc626bd17796d533af371"
    releasesEtag: W/"619347d60c409d4e52ab098a521e19143a079fcdca82d64e7f420e65f4daf749"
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
