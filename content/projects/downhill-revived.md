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
  stars: 362
  forks: 49
  lastCommit: '2026-12-22T00:59:19Z'
latestRelease:
  tag: v0.9.0
  name: Downhill Revived 0.9.0
  publishedAt: '2026-12-22T00:59:49Z'
  url: 'https://github.com/skuza-oss/downhill-revived/releases/tag/v0.9.0'
activity:
  lastSynchronized: '2026-12-29T23:39:30.142Z'
automation:
  sync: true
  github:
    repoEtag: W/"e2b3fada5508d639ff2444edd84d862d4ccc8e7ab71aebe5ee980098eb6f0b17"
    releasesEtag: W/"70433f4afa7dfe0e79cca2a412778c4c0baa1c036a21237e423e3a21074d7fff"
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
