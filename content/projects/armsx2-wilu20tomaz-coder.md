---
name: ARMSX2
slug: armsx2-wilu20tomaz-coder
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
  repository: wilu20tomaz-coder/ARMSX2
  repositoryId: '1426269571'
repository:
  archived: false
  defaultBranch: master
  stars: 0
  forks: 0
  lastCommit: '2026-10-19T23:32:55Z'
latestRelease:
  tag: zodiaco-1
  name: ARMSX2 Zodíaco (build 1)
  publishedAt: '2026-10-19T23:32:55Z'
  url: 'https://github.com/wilu20tomaz-coder/ARMSX2/releases/tag/zodiaco-1'
activity:
  lastSynchronized: '2026-12-18T18:55:03.626Z'
automation:
  sync: true
  github:
    repoEtag: W/"6dc744eced3837318af935fa157974f5aa2927f468bd97cfd1e2b6bfd4945fd1"
    releasesEtag: W/"6617a38fe9e01387959fa0b5dd4bf1db0e33e4ca323b86d4ee02f4763c053096"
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
