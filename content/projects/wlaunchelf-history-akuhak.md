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
  lastSynchronized: '2026-12-12T11:09:25.519Z'
automation:
  sync: true
  github:
    repoEtag: W/"9add28d9feafb4172623d36e7192553c2c662526e0a1120f76cf2adc9befe6ae"
    releasesEtag: W/"d27b56163dd5684a43a1e21b39252f60311a32eee5bc27931cc7e1302df9ba2d"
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
