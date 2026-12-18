---
name: linux
slug: linux-akuhak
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
  repository: AKuHAK/linux
  repositoryId: '489981730'
repository:
  archived: false
  defaultBranch: ps2-main
  stars: 1
  forks: 0
  lastCommit: '2022-05-18T11:55:22Z'
latestRelease:
  tag: null
  name: null
  publishedAt: null
  url: null
activity:
  lastSynchronized: '2026-12-18T22:49:41.162Z'
automation:
  sync: true
  github:
    repoEtag: W/"84c5397f06f6399a6f7d751264bd7709d1d071f8c6d9d40000d78c2f5b409ccc"
    releasesEtag: '"6fc97fdd7f92b205c077d55dafa64cec99cd84d430a73d2e5d830ba519230c87"'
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
