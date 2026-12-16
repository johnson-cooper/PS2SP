---
name: mmceman
slug: mmceman-akuhak
summary: PlayStation 2 software project discovered by PS2SP.
categories:
  - hardware
  - drivers
tags:
  - auto-discovered
  - fork
features: []
authors: []
license: MIT
homepage: null
source:
  provider: github
  repository: AKuHAK/mmceman
  repositoryId: '1452585851'
repository:
  archived: false
  defaultBranch: main
  stars: 0
  forks: 0
  lastCommit: '2026-12-15T17:54:58Z'
latestRelease:
  tag: null
  name: null
  publishedAt: null
  url: null
activity:
  lastSynchronized: '2026-12-16T21:45:41.800Z'
automation:
  sync: true
  github:
    repoEtag: W/"4f99a3f05ba518e7039df5397eafe758a82e91d199274ba5e476832615ef0148"
    releasesEtag: '"64741c5b818433a1ae419d200b8b0266ec2b424530a6df1b4bef8406d1284aa3"'
discovery:
  method: 'incremental:ps2sdk in:name,description,readme'
  confidence: 100
  evidence:
    - README explicitly mentions PlayStation 2
    - README contains PS2 development/toolchain evidence
    - GitHub fork of another repository
    - 'fork lineage traces to indexed PS2 project: ps2-mmce/mmceman'
  maturity: active-unreleased
verified: false
featured: false
hidden: false
relationships:
  forkOf: ps2-mmce/mmceman
  source: ps2-mmce/mmceman
---
Automatically discovered by PS2SP. Relevance evidence is recorded in frontmatter; human curation can expand this entry without disabling automated repository metadata synchronization.
