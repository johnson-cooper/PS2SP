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
  stars: 2
  forks: 0
  lastCommit: '2026-12-09T19:00:34Z'
latestRelease:
  tag: core-20261209-93d7a820f2
  name: 'ARMSX2 libretro core, 93d7a820f2'
  publishedAt: '2026-12-09T19:00:35Z'
  url: 'https://github.com/RompEmu/ARMSX2/releases/tag/core-20261209-93d7a820f2'
activity:
  lastSynchronized: '2026-12-10T09:38:18.152Z'
automation:
  sync: true
  github:
    repoEtag: W/"4c3ce310f220ebe7803290f6cc0394a8d4277a228e70c7bace62100bd5088708"
    releasesEtag: W/"0fc88eaeb1bb96e915b10577b99530b778fd85d9921694167a1b88944c46ad74"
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
