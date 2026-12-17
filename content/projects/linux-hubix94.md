---
name: linux
slug: linux-hubix94
summary: 'Linux 2.2, 2.6, 3.x, 4.x and 5.x kernels for the PlayStation 2.'
categories:
  - utilities
tags:
  - fork
  - auto-discovered
features: []
authors: []
license: null
homepage: null
source:
  provider: github
  repository: hubix94/linux
  repositoryId: '1358303512'
repository:
  archived: false
  defaultBranch: ps2-main
  stars: 1
  forks: 0
  lastCommit: '2026-09-07T10:37:11Z'
latestRelease:
  tag: null
  name: null
  publishedAt: null
  url: null
activity:
  lastSynchronized: '2026-12-17T16:36:00.016Z'
automation:
  sync: true
  github:
    repoEtag: W/"d6835dd358107e44c81c27787eb9a60a23f4d25ec4cb8b5420459268e9eee08e"
    releasesEtag: '"0c048bff96b3808dd4c188c3ffe0e19e4e167854726b720bbe9d69508624bf5d"'
discovery:
  method: 'fork-network:frno7/linux'
  confidence: 100
  evidence:
    - repository description explicitly identifies PS2
    - README explicitly mentions PlayStation 2
    - GitHub fork of another repository
    - 'fork lineage traces to indexed PS2 project: torvalds/linux'
  maturity: active-unreleased
verified: false
featured: false
hidden: false
relationships:
  forkOf: frno7/linux
  source: torvalds/linux
---
Automatically discovered by PS2SP. Relevance evidence is recorded in frontmatter; human curation can expand this entry without disabling automated repository metadata synchronization.
