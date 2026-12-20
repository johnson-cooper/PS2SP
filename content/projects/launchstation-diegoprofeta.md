---
name: Launchstation
slug: launchstation-diegoprofeta
summary: >-
  A full dashboard for PS2 built ontop of wLaunchELF_R3Z and given extra device
  support, features, cloud saves, a GUI theme engine, and so much more!
categories:
  - themes
tags:
  - auto-discovered
  - fork
features: []
authors: []
license: null
homepage: 'https://nathanneurotic.github.io/Launchstation/'
source:
  provider: github
  repository: Diegoprofeta/Launchstation
  repositoryId: '1447513133'
repository:
  archived: false
  defaultBranch: master
  stars: 0
  forks: 3
  lastCommit: '2026-12-08T12:35:44Z'
latestRelease:
  tag: build-1333
  name: Launchstation Build 1333 (ba3a6aa)
  publishedAt: '2026-12-08T12:35:44Z'
  url: 'https://github.com/Diegoprofeta/Launchstation/releases/tag/build-1333'
activity:
  lastSynchronized: '2026-12-20T13:21:02.135Z'
automation:
  sync: true
  github:
    repoEtag: W/"e7de3bb2a9372e91f22864bee235cc2ffa272b41f5058ded777f5e40f57b45dd"
    releasesEtag: W/"7eb9ce0d28db05f3d2c65247a621b56c256824c946cdb59298aadc4303d12fa7"
discovery:
  method: 'incremental:ps2 in:name,description'
  confidence: 100
  evidence:
    - repository description explicitly identifies PS2
    - README explicitly mentions PlayStation 2
    - README contains PS2 development/toolchain evidence
    - README identifies PS2 homebrew
    - published GitHub release present
    - release contains a PS2-style ELF asset
    - GitHub fork of another repository
    - 'fork lineage traces to indexed PS2 project: NathanNeurotic/Launchstation'
  maturity: prerelease-only
verified: false
featured: false
hidden: false
relationships:
  forkOf: NathanNeurotic/Launchstation
  source: NathanNeurotic/Launchstation
---
Automatically discovered by PS2SP. Relevance evidence is recorded in frontmatter; human curation can expand this entry without disabling automated repository metadata synchronization.
