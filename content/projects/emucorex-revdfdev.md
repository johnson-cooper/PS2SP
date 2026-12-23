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
  lastSynchronized: '2026-12-23T17:17:57.523Z'
automation:
  sync: true
  github:
    repoEtag: W/"7dcc29e235e846d04ab5590046b96695351d468ffa214d7e62e7ddcf2f147861"
    releasesEtag: '"e14d145882049f477891a2f93974716338670f9cc71ddbb4804f376e3c9c9283"'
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
