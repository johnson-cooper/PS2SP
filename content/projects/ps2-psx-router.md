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
  lastSynchronized: '2026-12-07T08:14:26.772Z'
automation:
  sync: true
  github:
    repoEtag: W/"38eec08316efb0dc0ec7cb70817e810daafe85b96f2ca0a2f320238aff34ef64"
    releasesEtag: W/"27e4cd2a2426f2515297832edd12b90c2ec06ff0a3740b76737632d5538bf8bf"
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
