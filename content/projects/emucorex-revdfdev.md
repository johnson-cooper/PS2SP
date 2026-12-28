---
name: EmuCoreX
slug: emucorex-revdfdev
summary: >-
  PlayStation 2 emulator for Android with a PCSX2-based core adapted by
  EmuCoreX, a modern game library, live overlay controls, and a handheld-focused
  experience.
categories:
  - emulators
tags:
  - auto-discovered
  - fork
features: []
authors: []
license: GPL-3.0
homepage: 'https://emucorex.web.app/'
source:
  provider: github
  repository: revdfdev/EmuCoreX
  repositoryId: '1481774956'
repository:
  archived: false
  defaultBranch: main
  stars: 1
  forks: 0
  lastCommit: '2026-12-23T09:29:00Z'
latestRelease:
  tag: null
  name: null
  publishedAt: null
  url: null
activity:
  lastSynchronized: '2026-12-28T17:50:03.564Z'
automation:
  sync: true
  github:
    repoEtag: W/"bb93530ed16be5ee33b1c6001f7f53e88a9ca3b1b395bcd7c86c4a60194c674a"
    releasesEtag: '"b4f2166474be8a6a54e3dc2a08cbb99c0ee02efa4411839adcaef8aeecf23849"'
discovery:
  method: 'incremental:"PlayStation 2" in:name,description,readme'
  confidence: 100
  evidence:
    - repository description explicitly identifies PS2
    - README explicitly mentions PlayStation 2
    - GitHub fork of another repository
    - 'fork lineage traces to indexed PS2 project: sashkinbro/EmuCoreX'
  maturity: active-unreleased
verified: false
featured: false
hidden: false
relationships:
  forkOf: sashkinbro/EmuCoreX
  source: sashkinbro/EmuCoreX
---
Automatically discovered by PS2SP. Relevance evidence is recorded in frontmatter; human curation can expand this entry without disabling automated repository metadata synchronization.
