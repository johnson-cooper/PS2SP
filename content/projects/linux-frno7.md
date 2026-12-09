---
name: linux
slug: linux-frno7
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
  repository: frno7/linux
  repositoryId: '98528452'
repository:
  archived: false
  defaultBranch: ps2-main
  stars: 132
  forks: 13
  lastCommit: '2026-12-04T07:05:08Z'
latestRelease:
  tag: ps2-main-package
  name: PlayStation 2 Linux kernel and initramfs archive package
  publishedAt: '2026-12-04T07:05:10Z'
  url: 'https://github.com/frno7/linux/releases/tag/ps2-main-package'
activity:
  lastSynchronized: '2026-12-09T20:59:29.404Z'
automation:
  sync: true
  github:
    repoEtag: W/"c79330522a6fecf480ca436cf1b5ef3582c2f34fa2928e4cebd38bdd8ea3a5bd"
    releasesEtag: W/"b8a46650063436eccac5ab98e0ce58fdff5a1a04a45ad6ea3d45b23b2fd5de75"
discovery:
  method: 'incremental:"PlayStation 2" in:name,description,readme'
  confidence: 100
  evidence:
    - PS2-specific topic
    - repository description explicitly identifies PS2
    - published GitHub release present
    - release metadata identifies PS2
    - release contains a PS2-style ELF asset
    - GitHub fork of another repository
  maturity: prerelease-only
verified: false
featured: false
hidden: false
relationships:
  forkOf: torvalds/linux
  source: torvalds/linux
---
Automatically discovered by PS2SP. Relevance evidence is recorded in frontmatter; human curation can expand this entry without disabling automated repository metadata synchronization.
