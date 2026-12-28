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
  stars: 10
  forks: 0
  lastCommit: '2024-01-06T02:03:09Z'
latestRelease:
  tag: ps2-main-packagentsc
  name: Linux kernel and initramfs archive package ntsc
  publishedAt: '2024-01-04T19:41:33Z'
  url: 'https://github.com/joaco05/linuxPS2/releases/tag/ps2-main-packagentsc'
activity:
  lastSynchronized: '2026-12-28T17:50:43.842Z'
automation:
  sync: true
  github:
    repoEtag: W/"5e3ad22d63c5410fba80529e193c30d3e837dda7ce15346a6d685dbd76fb0a95"
    releasesEtag: W/"ea4e344028f85ae47f53b667b4059dd18659c2f6b5f07f9970069bfe7a7e4484"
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
