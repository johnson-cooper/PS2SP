---
name: Open-PS2-Loader
slug: open-ps2-loader-luisdallos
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
  repository: luisdallos/Open-PS2-Loader
  repositoryId: '212773090'
repository:
  archived: false
  defaultBranch: master
  stars: 0
  forks: 0
  lastCommit: '2020-08-23T01:40:29Z'
latestRelease:
  tag: latest
  name: Latest development builds
  publishedAt: '2020-08-23T01:40:30Z'
  url: 'https://github.com/luisdallos/Open-PS2-Loader/releases/tag/latest'
activity:
  lastSynchronized: '2026-12-19T18:27:21.290Z'
automation:
  sync: true
  github:
    repoEtag: W/"ab71cc320a08bb46600e33de2f291ecd3e62a503ad816a70c4b5cdabd1aca5b5"
    releasesEtag: W/"0efa37f8cf4033f069ad84a67016c3badc13607842c59f3ea459fc76d654689f"
discovery:
  method: 'fork-network:ps2homebrew/Open-PS2-Loader'
  confidence: 100
  evidence:
    - repository name explicitly identifies PS2
    - README explicitly mentions PlayStation 2
    - README contains PS2 development/toolchain evidence
    - published GitHub release present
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
