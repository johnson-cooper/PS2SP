---
name: PS2
slug: ps2-tokyo76000-star
summary: LI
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
homepage: 'https://www.bilibili.com/video/BV1ZjWt6BEm2'
source:
  provider: github
  repository: tokyo76000-star/PS2
  repositoryId: '1454653711'
repository:
  archived: false
  defaultBranch: 362053534-patch-1
  stars: 0
  forks: 0
  lastCommit: '2026-11-15T09:57:53Z'
latestRelease:
  tag: latest
  name: v1.2.9-Beta-6014-6387160
  publishedAt: '2026-11-15T09:57:54Z'
  url: 'https://github.com/tokyo76000-star/PS2/releases/tag/latest'
activity:
  lastSynchronized: '2026-11-30T00:17:11.271Z'
automation:
  sync: true
  github:
    repoEtag: W/"ca69e345c1d7df0705abc99dc0c17ef0a5e473aee38825ec01d8b218b6dd79fb"
    releasesEtag: W/"a47bb90d3901e71b7154092617ba7d328d9d183adc5f5245ae5d9e1fd85404b0"
discovery:
  method: 'incremental:ps2 in:name,description'
  confidence: 100
  evidence:
    - repository name explicitly identifies PS2
    - README explicitly mentions PlayStation 2
    - README contains PS2 development/toolchain evidence
    - published GitHub release present
    - release contains a PS2-style ELF asset
    - GitHub fork of another repository
    - 'fork lineage traces to indexed PS2 project: ps2homebrew/Open-PS2-Loader'
  maturity: prerelease-only
verified: false
featured: false
hidden: false
relationships:
  forkOf: 362053534/Open-PS2-Loader
  source: ps2homebrew/Open-PS2-Loader
---
Automatically discovered by PS2SP. Relevance evidence is recorded in frontmatter; human curation can expand this entry without disabling automated repository metadata synchronization.
