---
name: ARMSX2
slug: armsx2-david-azyz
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
  repository: david-azyz/ARMSX2
  repositoryId: '1445937000'
repository:
  archived: false
  defaultBranch: master
  stars: 0
  forks: 0
  lastCommit: '2026-11-17T23:40:33Z'
latestRelease:
  tag: com.futebolmobile.ps2-v1.0.8-20261117-2340
  name: BombaPatch Controle Davizz - v1.0.8 (20261117-2340)
  publishedAt: '2026-11-17T23:40:33Z'
  url: >-
    https://github.com/david-azyz/ARMSX2/releases/tag/com.futebolmobile.ps2-v1.0.8-20261117-2340
activity:
  lastSynchronized: '2026-12-07T08:11:39.805Z'
automation:
  sync: true
  github:
    repoEtag: W/"8dcc3246bd3872275f6307149e3d4872a064a3508913351f9ec2a15233d117ef"
    releasesEtag: W/"6111365f7b603643101bbd01130d1249428b51949064d98fafe2110f72f1471a"
discovery:
  method: 'incremental:"PlayStation 2" in:name,description,readme'
  confidence: 100
  evidence:
    - repository description explicitly identifies PS2
    - README explicitly mentions PlayStation 2
    - published GitHub release present
    - release metadata identifies PS2
    - GitHub fork of another repository
    - 'fork lineage traces to indexed PS2 project: PCSX2/pcsx2'
  maturity: released-active
verified: false
featured: false
hidden: false
relationships:
  forkOf: kitakatashima/ARMSX2
  source: PCSX2/pcsx2
---
Automatically discovered by PS2SP. Relevance evidence is recorded in frontmatter; human curation can expand this entry without disabling automated repository metadata synchronization.
