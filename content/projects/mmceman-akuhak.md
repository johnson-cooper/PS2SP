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
  lastSynchronized: '2026-12-17T21:14:54.972Z'
automation:
  sync: true
  github:
    repoEtag: W/"5684c5910911c99f93be897ede5ef33cdb4d39f146dbfa46b0167fe3910b9048"
    releasesEtag: '"51d7ac6c2f3bb8667f2384660fc0fc9d74538847fa266aa94eff2fb3fba5474d"'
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
