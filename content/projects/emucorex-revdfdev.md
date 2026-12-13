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
  lastCommit: '2026-12-05T16:19:20Z'
latestRelease:
  tag: null
  name: null
  publishedAt: null
  url: null
activity:
  lastSynchronized: '2026-12-13T17:43:17.209Z'
automation:
  sync: true
  github:
    repoEtag: W/"1591d696d90e92aca52a8442a80c8e6fb95c37182cfabd451a665a82ed2b67bd"
    releasesEtag: '"472070cd17a2ba0041d69b6a8427d98beb6a406f08123aef6e1f68ab5645477c"'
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
