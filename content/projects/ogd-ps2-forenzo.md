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
  lastSynchronized: '2026-12-24T22:56:15.469Z'
automation:
  sync: true
  github:
    repoEtag: W/"41d150d995a06a4d3550a0ab4324060d9e5933e75db2fa8dfdac6c39bfbdfa7a"
    releasesEtag: '"2809be2c4ee3d6ad79254e4db5cc24cef2c23c8578b8d20fdaa4d9192e9d57f4"'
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
