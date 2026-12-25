---
name: ClassiCube-GC
slug: classicube-gc-nxs8739
summary: >-
  Custom Minecraft Classic / ClassiCube client written in C  from scratch
  (formerly ClassicalSharp in C#)  This fork focuses on improving the GC port.
categories:
  - games
  - ports
tags:
  - fork
  - auto-discovered
features: []
authors: []
license: null
homepage: null
source:
  provider: github
  repository: nxs8739/ClassiCube-GC
  repositoryId: '1484329957'
repository:
  archived: false
  defaultBranch: master
  stars: 0
  forks: 0
  lastCommit: '2026-12-05T16:48:05Z'
latestRelease:
  tag: v1.0.0
  name: ClassiCube-GC v1.0.0 — Initial Release
  publishedAt: '2026-12-05T06:02:17Z'
  url: 'https://github.com/nxs8739/ClassiCube-GC/releases/tag/v1.0.0'
activity:
  lastSynchronized: '2026-12-25T03:07:34.172Z'
automation:
  sync: true
  github:
    repoEtag: W/"70f5f45a9b39e99a7a4efd6a70dcd6ae91961553e7d3c77bd077dd11b9090322"
    releasesEtag: W/"6bff4fff1e6f63d3443580f73502c32cd692f3302f389d9f535580ac803cd1b0"
discovery:
  method: 'incremental:"ps2 port" in:name,description,readme'
  confidence: 100
  evidence:
    - README explicitly mentions PlayStation 2
    - README contains PS2 development/toolchain evidence
    - published GitHub release present
    - release contains a PS2-style ELF asset
    - GitHub fork of another repository
  maturity: released-active
verified: false
featured: false
hidden: false
relationships:
  forkOf: ClassiCube/ClassiCube
  source: ClassiCube/ClassiCube
---
Automatically discovered by PS2SP. Relevance evidence is recorded in frontmatter; human curation can expand this entry without disabling automated repository metadata synchronization.
