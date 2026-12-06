---
name: downhill-revived
slug: downhill-revived
summary: >-
  A PC port of Downhill Domination (PS2), built on a matching decompilation.
  Bring your own disc.
categories:
  - preservation
  - development
  - ports
tags:
  - auto-discovered
features: []
authors: []
license: GPL-3.0
homepage: 'https://downhill-revived.pages.dev'
source:
  provider: github
  repository: skuza-oss/downhill-revived
  repositoryId: '1423433613'
repository:
  archived: false
  defaultBranch: main
  stars: 270
  forks: 42
  lastCommit: '2026-11-25T00:36:37Z'
latestRelease:
  tag: v0.8.13
  name: Downhill Revived 0.8.13
  publishedAt: '2026-11-25T00:36:53Z'
  url: 'https://github.com/skuza-oss/downhill-revived/releases/tag/v0.8.13'
activity:
  lastSynchronized: '2026-12-06T23:23:09.963Z'
automation:
  sync: true
  github:
    repoEtag: W/"d300f6479abe4cf43adcb4172e30eaaf690d7b94a9bb667f75de7bbf073ffacf"
    releasesEtag: W/"f69b4ea1507f6c6a3700ac991bd5c4a5efa22477ba6bda392fa06da4570e1cfb"
discovery:
  method: 'incremental:ps2 in:name,description'
  confidence: 100
  evidence:
    - repository description explicitly identifies PS2
    - README explicitly mentions PlayStation 2
    - README contains PS2 development/toolchain evidence
    - published GitHub release present
  maturity: released-active
verified: false
featured: false
hidden: false
---
Automatically discovered by PS2SP. Relevance evidence is recorded in frontmatter; human curation can expand this entry without disabling automated repository metadata synchronization.
