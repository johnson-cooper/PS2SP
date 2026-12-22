---
name: OPL-Daily-Builds
slug: opl-daily-builds-leileiwe
summary: OPL "Daily" Builds (Releases)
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
homepage: 'http://www.ps2-home.com/forum/viewtopic.php?f=13&t=3'
source:
  provider: github
  repository: leileiwe/OPL-Daily-Builds
  repositoryId: '315868587'
repository:
  archived: false
  defaultBranch: master
  stars: 0
  forks: 0
  lastCommit: '2020-11-25T08:14:02Z'
latestRelease:
  tag: latest
  name: Latest development builds
  publishedAt: '2020-11-25T08:14:03Z'
  url: 'https://github.com/leileiwe/OPL-Daily-Builds/releases/tag/latest'
activity:
  lastSynchronized: '2026-12-22T08:55:51.806Z'
automation:
  sync: true
  github:
    repoEtag: W/"58d7cb30d58e8e7594450b37a24b991fb0fe0706d6bf2169df43869ac5fe7dc0"
    releasesEtag: W/"9f1e30548b5b73c1aa01dce1c8c737cdbbb1db36be0a386e1e351fbd0800ff57"
discovery:
  method: 'fork-network:Jay-Jay-OPL/OPL-Daily-Builds'
  confidence: 100
  evidence:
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
  forkOf: Jay-Jay-OPL/OPL-Daily-Builds
  source: ps2homebrew/Open-PS2-Loader
---
Automatically discovered by PS2SP. Relevance evidence is recorded in frontmatter; human curation can expand this entry without disabling automated repository metadata synchronization.
