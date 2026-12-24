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
  lastSynchronized: '2026-12-24T17:46:28.047Z'
automation:
  sync: true
  github:
    repoEtag: W/"f49fe8bf0a69ef6e3c70a75c5e01f365ff1767f005cc4acf614508799cc80959"
    releasesEtag: '"dfa46df3adef3cb768667de4fef739be83772cd1479e28a847309631f88c6119"'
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
