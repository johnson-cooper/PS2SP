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
  lastSynchronized: '2026-12-29T09:38:21.389Z'
automation:
  sync: true
  github:
    repoEtag: W/"b874f038cb67b338c38f6a81e1b6ed413f06067eb7f485689d990227b6d63646"
    releasesEtag: W/"a83b6316c38bb2f382548d59c11e5e3b1ef44ff57dc693f9cde10a78bdfd4aa1"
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
