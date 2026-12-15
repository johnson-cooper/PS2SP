---
name: orion-bios
slug: orion-bios-xenocide21
summary: >-
  Open-source replacement BIOS and boot ROMs for PS1, PS2, GBA, GB/GBC, Atari
  7800, Atari Lynx, Sega Master System and Famicom Disk System.
categories:
  - utilities
tags:
  - auto-discovered
  - fork
features: []
authors: []
license: MIT
homepage: 'https://orion.frjoga.com'
source:
  provider: github
  repository: xenocide21/orion-bios
  repositoryId: '1486437692'
repository:
  archived: false
  defaultBranch: main
  stars: 0
  forks: 0
  lastCommit: '2026-12-08T07:00:48Z'
latestRelease:
  tag: null
  name: null
  publishedAt: null
  url: null
activity:
  lastSynchronized: '2026-12-15T05:09:21.802Z'
automation:
  sync: true
  github:
    repoEtag: W/"99ec0e2dafa238254cb29a2eac78528217cb15d19f606765a2d0b52dda831899"
    releasesEtag: '"dfeb30135f84cd9fe4eab21bf28bcfed34a6cc07d0a2a1521f7423191c231c16"'
discovery:
  method: 'incremental:ps2 in:name,description'
  confidence: 100
  evidence:
    - repository description explicitly identifies PS2
    - README explicitly mentions PlayStation 2
    - README contains PS2 development/toolchain evidence
    - GitHub fork of another repository
    - 'fork lineage traces to indexed PS2 project: frjoga/orion-bios'
  maturity: active-wip
verified: false
featured: false
hidden: false
relationships:
  forkOf: frjoga/orion-bios
  source: frjoga/orion-bios
---
Automatically discovered by PS2SP. Relevance evidence is recorded in frontmatter; human curation can expand this entry without disabling automated repository metadata synchronization.
