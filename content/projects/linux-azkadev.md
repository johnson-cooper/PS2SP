---
name: linux
slug: linux-azkadev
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
  repository: azkadev/linux
  repositoryId: '1071593527'
repository:
  archived: false
  defaultBranch: ps2-main
  stars: 0
  forks: 0
  lastCommit: '2025-09-21T04:36:41Z'
latestRelease:
  tag: null
  name: null
  publishedAt: null
  url: null
activity:
  lastSynchronized: '2026-12-23T22:00:54.373Z'
automation:
  sync: true
  github:
    repoEtag: W/"9c2b25c6cfe189b1e7b9197d215626e960d20dcd8eb9cc8cdf8224df2d1c1afc"
    releasesEtag: '"24201bf24691c18402146b3a22bb4b0ee1b677cd39dd2c5c20b2f6cb01304a2f"'
discovery:
  method: 'fork-network:frno7/linux'
  confidence: 100
  evidence:
    - repository description explicitly identifies PS2
    - README explicitly mentions PlayStation 2
    - GitHub fork of another repository
    - 'fork lineage traces to indexed PS2 project: torvalds/linux'
  maturity: dormant-unreleased
verified: false
featured: false
hidden: false
relationships:
  forkOf: frno7/linux
  source: torvalds/linux
---
Automatically discovered by PS2SP. Relevance evidence is recorded in frontmatter; human curation can expand this entry without disabling automated repository metadata synchronization.
