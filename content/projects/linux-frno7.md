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
  lastSynchronized: '2026-12-08T20:28:22.763Z'
automation:
  sync: true
  github:
    repoEtag: W/"252cd7f78ed5eba25f5ae1f630ea28527a71e0bace931a9ea03b23e302070ab4"
    releasesEtag: W/"6a8bbe6eb2802a575ffa15c97e7b6569d51816af1eef49dc3ea5ce944230daec"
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
