---
name: ps2recomp-yugioh-capsule-monster-coliseum
slug: ps2recomp-yugioh-capsule-monster-coliseum-jonaslouras
summary: >-
  WIP PC port of Yu-Gi-Oh! Capsule Monster Coliseum (PS2, PAL) via PS2Recomp
  static recompilation. Boots + menus work, ~47/60 fps. Help wanted: speed (GPU
  backend/VU1), play-testing, audio, widescreen. No game data included.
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
  repository: jonaslouras/ps2recomp-yugioh-capsule-monster-coliseum
  repositoryId: '1437103027'
repository:
  archived: false
  defaultBranch: cmc-port
  stars: 1
  forks: 0
  lastCommit: '2026-11-29T08:05:27Z'
latestRelease:
  tag: v1.0.0
  name: v1.0.0
  publishedAt: '2026-11-29T08:05:27Z'
  url: >-
    https://github.com/jonaslouras/ps2recomp-yugioh-capsule-monster-coliseum/releases/tag/v1.0.0
activity:
  lastSynchronized: '2026-12-26T03:02:42.695Z'
automation:
  sync: true
  github:
    repoEtag: W/"5a0da694416f5cb5abad9add223195bae21a0dac147ca7df0cf0cce19da2d691"
    releasesEtag: W/"f990ff8e6cfa592d4d97f3422c8078486d4c2b13c16ee3fc9fa5ee9e1d280f25"
discovery:
  method: 'incremental:ps2 in:name,description'
  confidence: 100
  evidence:
    - PS2-specific topic
    - repository description explicitly identifies PS2
    - GitHub fork of another repository
    - 'fork lineage traces to indexed PS2 project: ran-j/PS2Recomp'
  maturity: active-wip
verified: false
featured: false
hidden: false
relationships:
  forkOf: ran-j/PS2Recomp
  source: ran-j/PS2Recomp
---
Automatically discovered by PS2SP. Relevance evidence is recorded in frontmatter; human curation can expand this entry without disabling automated repository metadata synchronization.
