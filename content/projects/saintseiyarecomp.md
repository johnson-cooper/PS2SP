---
name: SaintSeiyaRecomp
slug: saintseiyarecomp
summary: >-
  Decompilação matching de Saint Seiya: The Hades (PS2, Europa, SLES-54162), com
  o objetivo de um port nativo para PC no modelo do Tenkaichi3Decomp.
categories:
  - preservation
  - development
tags:
  - auto-discovered
features: []
authors: []
license: MIT
homepage: 'https://sidequest-lab.dev/projetos/saint-seiya-port'
source:
  provider: github
  repository: matpdev/SaintSeiyaRecomp
  repositoryId: '1419127225'
repository:
  archived: false
  defaultBranch: master
  stars: 39
  forks: 3
  lastCommit: '2026-11-26T20:21:24Z'
latestRelease:
  tag: v0.2.12
  name: 'Saint Seiya: The Hades PC port v0.2.12'
  publishedAt: '2026-11-26T20:21:30Z'
  url: 'https://github.com/matpdev/SaintSeiyaRecomp/releases/tag/v0.2.12'
activity:
  lastSynchronized: '2026-12-15T05:11:01.142Z'
automation:
  sync: true
  github:
    repoEtag: W/"d59da35e367088d91ab0caa0109e77da96a877a0524ba589cb43797b8341ee15"
    releasesEtag: W/"ff40706c319506ca9e9ee2f47d03641b46fe25e0f2b8b3801d8dcc161719bd4e"
discovery:
  method: 'incremental:ps2 in:name,description'
  confidence: 100
  evidence:
    - PS2-specific topic
    - repository description explicitly identifies PS2
    - README contains PS2 development/toolchain evidence
  maturity: active-unreleased
verified: false
featured: false
hidden: false
---
Automatically discovered by PS2SP. Relevance evidence is recorded in frontmatter; human curation can expand this entry without disabling automated repository metadata synchronization.
