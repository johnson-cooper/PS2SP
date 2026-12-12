---
name: orion-bios
slug: orion-bios
summary: >-
  Open-source replacement BIOS and boot ROMs for PS1, PS2, GBA, GB/GBC, Atari
  7800, Atari Lynx, Sega Master System and Famicom Disk System.
categories:
  - utilities
tags:
  - auto-discovered
features: []
authors: []
license: MIT
homepage: 'https://orion.frjoga.com'
source:
  provider: github
  repository: frjoga/orion-bios
  repositoryId: '1476793133'
repository:
  archived: false
  defaultBranch: main
  stars: 0
  forks: 1
  lastCommit: '2026-12-01T05:53:26Z'
latestRelease:
  tag: null
  name: null
  publishedAt: null
  url: null
activity:
  lastSynchronized: '2026-12-12T11:07:51.185Z'
automation:
  sync: true
  github:
    repoEtag: W/"5868cb68cfa949fc721d809eb6e8fd4f89533c95e0014f2ddb94f11e65e0e22a"
    releasesEtag: '"b32b59c80e66f9ea4cd08d889e754d5593b02d2ffd2a6fc6ae762278c46e3441"'
discovery:
  method: 'incremental:ps2sdk in:name,description,readme'
  confidence: 100
  evidence:
    - PS2-specific topic
    - repository description explicitly identifies PS2
    - README explicitly mentions PlayStation 2
    - README contains PS2 development/toolchain evidence
  maturity: active-wip
verified: false
featured: false
hidden: false
---
Automatically discovered by PS2SP. Relevance evidence is recorded in frontmatter; human curation can expand this entry without disabling automated repository metadata synchronization.
