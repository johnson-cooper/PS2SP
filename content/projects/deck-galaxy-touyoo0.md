---
name: deck-galaxy
slug: deck-galaxy-touyoo0
summary: >-
  Rogue Galaxy (PS2) as a native Windows game: a static recompilation on
  PS2Recomp, built from your own disc.
categories:
  - preservation
  - development
tags:
  - auto-discovered
  - pending-promoted
  - prerelease-only
  - fork
features: []
authors: []
license: GPL-3.0
homepage: null
source:
  provider: github
  repository: touyoo0/deck-galaxy
  repositoryId: '1461878069'
repository:
  archived: false
  defaultBranch: main
  stars: 2
  forks: 0
  lastCommit: '2026-12-07T21:25:06Z'
latestRelease:
  tag: v0.15.4
  name: v0.15.4
  publishedAt: '2026-12-07T21:19:55Z'
  url: 'https://github.com/touyoo0/deck-galaxy/releases/tag/v0.15.4'
activity:
  lastSynchronized: '2026-12-07T21:54:36.089Z'
automation:
  sync: true
  github:
    repoEtag: W/"5c0900d08b349f25b6854506149abf59510825f0d64958b48d36ab081d3fd84e"
    releasesEtag: W/"c22b0ba723a01063c1b3a35d9e71a746ff7e9abbf5c9330d1139436100cdac3c"
discovery:
  method: 'incremental:ps2 in:name,description'
  confidence: 100
  evidence:
    - repository description explicitly identifies PS2
    - README explicitly mentions PlayStation 2
    - published GitHub release present
    - GitHub fork of another repository
    - >-
      fork lineage traces to indexed PS2 project:
      victor-takai/rogue-galaxy-recomp
  maturity: prerelease-only
verified: false
featured: false
hidden: false
relationships:
  forkOf: victor-takai/rogue-galaxy-recomp
  source: victor-takai/rogue-galaxy-recomp
---
Automatically discovered by PS2SP. Relevance evidence is recorded in frontmatter; human curation can expand this entry without disabling automated repository metadata synchronization.
