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
  stars: 0
  forks: 0
  lastCommit: '2026-11-15T21:43:27Z'
latestRelease:
  tag: tools-spu2bank-v1
  name: SPU2 sound bank tool (tools-spu2bank-v1)
  publishedAt: '2026-11-14T22:42:13Z'
  url: >-
    https://github.com/PunishedSnake/perfect-darkstation2/releases/tag/tools-spu2bank-v1
activity:
  lastSynchronized: '2026-11-30T22:37:39.264Z'
automation:
  sync: true
  github:
    repoEtag: W/"a9094a4598f2cd2e1a47fed4891172b4ded736f02413ded097a3f375eee781fb"
    releasesEtag: W/"51d6e77665686bf8bb641a442b043d7d63e3bbe3c7e5dedd0044572b47f9fec4"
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
