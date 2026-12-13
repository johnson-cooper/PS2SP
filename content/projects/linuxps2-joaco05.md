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
  lastSynchronized: '2026-12-13T17:43:52.595Z'
automation:
  sync: true
  github:
    repoEtag: W/"94ae47ef73c36d3ab3029fc78e68ef85b9ccddfdabcc820bdc52ee7fde26fdbf"
    releasesEtag: W/"4371e2b0b7d27b82ab1d1795118aa8e1b72e68812a7d613fa6dc062b5db7f893"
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
