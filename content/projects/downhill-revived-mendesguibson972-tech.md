---
name: downhill-revived
slug: downhill-revived-mendesguibson972-tech
summary: >-
  A PC port of Downhill Domination (PS2), built on a matching decompilation.
  Bring your own disc.
categories:
  - preservation
  - development
  - ports
tags:
  - auto-discovered
  - fork
features: []
authors: []
license: GPL-3.0
homepage: 'https://downhill-revived.pages.dev'
source:
  provider: github
  repository: mendesguibson972-tech/downhill-revived
  repositoryId: '1503131354'
repository:
  archived: false
  defaultBranch: switch-png
  stars: 0
  forks: 0
  lastCommit: '2026-12-20T08:42:11Z'
latestRelease:
  tag: null
  name: null
  publishedAt: null
  url: null
activity:
  lastSynchronized: '2026-12-27T23:54:20.716Z'
automation:
  sync: true
  github:
    repoEtag: W/"cfffd294999a68bb830684d8e415cbbc34467a75e0794ea928193e47211e0452"
    releasesEtag: '"078b0dc045a284c9b669dbf05d7dc7d25beb744055b6776faee70eb69c69a66c"'
discovery:
  method: 'incremental:ps2 in:name,description'
  confidence: 100
  evidence:
    - repository description explicitly identifies PS2
    - README explicitly mentions PlayStation 2
    - README contains PS2 development/toolchain evidence
    - GitHub fork of another repository
    - 'fork lineage traces to indexed PS2 project: skuza-oss/downhill-revived'
  maturity: active-unreleased
verified: false
featured: false
hidden: false
relationships:
  forkOf: marmota94/downhill-revived
  source: skuza-oss/downhill-revived
---
Automatically discovered by PS2SP. Relevance evidence is recorded in frontmatter; human curation can expand this entry without disabling automated repository metadata synchronization.
