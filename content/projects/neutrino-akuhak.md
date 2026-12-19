---
name: neutrino
slug: neutrino-akuhak
summary: 'Small, Fast and Modular PS2 Game Loader'
categories:
  - loaders
tags:
  - neutrino
  - loader
  - device-emulation
  - fork
  - auto-discovered
features:
  - usb
  - hdd
  - network
  - mx4sio
authors: []
license: AFL-3.0
homepage: null
source:
  provider: github
  repository: AKuHAK/neutrino
  repositoryId: '666560170'
repository:
  archived: false
  defaultBranch: master
  stars: 0
  forks: 0
  lastCommit: '2026-12-03T11:19:43Z'
latestRelease:
  tag: latest
  name: Latest development build
  publishedAt: '2024-12-05T14:00:25Z'
  url: 'https://github.com/AKuHAK/neutrino/releases/tag/latest'
activity:
  lastSynchronized: '2026-12-19T14:12:03.634Z'
automation:
  sync: true
  github:
    repoEtag: W/"1949b4e6533998d65218f878f6512d469d00d863672250a89f5a06aa69b369de"
    releasesEtag: W/"9e6b9bcf9988166565898b572b0188632bc784a34deb759ae1f547a2c204da8e"
discovery:
  method: 'fork-network:ps2max32/neutrino'
  confidence: 95
  evidence:
    - repository description explicitly identifies PS2
    - published GitHub release present
    - GitHub fork of another repository
    - 'fork lineage traces to indexed PS2 project: ps2max32/neutrino'
  maturity: prerelease-only
verified: false
featured: false
relationships:
  forkOf: ps2max32/neutrino
  source: ps2max32/neutrino
---
Automatically discovered by PS2SP. Relevance evidence is recorded in frontmatter; human curation can expand this entry without disabling automated repository metadata synchronization.
