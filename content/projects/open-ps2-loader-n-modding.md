---
name: Open-PS2-Loader
slug: open-ps2-loader-n-modding
summary: Game and app loader for Sony PlayStation 2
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
homepage: 'https://ps2homebrew.github.io/Open-PS2-Loader/'
source:
  provider: github
  repository: N-Modding/Open-PS2-Loader
  repositoryId: '1485101416'
repository:
  archived: false
  defaultBranch: master
  stars: 0
  forks: 0
  lastCommit: '2026-12-05T23:21:43Z'
latestRelease:
  tag: latest
  name: latest
  publishedAt: '2026-12-05T23:21:45Z'
  url: 'https://github.com/N-Modding/Open-PS2-Loader/releases/tag/latest'
activity:
  lastSynchronized: '2026-12-07T08:13:04.283Z'
automation:
  sync: true
  github:
    repoEtag: W/"9bc2a76fa0959452b59004c4e2da48a5435f9248bae52b929fa10f10374a0554"
    releasesEtag: W/"8e9acf2013d8f2067ed1474b809e3db1a2a543038306a9e0d05c8523a95ba359"
discovery:
  method: 'incremental:ps2 in:name,description'
  confidence: 100
  evidence:
    - repository name explicitly identifies PS2
    - repository description explicitly identifies PS2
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
