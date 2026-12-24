---
name: NEXUS
slug: nexus-joparoxxx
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
  repository: joparoxxx/NEXUS
  repositoryId: '1497730996'
repository:
  archived: false
  defaultBranch: main
  stars: 0
  forks: 0
  lastCommit: '2026-12-20T13:08:43Z'
latestRelease:
  tag: null
  name: null
  publishedAt: null
  url: null
activity:
  lastSynchronized: '2026-12-24T10:25:15.144Z'
automation:
  sync: true
  github:
    repoEtag: W/"20156ad6ee51613284ae5ea46b8182d122f338a0440df6812be0cfe6dbe0ad89"
    releasesEtag: '"f279d0fef862c82adeb68ca1f94a760ecf2b17cb8477d558c38e1157cae363dc"'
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
