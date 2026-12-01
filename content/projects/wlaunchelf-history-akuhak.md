---
name: wLaunchELF-history
slug: wlaunchelf-history-akuhak
summary: ELF loader and File browser for Sony PlayStation 2
categories:
  - file-managers
  - launchers
tags:
  - wlaunchelf
  - ulaunchelf
  - elf
  - fork
  - auto-discovered
features:
  - usb
  - hdd
  - network
  - memory-card
authors: []
license: null
homepage: null
source:
  provider: github
  repository: AKuHAK/wLaunchELF-history
  repositoryId: '285811009'
repository:
  archived: false
  defaultBranch: master
  stars: 0
  forks: 0
  lastCommit: '2022-11-06T17:48:43Z'
latestRelease:
  tag: latest
  name: Latest development build
  publishedAt: '2022-08-14T19:10:32Z'
  url: 'https://github.com/AKuHAK/wLaunchELF-history/releases/tag/latest'
activity:
  lastSynchronized: '2026-12-01T11:54:20.730Z'
automation:
  sync: true
  github:
    repoEtag: W/"060968b9ac24780dbe2b2205b5465c53e581c5866e53dc9f28653189f7169a56"
    releasesEtag: W/"65392e51d226a616c5443fce6f1132264ac009a2b93aff6b48cecc73b7b49178"
discovery:
  method: 'fork-network:ps2homebrew/wLaunchELF'
  confidence: 100
  evidence:
    - repository description explicitly identifies PS2
    - README explicitly mentions PlayStation 2
    - published GitHub release present
    - release contains a PS2-style ELF asset
    - GitHub fork of another repository
    - 'fork lineage traces to indexed PS2 project: ps2homebrew/wLaunchELF'
  maturity: prerelease-only
verified: false
featured: false
relationships:
  forkOf: ps2homebrew/wLaunchELF
  source: ps2homebrew/wLaunchELF
---
Automatically discovered by PS2SP. Relevance evidence is recorded in frontmatter; human curation can expand this entry without disabling automated repository metadata synchronization.
