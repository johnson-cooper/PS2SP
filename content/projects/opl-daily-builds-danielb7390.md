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
  lastSynchronized: '2026-12-01T11:52:37.765Z'
automation:
  sync: true
  github:
    repoEtag: W/"c3a8fac55e8e49aa49f2240dbb85a90551fa2f914a69514baaa164b6ab1e4a96"
    releasesEtag: W/"c72da4571aca52ddcb3206f479a42b8a40b46371c86c9c1b5ac15df7a1a50da1"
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
