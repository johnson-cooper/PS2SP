---
name: ARMSX2
slug: armsx2-rompemu
summary: ARMSX2 - The Playstation 2 Emulator for ARM64 Platforms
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
  repository: RompEmu/ARMSX2
  repositoryId: '1393659224'
repository:
  archived: false
  defaultBranch: romp
  stars: 1
  forks: 0
  lastCommit: '2026-12-22T12:24:27Z'
latestRelease:
  tag: core-20261220-ff88da50d9
  name: 'ARMSX2 libretro core, ff88da50d9'
  publishedAt: '2026-12-20T10:45:14Z'
  url: 'https://github.com/RompEmu/ARMSX2/releases/tag/core-20261220-ff88da50d9'
activity:
  lastSynchronized: '2026-12-23T09:59:49.110Z'
automation:
  sync: true
  github:
    repoEtag: W/"52eab780557fb54c4da3d78ab7bb95ee7579b89cc6862d51130ea9754b572993"
    releasesEtag: W/"f587a7336b801175b6198b7d968b6d068172086af72532ba9d2eedcd73189f82"
discovery:
  method: 'incremental:"PlayStation 2" in:name,description,readme'
  confidence: 100
  evidence:
    - repository description explicitly identifies PS2
    - README explicitly mentions PlayStation 2
    - published GitHub release present
    - GitHub fork of another repository
    - 'fork lineage traces to indexed PS2 project: PCSX2/pcsx2'
  maturity: released-active
verified: false
featured: false
hidden: false
relationships:
  forkOf: ARMSX2/ARMSX2
  source: PCSX2/pcsx2
---
Automatically discovered by PS2SP. Relevance evidence is recorded in frontmatter; human curation can expand this entry without disabling automated repository metadata synchronization.
