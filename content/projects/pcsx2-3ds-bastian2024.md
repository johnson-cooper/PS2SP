---
name: pcsx2-3ds
slug: pcsx2-3ds-bastian2024
summary: ClownStation - The PlayStation 2 Emulator for (New) Nintendo 3DS systems
categories:
  - emulators
tags:
  - auto-discovered
  - fork
features: []
authors: []
license: GPL-3.0
homepage: 'https://discord.gg/HVJ2VXCVk3'
source:
  provider: github
  repository: Bastian2024/pcsx2-3ds
  repositoryId: '1192147988'
repository:
  archived: false
  defaultBranch: master
  stars: 4
  forks: 0
  lastCommit: '2026-10-14T23:23:37Z'
latestRelease:
  tag: Pineapple
  name: 0.0.07 - The last of the 0.0.0x series
  publishedAt: '2026-07-20T18:53:53Z'
  url: 'https://github.com/Bastian2024/pcsx2-3ds/releases/tag/Pineapple'
activity:
  lastSynchronized: '2026-12-15T05:09:24.990Z'
automation:
  sync: true
  github:
    repoEtag: W/"e315b1236379a4261800ec00b5df19bf9584d97de1e67d9725dc1c03b8e81cac"
    releasesEtag: W/"974bcbe988a02c11bea97556a4e59141f15442cab88e90a16db85a04e759789d"
discovery:
  method: 'incremental:"PlayStation 2" in:name,description,readme'
  confidence: 100
  evidence:
    - repository description explicitly identifies PS2
    - README explicitly mentions PlayStation 2
    - published GitHub release present
    - GitHub fork of another repository
    - 'fork lineage traces to indexed PS2 project: PCSX2/pcsx2'
  maturity: prerelease-only
verified: false
featured: false
hidden: false
relationships:
  forkOf: PCSX2/pcsx2
  source: PCSX2/pcsx2
---
Automatically discovered by PS2SP. Relevance evidence is recorded in frontmatter; human curation can expand this entry without disabling automated repository metadata synchronization.
