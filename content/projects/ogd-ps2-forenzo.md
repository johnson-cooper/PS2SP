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
  lastCommit: '2026-12-08T12:54:16Z'
latestRelease:
  tag: null
  name: null
  publishedAt: null
  url: null
activity:
  lastSynchronized: '2026-12-19T22:10:39.252Z'
automation:
  sync: true
  github:
    repoEtag: W/"c0163e99aac4ffcf3a1cd342346bc217805b4fe4b2c637991e948598a0464a01"
    releasesEtag: '"caf87fb31229cb4298723ff9df0c32f6550ce64f667f86baa176658957deb673"'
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
