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
  lastSynchronized: '2026-12-11T20:54:39.288Z'
automation:
  sync: true
  github:
    repoEtag: W/"e6b9d211ba36f7e907fa25a03b996b04d72d90fd90091b37b88bfee4ada40e9f"
    releasesEtag: W/"e45f872eaa1f87d589913d82853e2b12cf0f5a0ca2a448ba8e4998fae649445b"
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
