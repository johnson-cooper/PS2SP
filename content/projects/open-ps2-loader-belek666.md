---
name: Open-PS2-Loader
slug: open-ps2-loader-belek666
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
  repository: belek666/Open-PS2-Loader
  repositoryId: '80111610'
repository:
  archived: false
  defaultBranch: master
  stars: 5
  forks: 3
  lastCommit: '2020-10-23T18:12:05Z'
latestRelease:
  tag: latest
  name: Latest development builds
  publishedAt: '2020-10-22T17:34:46Z'
  url: 'https://github.com/belek666/Open-PS2-Loader/releases/tag/latest'
activity:
  lastSynchronized: '2026-12-15T05:09:05.144Z'
automation:
  sync: true
  github:
    repoEtag: W/"940b9aeabf483550f0fb7140755818711a2b8765b821e2250ff51524fd7ffd25"
    releasesEtag: W/"4eb5740f7e3acb84f8333975ef4fe3ca87a1fd7e113b39c330642076a3e1f13d"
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
