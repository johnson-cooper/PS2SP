---
name: uLaunchELF_XFROM
slug: ulaunchelf-xfrom-nroach44
summary: WIP - uLaunchELF with PSX XFROM support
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
  repository: nroach44/uLaunchELF_XFROM
  repositoryId: '723260418'
repository:
  archived: false
  defaultBranch: main
  stars: 0
  forks: 0
  lastCommit: '2023-11-25T05:34:51Z'
latestRelease:
  tag: latest
  name: Testing
  publishedAt: '2023-11-25T05:28:17Z'
  url: 'https://github.com/nroach44/uLaunchELF_XFROM/releases/tag/latest'
activity:
  lastSynchronized: '2026-12-16T12:27:59.846Z'
automation:
  sync: true
  github:
    repoEtag: W/"ce2fa572dfb58606efcda36ddd3ea9b9289f2697bf4bf4cb1f44c82de2972783"
    releasesEtag: W/"38f25c8c96afb49ce47e360922d9ffc77b543fb857d81c547a03f2a83afd0a2d"
discovery:
  method: 'fork-network:xfwcfw/uLaunchELF'
  confidence: 95
  evidence:
    - README explicitly mentions PlayStation 2
    - published GitHub release present
    - release contains a PS2-style ELF asset
    - GitHub fork of another repository
    - 'fork lineage traces to indexed PS2 project: ps2homebrew/wLaunchELF'
  maturity: released-legacy
verified: false
featured: false
hidden: false
relationships:
  forkOf: xfwcfw/uLaunchELF
  source: ps2homebrew/wLaunchELF
---
Automatically discovered by PS2SP. Relevance evidence is recorded in frontmatter; human curation can expand this entry without disabling automated repository metadata synchronization.
