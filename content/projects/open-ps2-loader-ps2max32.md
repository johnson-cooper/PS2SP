---
name: Open-PS2-Loader
slug: open-ps2-loader-ps2max32
summary: PlayStation 2 software project discovered by PS2SP.
categories:
  - loaders
tags:
  - opl
  - hdloader
  - homebrew
  - fork
  - auto-discovered
features:
  - usb
  - hdd
  - network
  - mx4sio
authors: []
license: AFL-3.0
homepage: null
source:
  provider: github
  repository: ps2max32/Open-PS2-Loader
  repositoryId: '73854824'
repository:
  archived: false
  defaultBranch: master
  stars: 23
  forks: 6
  lastCommit: '2026-02-22T16:13:20Z'
latestRelease:
  tag: latest
  name: latest
  publishedAt: '2026-02-22T16:13:22Z'
  url: 'https://github.com/ps2max32/Open-PS2-Loader/releases/tag/latest'
activity:
  lastSynchronized: '2026-12-21T18:59:19.735Z'
automation:
  sync: true
  github:
    repoEtag: W/"99027c142a8e59c1bac031335bdb6001020552e3ab82417d87811bbc1853fefe"
    releasesEtag: W/"27a10acd158818bb49370f6a8fbe6c9e794cf32514d9882920069f078668e2bd"
discovery:
  method: 'fork-network:ps2homebrew/Open-PS2-Loader'
  confidence: 100
  evidence:
    - repository name explicitly identifies PS2
    - README contains PS2 development/toolchain evidence
    - published GitHub release present
    - release contains a PS2-style ELF asset
    - GitHub fork of another repository
    - 'fork lineage traces to indexed PS2 project: ps2homebrew/Open-PS2-Loader'
  maturity: prerelease-only
verified: false
featured: false
hidden: false
relationships:
  forkOf: ps2homebrew/Open-PS2-Loader
  source: ps2homebrew/Open-PS2-Loader
---
Automatically discovered by PS2SP. Relevance evidence is recorded in frontmatter; human curation can expand this entry without disabling automated repository metadata synchronization.
