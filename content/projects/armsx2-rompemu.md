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
  lastCommit: '2026-12-04T05:54:52Z'
latestRelease:
  tag: core-20261204-78d4b5d9f9
  name: 'ARMSX2 libretro core, 78d4b5d9f9'
  publishedAt: '2026-12-04T05:54:53Z'
  url: 'https://github.com/RompEmu/ARMSX2/releases/tag/core-20261204-78d4b5d9f9'
activity:
  lastSynchronized: '2026-12-05T09:04:40.108Z'
automation:
  sync: true
  github:
    repoEtag: W/"9333467eb54b97b5c208578df1d94ac75ab7b4970210c4282470d9e7802cd4f2"
    releasesEtag: W/"2fef06480d66b77246168e40fa3eb98d62b31fd2542af301cb5c83d112619c92"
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
