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
  forks: 12
  lastCommit: '2026-12-04T07:05:08Z'
latestRelease:
  tag: ps2-main-package
  name: PlayStation 2 Linux kernel and initramfs archive package
  publishedAt: '2026-12-04T07:05:10Z'
  url: 'https://github.com/frno7/linux/releases/tag/ps2-main-package'
activity:
  lastSynchronized: '2026-12-26T20:55:12.341Z'
automation:
  sync: true
  github:
    repoEtag: W/"836d0bd215b4645ad31c735f4dc846a4dd39391968797380bee7406a883f91fe"
    releasesEtag: W/"32128156eef20d5475c88f893dd586b85562c7cda4834b9af4cfb533670404af"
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
