---
name: fallout1-ce-ps2
slug: fallout1-ce-ps2
summary: >-
  Native Fallout 1 port for the Sony PlayStation 2 (Emotion Engine / GS).
  Unofficial open-source engine reimplementation based on fallout1-ce.
categories:
  - ports
tags:
  - auto-discovered
features: []
authors: []
license: null
homepage: 'https://github.com/Nicolasalucin/fallout1-ce-ps2/releases/tag/ps2-v1.0.0-rc1'
source:
  provider: github
  repository: Nicolasalucin/fallout1-ce-ps2
  repositoryId: '1424022767'
repository:
  archived: false
  defaultBranch: ps2
  stars: 3
  forks: 1
  lastCommit: '2026-10-22T16:32:03Z'
latestRelease:
  tag: v1.0.2-ps2
  name: Fallout PS2 v1.0.2 — hardware boot hardening
  publishedAt: '2026-10-22T15:48:24Z'
  url: 'https://github.com/Nicolasalucin/fallout1-ce-ps2/releases/tag/v1.0.2-ps2'
activity:
  lastSynchronized: '2026-11-29T08:48:04.809Z'
automation:
  sync: true
  github:
    repoEtag: W/"4a7cd3f4773327e891491eb67fdc1ef7dcd7999b5f7617b88f85bfb4afc2e540"
    releasesEtag: W/"687b30cba9870c513fbc5f61649e3e8c2ff26633837bb66cba9b2d2609ae0304"
discovery:
  method: 'incremental:ps2 in:name,description'
  confidence: 100
  evidence:
    - repository name explicitly identifies PS2
    - repository description explicitly identifies PS2
    - published GitHub release present
    - release metadata identifies PS2
    - release contains a PS2-style ELF asset
  maturity: prerelease-only
verified: false
featured: false
hidden: false
---
Automatically discovered by PS2SP. Relevance evidence is recorded in frontmatter; human curation can expand this entry without disabling automated repository metadata synchronization.
