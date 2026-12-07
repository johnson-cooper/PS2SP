---
name: rac5-sm-decomp
slug: rac5-sm-decomp-linkinito
summary: >-
  Matching decompilation workspace for Ratchet & Clank: Size Matters (PS2, USA
  SCUS-97615)
categories:
  - preservation
  - development
tags:
  - auto-discovered
  - fork
features: []
authors: []
license: GPL-3.0
homepage: 'https://openrac.dev/'
source:
  provider: github
  repository: Linkinito/rac5-sm-decomp
  repositoryId: '1455489016'
repository:
  archived: false
  defaultBranch: master
  stars: 0
  forks: 0
  lastCommit: '2026-12-06T23:22:45Z'
latestRelease:
  tag: null
  name: null
  publishedAt: null
  url: null
activity:
  lastSynchronized: '2026-12-07T08:15:14.599Z'
automation:
  sync: true
  github:
    repoEtag: W/"305a7ca1ffc296fa54a1343f8afeaca8e385fa0047861b2a095a02f2c227d658"
    releasesEtag: '"2d1c8583dbd21a1c51240bed167c3962c0f6fd1df8685e80e7fdbe52650eff9e"'
discovery:
  method: 'incremental:ps2 in:name,description'
  confidence: 100
  evidence:
    - repository description explicitly identifies PS2
    - README explicitly mentions PlayStation 2
    - GitHub fork of another repository
    - 'fork lineage traces to indexed PS2 project: OpenRAC/rac5-sm-decomp'
  maturity: active-unreleased
verified: false
featured: false
hidden: false
relationships:
  forkOf: OpenRAC/rac5-sm-decomp
  source: OpenRAC/rac5-sm-decomp
---
Automatically discovered by PS2SP. Relevance evidence is recorded in frontmatter; human curation can expand this entry without disabling automated repository metadata synchronization.
