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
  forks: 0
  lastCommit: '2026-11-29T13:37:14Z'
latestRelease:
  tag: build-1292
  name: Launchstation Build 1292 (0efb383)
  publishedAt: '2026-11-29T13:37:14Z'
  url: 'https://github.com/Diegoprofeta/Launchstation/releases/tag/build-1292'
activity:
  lastSynchronized: '2026-12-03T13:26:26.127Z'
automation:
  sync: true
  github:
    repoEtag: W/"626ce096d911fb7f7e6df99ac004558ae1b77b218fa11baa22aa6d52012362ec"
    releasesEtag: W/"064377d0b8991101428323b136234a7c9a6639852f492e246fa0f4303602737e"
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
