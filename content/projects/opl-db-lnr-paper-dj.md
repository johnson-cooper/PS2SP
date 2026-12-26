---
name: OPL-DB-LNR
slug: opl-db-lnr-paper-dj
summary: OPL "Jay-Jay" DB (LNR)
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
  repository: PaPer-DJ/OPL-DB-LNR
  repositoryId: '602309208'
repository:
  archived: false
  defaultBranch: master
  stars: 0
  forks: 0
  lastCommit: '2022-01-02T22:46:09Z'
latestRelease:
  tag: null
  name: null
  publishedAt: null
  url: null
activity:
  lastSynchronized: '2026-12-26T03:01:49.173Z'
automation:
  sync: true
  github:
    repoEtag: W/"fc675e16c863b95bd6015b04798eea526a745f16a7e942f44b2b754da6300728"
    releasesEtag: '"1a8782be63202fdd212a1db524d496ff0d6f6ac55a5d88b53ed6cf21b965b4a3"'
discovery:
  method: 'fork-network:Jay-Jay-OPL/OPL-Daily-Builds'
  confidence: 95
  evidence:
    - README explicitly mentions PlayStation 2
    - README contains PS2 development/toolchain evidence
    - GitHub fork of another repository
    - 'fork lineage traces to indexed PS2 project: ps2homebrew/Open-PS2-Loader'
  maturity: dormant-unreleased
verified: false
featured: false
hidden: false
relationships:
  forkOf: Jay-Jay-OPL/OPL-Daily-Builds
  source: ps2homebrew/Open-PS2-Loader
---
Automatically discovered by PS2SP. Relevance evidence is recorded in frontmatter; human curation can expand this entry without disabling automated repository metadata synchronization.
