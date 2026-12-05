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
  lastSynchronized: '2026-12-05T01:00:19.687Z'
automation:
  sync: true
  github:
    repoEtag: W/"ad39bf7ca53b754c6dfd48f571112d4fd0b4d25aaa259d9532032ee845b8cbd2"
    releasesEtag: W/"04f236dd2ec7a4fc8403b83b214c9b60c0c074ca3c0865f746dc6768907f46ac"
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
