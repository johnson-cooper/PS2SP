---
name: linuxPS2
slug: linuxps2-joaco05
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
  repository: joaco05/linuxPS2
  repositoryId: '739096064'
repository:
  archived: false
  defaultBranch: ps2-main
  stars: 8
  forks: 0
  lastCommit: '2024-01-06T02:03:09Z'
latestRelease:
  tag: ps2-main-packagentsc
  name: Linux kernel and initramfs archive package ntsc
  publishedAt: '2024-01-04T19:41:33Z'
  url: 'https://github.com/joaco05/linuxPS2/releases/tag/ps2-main-packagentsc'
activity:
  lastSynchronized: '2026-12-24T17:46:28.666Z'
automation:
  sync: true
  github:
    repoEtag: W/"2139e0b96da288532f1aabc2829128fd6eb35df7f6409ee74f5777792180a084"
    releasesEtag: W/"25863e7813bd763b81413b9222977d5bd831a37a2f8074a356619cc0618eadce"
discovery:
  method: 'fork-network:frno7/linux'
  confidence: 100
  evidence:
    - repository description explicitly identifies PS2
    - README explicitly mentions PlayStation 2
    - published GitHub release present
    - release metadata identifies PS2
    - GitHub fork of another repository
    - 'fork lineage traces to indexed PS2 project: torvalds/linux'
  maturity: released-legacy
verified: false
featured: false
hidden: false
relationships:
  forkOf: frno7/linux
  source: torvalds/linux
---
Automatically discovered by PS2SP. Relevance evidence is recorded in frontmatter; human curation can expand this entry without disabling automated repository metadata synchronization.
