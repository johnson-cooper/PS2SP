---
name: Open-PS2-Loader
slug: open-ps2-loader-killertamagotchi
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
  repository: Killertamagotchi/Open-PS2-Loader
  repositoryId: '323345081'
repository:
  archived: false
  defaultBranch: master
  stars: 0
  forks: 0
  lastCommit: '2026-10-24T15:23:55Z'
latestRelease:
  tag: latest
  name: latest
  publishedAt: '2026-10-24T15:23:56Z'
  url: 'https://github.com/Killertamagotchi/Open-PS2-Loader/releases/tag/latest'
activity:
  lastSynchronized: '2026-12-22T16:47:57.509Z'
automation:
  sync: true
  github:
    repoEtag: W/"a90e4d2e72c19020f0d06500e39fb308d69cf847d3609cf373abd8f4a448a135"
    releasesEtag: W/"f4944416e35630e58f4f7371ac4521081fa805a2a0e2c6fd4cf51bf31a42b49e"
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
