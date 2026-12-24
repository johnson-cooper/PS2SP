---
name: Yadokari
slug: yadokari-berlint-hub
summary: Nintendo Switch Port of ARMSX2
categories:
  - emulators
tags:
  - auto-discovered
  - fork
features: []
authors: []
license: GPL-3.0
homepage: 'https://armsx2.net/'
source:
  provider: github
  repository: berlint-hub/Yadokari
  repositoryId: '1441156762'
repository:
  archived: false
  defaultBranch: master
  stars: 0
  forks: 0
  lastCommit: '2026-12-08T13:35:03Z'
latestRelease:
  tag: nightly-ccr-58e2fb45-44q4qa
  name: Switch build (ccr-58e2fb45-44q4qa)
  publishedAt: '2026-11-25T06:21:28Z'
  url: >-
    https://github.com/berlint-hub/Yadokari/releases/tag/nightly-ccr-58e2fb45-44q4qa
activity:
  lastSynchronized: '2026-12-24T02:43:07.220Z'
automation:
  sync: true
  github:
    repoEtag: W/"27232bc599b737c2c56a8fdf7b27f095f104e8fd21ed0a328b52194914e27114"
    releasesEtag: W/"b7ce4f8e01774a1cf8c197c1a7923244ecd103ff75c2bd98892072a743c314da"
discovery:
  method: 'fork-network:PalindromicBreadLoaf/ARMSX2-NX'
  confidence: 95
  evidence:
    - README explicitly mentions PlayStation 2
    - published GitHub release present
    - GitHub fork of another repository
    - 'fork lineage traces to indexed PS2 project: PCSX2/pcsx2'
  maturity: prerelease-only
verified: false
featured: false
hidden: false
relationships:
  forkOf: PalindromicBreadLoaf/Yadokari
  source: PCSX2/pcsx2
---
Automatically discovered by PS2SP. Relevance evidence is recorded in frontmatter; human curation can expand this entry without disabling automated repository metadata synchronization.
