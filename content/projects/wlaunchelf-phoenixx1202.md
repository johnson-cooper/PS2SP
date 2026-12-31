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
  lastSynchronized: '2026-12-31T02:46:06.784Z'
automation:
  sync: true
  github:
    repoEtag: W/"f94a5c229ebda0e58d37fffde3bc8c7c9965b3761eee71062a503a5cff689fd4"
    releasesEtag: W/"e5ddfcd3083a506fded76ebb84a8b23e41058e2a74ac6fce5b79e2c6a5cf8e19"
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
