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
  lastCommit: '2026-12-07T06:21:33Z'
latestRelease:
  tag: null
  name: null
  publishedAt: null
  url: null
activity:
  lastSynchronized: '2026-12-07T08:57:59.144Z'
automation:
  sync: true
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
