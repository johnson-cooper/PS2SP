---
name: Open-PS2-Loader
slug: open-ps2-loader-savantenvs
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
  repository: SavantEnvs/Open-PS2-Loader
  repositoryId: '1487409974'
repository:
  archived: false
  defaultBranch: mayhem
  stars: 0
  forks: 0
  lastCommit: '2026-12-07T21:21:29Z'
latestRelease:
  tag: null
  name: null
  publishedAt: null
  url: null
activity:
  lastSynchronized: '2026-12-20T00:59:45.858Z'
automation:
  sync: true
  github:
    repoEtag: W/"9db847c2bfcbd8c6a61fe32bd164c1b5af97c31ed5aedda91449fb77fea1266e"
    releasesEtag: '"806c5431dbe1068eb174a21d2750c6a5617d6923679910f660c60115786d8398"'
discovery:
  method: 'incremental:ps2 in:name,description'
  confidence: 100
  evidence:
    - repository name explicitly identifies PS2
    - repository description explicitly identifies PS2
    - GitHub fork of another repository
    - 'fork lineage traces to indexed PS2 project: ps2homebrew/Open-PS2-Loader'
  maturity: active-unreleased
verified: false
featured: false
hidden: false
relationships:
  forkOf: ps2homebrew/Open-PS2-Loader
  source: ps2homebrew/Open-PS2-Loader
---
Automatically discovered by PS2SP. Relevance evidence is recorded in frontmatter; human curation can expand this entry without disabling automated repository metadata synchronization.
