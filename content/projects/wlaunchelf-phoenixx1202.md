---
name: wLaunchELF
slug: wlaunchelf-phoenixx1202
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
  repository: Phoenixx1202/wLaunchELF
  repositoryId: '391552262'
repository:
  archived: false
  defaultBranch: master
  stars: 0
  forks: 0
  lastCommit: '2025-10-23T02:43:22Z'
latestRelease:
  tag: latest
  name: Latest development build
  publishedAt: '2025-10-23T02:43:22Z'
  url: 'https://github.com/Phoenixx1202/wLaunchELF/releases/tag/latest'
activity:
  lastSynchronized: '2026-12-24T02:43:04.110Z'
automation:
  sync: true
  github:
    repoEtag: W/"cb5122ff2ae87d9b40824fdd32ff04b2dcff418df5c28f29664380119a5e6e77"
    releasesEtag: W/"3b9a00b0ba5883e7c2b2f158eeb03d1de3c7f30ffa4cce529fa25f396d949377"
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
