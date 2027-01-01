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
  lastSynchronized: '2027-01-01T17:25:59.171Z'
automation:
  sync: true
  github:
    repoEtag: W/"109c3a4a9e3e7e968b0099f8565670252cad8b52dc68707e222bf2d191f83703"
    releasesEtag: '"1c8531d8e45b051e50290f98ddd56ae52554643653f16dd88bebe9849a459607"'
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
