---
name: yaopl
slug: yaopl-belomaxorka
summary: >-
  YAOPL — Yet Another Open PS2 Loader: a fork of Open PS2 Loader (OPL) that
  continues its development. Game and app loader for PlayStation 2.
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
homepage: 'https://yaopl.github.io/yaopl/'
source:
  provider: github
  repository: yaopl/yaopl
  repositoryId: '1429972457'
repository:
  archived: false
  defaultBranch: master
  stars: 2
  forks: 2
  lastCommit: '2026-11-01T09:05:30Z'
latestRelease:
  tag: latest
  name: v2.0.0-nightly.191-6955d0b-yaopl
  publishedAt: '2026-11-01T09:27:11Z'
  url: 'https://github.com/yaopl/yaopl/releases/tag/latest'
activity:
  lastSynchronized: '2026-12-27T19:51:47.137Z'
automation:
  sync: true
  github:
    repoEtag: W/"9d9e56c90b169b70e332da489dc4a1396bddd5c0d9229792a5eeeb51e33f8bb4"
    releasesEtag: W/"f7d09d826cf9d361339e4aca73fc96dc30d4e43fa45fbb72fd73ae7febe0d17d"
discovery:
  method: 'incremental:ps2 in:name,description'
  confidence: 100
  evidence:
    - PS2-specific topic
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
