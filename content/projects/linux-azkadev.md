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
  lastSynchronized: '2026-12-22T21:59:24.801Z'
automation:
  sync: true
  github:
    repoEtag: W/"2f8f75087cf8781760a560d4bcd6c17a2e5af86977ad64829068d75e1f6dc783"
    releasesEtag: '"c584cde81704c05a7cdc174af31ce857ad5534f91baee0f5ad4ee0fa43a9bd95"'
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
