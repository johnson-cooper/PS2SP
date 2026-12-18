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
  lastSynchronized: '2026-12-18T22:49:48.647Z'
automation:
  sync: true
  github:
    repoEtag: W/"519fdeeb062efe276d6513c7efd7982d301d5e0268f4493b66aa3a0de76a2a68"
    releasesEtag: '"6fc97fdd7f92b205c077d55dafa64cec99cd84d430a73d2e5d830ba519230c87"'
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
