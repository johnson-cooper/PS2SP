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
  lastSynchronized: '2026-12-11T03:30:26.176Z'
automation:
  sync: true
  github:
    repoEtag: W/"2cb17357ed12c4494c15568219cc815822adbd73cb1be6b111b8c77945b992e9"
    releasesEtag: W/"debbc4ec1fc057dac7b97aed5b5c97d41583924a9a82b9e3bb199a815a0b0f5d"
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
