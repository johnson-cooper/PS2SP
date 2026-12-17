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
  lastCommit: '2026-12-16T01:11:15Z'
latestRelease:
  tag: core-20261216-991477fdfb
  name: 'ARMSX2 libretro core, 991477fdfb'
  publishedAt: '2026-12-16T01:11:16Z'
  url: 'https://github.com/RompEmu/ARMSX2/releases/tag/core-20261216-991477fdfb'
activity:
  lastSynchronized: '2026-12-17T09:51:01.511Z'
automation:
  sync: true
  github:
    repoEtag: W/"1b951c0d0d6d55af72e16c39787b7c1216880e4798d73a6c3a2b63bc12e10240"
    releasesEtag: W/"bd9c3522506fa9449f1e05aaf4bdeb6ea38b41127ee04ce2c53f43356d536034"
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
