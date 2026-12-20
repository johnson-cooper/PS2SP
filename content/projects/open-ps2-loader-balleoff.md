---
name: Open-PS2-Loader
slug: open-ps2-loader-balleoff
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
  repository: balleoff/Open-PS2-Loader
  repositoryId: '1061424756'
repository:
  archived: false
  defaultBranch: master
  stars: 0
  forks: 0
  lastCommit: '2025-09-22T10:04:41Z'
latestRelease:
  tag: latest
  name: latest
  publishedAt: '2025-09-22T10:09:53Z'
  url: 'https://github.com/balleoff/Open-PS2-Loader/releases/tag/latest'
activity:
  lastSynchronized: '2026-12-20T13:21:21.742Z'
automation:
  sync: true
  github:
    repoEtag: W/"97fea09949a7a657d4b282b827204efd7f26233977d326db9f2e93123d3e4fa4"
    releasesEtag: W/"2e90440e144322747364de73c40336beb4a93383dd80bbb979f6ee7844ad2c25"
discovery:
  method: 'fork-network:ps2homebrew/Open-PS2-Loader'
  confidence: 100
  evidence:
    - repository name explicitly identifies PS2
    - repository description explicitly identifies PS2
    - README explicitly mentions PlayStation 2
    - README contains PS2 development/toolchain evidence
    - published GitHub release present
    - release contains a PS2-style ELF asset
    - GitHub fork of another repository
    - 'fork lineage traces to indexed PS2 project: ps2homebrew/Open-PS2-Loader'
  maturity: prerelease-only
verified: false
featured: false
relationships:
  forkOf: ps2homebrew/Open-PS2-Loader
  source: ps2homebrew/Open-PS2-Loader
---
Automatically discovered by PS2SP. Relevance evidence is recorded in frontmatter; human curation can expand this entry without disabling automated repository metadata synchronization.
