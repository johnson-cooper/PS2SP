---
name: Open-PS2-Loaderxmb
slug: open-ps2-loaderxmb-lttsd
summary: Game and app loader for Sony PlayStation 2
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
homepage: 'https://ps2homebrew.github.io/Open-PS2-Loader/'
source:
  provider: github
  repository: lttsd/Open-PS2-Loaderxmb
  repositoryId: '1442281646'
repository:
  archived: false
  defaultBranch: master
  stars: 0
  forks: 0
  lastCommit: '2026-11-06T02:55:56Z'
latestRelease:
  tag: latest
  name: v1.2.0-Beta-2284-0092b6d
  publishedAt: '2026-11-06T02:55:58Z'
  url: 'https://github.com/lttsd/Open-PS2-Loaderxmb/releases/tag/latest'
activity:
  lastSynchronized: '2026-12-20T13:21:33.732Z'
automation:
  sync: true
  github:
    repoEtag: W/"9d8dc8043bcbcb8e8c4950e83b8cb89eb03dd07662975556307be58b389b7542"
    releasesEtag: W/"ff6c8a7cbc6043f0e13b435446cb75bf7f3464fbd64f0e4fece00790f2d23e7f"
discovery:
  method: 'incremental:ps2 in:name,description'
  confidence: 100
  evidence:
    - repository name explicitly identifies PS2
    - repository description explicitly identifies PS2
    - published GitHub release present
    - release contains a PS2-style ELF asset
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
