---
name: OPL-Daily-Builds
slug: opl-daily-builds-jay-jay-opl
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
  repository: Jay-Jay-OPL/OPL-Daily-Builds
  repositoryId: '71666619'
repository:
  archived: false
  defaultBranch: master
  stars: 117
  forks: 18
  lastCommit: '2024-08-10T15:49:35Z'
latestRelease:
  tag: latest
  name: v1.2.0-Beta-DB-2203-aa531a8
  publishedAt: '2022-01-02T22:46:10Z'
  url: 'https://github.com/Jay-Jay-OPL/OPL-Daily-Builds/releases/tag/latest'
activity:
  lastSynchronized: '2026-12-06T23:24:08.850Z'
automation:
  sync: true
  github:
    repoEtag: W/"1211c0fba9dad1f91ef27da16ef2f822280346ab82a878235b7d9bbd69d5b031"
    releasesEtag: W/"a173ee7bec05506331ed8da6ba6973dba0d33b69e6cc5cc3a81aa45fad43204c"
discovery:
  method: 'fork-network:ps2homebrew/Open-PS2-Loader'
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
  forkOf: ps2homebrew/Open-PS2-Loader
  source: ps2homebrew/Open-PS2-Loader
---
Automatically discovered by PS2SP. Relevance evidence is recorded in frontmatter; human curation can expand this entry without disabling automated repository metadata synchronization.
