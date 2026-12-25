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
  lastSynchronized: '2026-12-25T22:57:10.796Z'
automation:
  sync: true
  github:
    repoEtag: W/"7527719bcdef2348f3daf0ea30e52ad7a4a577123a60af512678eeb6ec1a9609"
    releasesEtag: '"fe0a4442813a38bdf2664427981d6fca936a3f2bb9df82d881ba16e5d3aee62b"'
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
