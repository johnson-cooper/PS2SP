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
  lastCommit: '2026-12-25T11:55:59Z'
latestRelease:
  tag: core-20261220-ff88da50d9
  name: 'ARMSX2 libretro core, ff88da50d9'
  publishedAt: '2026-12-20T10:45:14Z'
  url: 'https://github.com/RompEmu/ARMSX2/releases/tag/core-20261220-ff88da50d9'
activity:
  lastSynchronized: '2026-12-26T09:59:18.448Z'
automation:
  sync: true
  github:
    repoEtag: W/"2839c1545f9b264355d2ed0fbe8890eefeab7f426ecac4d10c2ac7dbaefa040e"
    releasesEtag: W/"2726e332efe5639649da5b00f5f0bbcb9b66f55f96c4cc377a2be1bf8eb4f822"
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
