---
name: linux
slug: linux-aishou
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
  repository: Aishou/linux
  repositoryId: '1136443682'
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
  lastSynchronized: '2026-12-28T17:50:43.248Z'
automation:
  sync: true
  github:
    repoEtag: W/"978a21699e19d9916d3b0b5d5a08f3fa207fa02e697ec686d02b3699affc33fa"
    releasesEtag: '"b4f2166474be8a6a54e3dc2a08cbb99c0ee02efa4411839adcaef8aeecf23849"'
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
