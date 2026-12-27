---
name: OPL
slug: opl-teag3
summary: >-
  A modern PlayStation 2 launcher based on Open PS2 Loader with a redesigned
  interface, visual improvements, cover art support, and enhanced browsing
  experience.
categories:
  - launchers
tags:
  - auto-discovered
  - fork
features: []
authors: []
license: AFL-3.0
homepage: null
source:
  provider: github
  repository: TEaG3/OPL
  repositoryId: '1468644889'
repository:
  archived: false
  defaultBranch: main
  stars: 1
  forks: 0
  lastCommit: '2026-12-09T08:48:56Z'
latestRelease:
  tag: v1.2.10-arabic-nuld-ui
  name: OPL 1.2.10 - Arabic NULD UI Edition
  publishedAt: '2026-12-03T13:49:20Z'
  url: 'https://github.com/TEaG3/OPL/releases/tag/v1.2.10-arabic-nuld-ui'
activity:
  lastSynchronized: '2026-12-27T19:49:39.017Z'
automation:
  sync: true
  github:
    repoEtag: W/"04707fae61d2ceeed054de6b9eb23dfb09a1c135fba4723042052f4205dcce25"
    releasesEtag: W/"e2160ccc7b7961412ef5f59dc1ff0fe60810c6cf631aebe36d03d2e8d9897b3d"
discovery:
  method: 'incremental:"ps2 port" in:name,description,readme'
  confidence: 100
  evidence:
    - repository description explicitly identifies PS2
    - README explicitly mentions PlayStation 2
    - published GitHub release present
    - release contains a PS2-style ELF asset
    - GitHub fork of another repository
    - 'fork lineage traces to indexed PS2 project: Irfanlesnar/PS2-Launcher'
  maturity: released-active
verified: false
featured: false
hidden: false
relationships:
  forkOf: Irfanlesnar/PS2-Launcher
  source: Irfanlesnar/PS2-Launcher
---
Automatically discovered by PS2SP. Relevance evidence is recorded in frontmatter; human curation can expand this entry without disabling automated repository metadata synchronization.
