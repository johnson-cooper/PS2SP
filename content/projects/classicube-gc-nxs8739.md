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
  lastSynchronized: '2026-12-26T03:00:47.300Z'
automation:
  sync: true
  github:
    repoEtag: W/"047c2aab2d05b79af92a76f7cbfa9d9ba6c601c7ba23f1086de2317762b386d0"
    releasesEtag: W/"a7c2e1b8f59b7958c852b9eb65d6dc7b17be720d85e3d99d79d1a2a61142136f"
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
