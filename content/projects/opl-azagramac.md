---
name: OPL
slug: opl-azagramac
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
  repository: azagramac/OPL
  repositoryId: '1185455351'
repository:
  archived: false
  defaultBranch: master
  stars: 0
  forks: 0
  lastCommit: '2026-12-04T23:08:30Z'
latestRelease:
  tag: latest
  name: latest
  publishedAt: '2026-12-04T23:08:31Z'
  url: 'https://github.com/azagramac/OPL/releases/tag/latest'
activity:
  lastSynchronized: '2026-12-26T10:00:50.379Z'
automation:
  sync: true
  github:
    repoEtag: W/"84bf1b0b7dc30738575966bcdb57ba38bae7bfd182dfb09094fe0cb2100f18e6"
    releasesEtag: W/"7519dc80593d6ee2f96b1644690d9a4ecf63c767b7911ef90db3021f6bbdd778"
discovery:
  method: 'fork-network:ps2homebrew/Open-PS2-Loader'
  confidence: 100
  evidence:
    - repository description explicitly identifies PS2
    - README contains PS2 development/toolchain evidence
    - GitHub fork of another repository
    - 'fork lineage traces to indexed PS2 project: ps2homebrew/Open-PS2-Loader'
  maturity: active-unreleased
verified: false
featured: false
relationships:
  forkOf: ps2homebrew/Open-PS2-Loader
  source: ps2homebrew/Open-PS2-Loader
---
Automatically discovered by PS2SP. Relevance evidence is recorded in frontmatter; human curation can expand this entry without disabling automated repository metadata synchronization.
