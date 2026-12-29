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
  lastSynchronized: '2026-12-29T23:39:28.447Z'
automation:
  sync: true
  github:
    repoEtag: W/"aaefc54d81daa5c4859537b37b6f80f10ccfd04034786f3722cfd660a7fc70ca"
    releasesEtag: '"2cbea31fcb641219b8d2cd4c96892fd38dc632888f42611ee24852efed114299"'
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
