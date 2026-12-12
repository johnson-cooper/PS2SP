---
name: OPL-Daily-Builds
slug: opl-daily-builds-danielb7390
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
  repository: danielb7390/OPL-Daily-Builds
  repositoryId: '105444062'
repository:
  archived: false
  defaultBranch: master
  stars: 0
  forks: 0
  lastCommit: '2021-07-22T12:27:18Z'
latestRelease:
  tag: latest
  name: v1.1.0-Beta-DB-2045-7394c75
  publishedAt: '2021-07-22T12:27:18Z'
  url: 'https://github.com/danielb7390/OPL-Daily-Builds/releases/tag/latest'
activity:
  lastSynchronized: '2026-12-12T11:07:45.805Z'
automation:
  sync: true
  github:
    repoEtag: W/"1d69664acdb8156de9eb29bdb0af49984710158ca8d25667ab1171eddcde0201"
    releasesEtag: W/"8f1716d38159effc17cbcfb505fa9cbc995d0d54d25f8c3097f709e2febe75a0"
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
