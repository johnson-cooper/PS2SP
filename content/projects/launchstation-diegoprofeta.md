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
  lastSynchronized: '2026-12-18T13:53:53.823Z'
automation:
  sync: true
  github:
    repoEtag: W/"03c10ae3b81f8d0aa4e1f73bfa9f44cfe6150595cfc661ef489796a3a9ec914c"
    releasesEtag: W/"7bba7c4298d5bb857499af8efb42365d65350459d93ddcac8468bece9cbfdadc"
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
