---
name: ps2-psx-router
slug: ps2-psx-router
summary: >-
  Tiny PS2 ELF that detects retail PS2 vs PSX (DESR) and launches a per-console
  app. Made for PS2BBL + MMCE (sd2psx) setups.
categories:
  - boot-tools
  - hardware
tags:
  - auto-discovered
features: []
authors: []
license: MIT
homepage: null
source:
  provider: github
  repository: joarley/ps2-psx-router
  repositoryId: '1483117927'
repository:
  archived: false
  defaultBranch: main
  stars: 0
  forks: 0
  lastCommit: '2026-12-04T06:30:10Z'
latestRelease:
  tag: v0.1.0
  name: v0.1.0
  publishedAt: '2026-12-04T06:30:34Z'
  url: 'https://github.com/joarley/ps2-psx-router/releases/tag/v0.1.0'
activity:
  lastSynchronized: '2026-12-21T08:57:08.485Z'
automation:
  sync: true
  github:
    repoEtag: W/"556063323b2e828580582b3c1b9b9f27a24705264258aa5eed270873809366e7"
    releasesEtag: W/"79ff386ef2d94a7798ee8189e9c27c73e18e5a0acf56c1b44d29fc119b82b2b5"
discovery:
  method: 'incremental:ps2 in:name,description'
  confidence: 100
  evidence:
    - PS2-specific topic
    - repository name explicitly identifies PS2
    - repository description explicitly identifies PS2
    - published GitHub release present
    - release metadata identifies PS2
    - release contains a PS2-style ELF asset
  maturity: prerelease-only
verified: false
featured: false
hidden: false
---
Automatically discovered by PS2SP. Relevance evidence is recorded in frontmatter; human curation can expand this entry without disabling automated repository metadata synchronization.
