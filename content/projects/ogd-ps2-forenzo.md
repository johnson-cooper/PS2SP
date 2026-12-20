---
name: OGD-PS2
slug: ogd-ps2-forenzo
summary: >-
  Turns a PS2 disc image into a native PC program by static recompilation;
  builds on ps2-web-recomp (MIT). Work in progress. Bring your own disc.
categories:
  - preservation
  - development
tags:
  - auto-discovered
  - fork
features: []
authors: []
license: MIT
homepage: null
source:
  provider: github
  repository: Forenzo/OGD-PS2
  repositoryId: '1483726291'
repository:
  archived: false
  defaultBranch: main
  stars: 0
  forks: 0
  lastCommit: '2026-12-20T16:22:10Z'
latestRelease:
  tag: null
  name: null
  publishedAt: null
  url: null
activity:
  lastSynchronized: '2026-12-20T22:25:57.927Z'
automation:
  sync: true
  github:
    repoEtag: W/"a15f9b0c1dd399338d87c1e7c66097d52685ec9ba608406fd1ffb13700d3a93f"
    releasesEtag: '"41bcbdf1352471f1261527b33cba33aa83de1d824451fb2206e528eefc95f7d4"'
discovery:
  method: 'incremental:ps2 in:name,description'
  confidence: 100
  evidence:
    - repository name explicitly identifies PS2
    - repository description explicitly identifies PS2
    - GitHub fork of another repository
    - 'fork lineage traces to indexed PS2 project: exoteric33/ps2-native-recomp'
  maturity: active-wip
verified: false
featured: false
hidden: false
relationships:
  forkOf: exoteric33/ps2-native-recomp
  source: exoteric33/ps2-native-recomp
---
Automatically discovered by PS2SP. Relevance evidence is recorded in frontmatter; human curation can expand this entry without disabling automated repository metadata synchronization.
