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
  lastSynchronized: '2026-12-22T08:56:50.164Z'
automation:
  sync: true
  github:
    repoEtag: W/"1d7b0b96c065f1553b335f8ac718877337c301934309d87acbcf0b8b04d29d0b"
    releasesEtag: W/"4e8b4c90ced58372c72e7885a16b3a5fb6b0f81ff229c67c71424bc201550c73"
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
