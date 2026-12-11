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
  lastSynchronized: '2026-12-11T03:28:34.716Z'
automation:
  sync: true
  github:
    repoEtag: W/"847c90850bba6b2b1c1ad8979ae46ed25b3edaee38eaf53cf1bb9dddbc3a39e1"
    releasesEtag: W/"37b474f7616610519e94ddcb074e980b75f07c57a8cef020f912d58d522c0a13"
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
