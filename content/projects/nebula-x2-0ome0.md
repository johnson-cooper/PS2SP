---
name: nebula-x2
slug: nebula-x2-0ome0
summary: >-
  Nebula X2: tablet-first PS2 emulator for Android with on-device Thai AI
  translation (based on ARMSX2/PCSX2, GPL-3.0)
categories:
  - emulators
tags:
  - auto-discovered
  - fork
features: []
authors: []
license: GPL-3.0
homepage: 'https://nebula-x2.devdee-code.workers.dev'
source:
  provider: github
  repository: 0ome0/nebula-x2
  repositoryId: '1492382913'
repository:
  archived: false
  defaultBranch: nebula-x2
  stars: 0
  forks: 0
  lastCommit: '2026-12-12T05:31:36Z'
latestRelease:
  tag: null
  name: null
  publishedAt: null
  url: null
activity:
  lastSynchronized: '2026-12-15T05:08:58.178Z'
automation:
  sync: true
  github:
    repoEtag: W/"4a52f4fa2b6c9fb70a50989d6077b4813802b89e440a9b38d075f154cca0315d"
    releasesEtag: '"dfeb30135f84cd9fe4eab21bf28bcfed34a6cc07d0a2a1521f7423191c231c16"'
discovery:
  method: 'incremental:ps2 in:name,description'
  confidence: 100
  evidence:
    - repository description explicitly identifies PS2
    - README explicitly mentions PlayStation 2
    - GitHub fork of another repository
    - 'fork lineage traces to indexed PS2 project: PCSX2/pcsx2'
  maturity: active-unreleased
verified: false
featured: false
hidden: false
relationships:
  forkOf: ARMSX2/ARMSX2
  source: PCSX2/pcsx2
---
Automatically discovered by PS2SP. Relevance evidence is recorded in frontmatter; human curation can expand this entry without disabling automated repository metadata synchronization.
