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
  lastCommit: '2026-12-04T02:36:10Z'
latestRelease:
  tag: latest
  name: v1.2.9-Beta-6015-eb9fdb6
  publishedAt: '2026-12-04T02:36:13Z'
  url: 'https://github.com/tokyo76000-star/PS2/releases/tag/latest'
activity:
  lastSynchronized: '2026-12-27T00:51:30.455Z'
automation:
  sync: true
  github:
    repoEtag: W/"8677c9799d6e7b5bbecfec1b23205073903714d5a38e2bf4fed35b54609cb818"
    releasesEtag: W/"89c4b3ae852863f5cec0ee16641161fd8fd029cb3e86fab3a5e0439fd3e82a3c"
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
