---
name: RezBt
slug: rezbt
summary: PS2 Rez Trance Vibrator Bluetooth Amorelie bridge
categories:
  - utilities
tags:
  - auto-discovered
features: []
authors: []
license: null
homepage: null
source:
  provider: github
  repository: seg71/RezBt
  repositoryId: '917851193'
repository:
  archived: false
  defaultBranch: main
  stars: 0
  forks: 0
  lastCommit: '2026-12-22T18:29:19Z'
latestRelease:
  tag: '1.0'
  name: 1.0 initial release
  publishedAt: '2025-01-16T19:49:04Z'
  url: 'https://github.com/seg71/RezBt/releases/tag/1.0'
activity:
  lastSynchronized: '2026-12-22T22:28:05.463Z'
automation:
  sync: true
discovery:
  method: 'incremental:ps2 in:name,description'
  confidence: 100
  evidence:
    - PS2-specific topic
    - repository description explicitly identifies PS2
    - published GitHub release present
    - release contains a PS2-style ELF asset
  maturity: released-active
verified: false
featured: false
hidden: false
---

Automatically discovered by PS2SP. Relevance evidence is recorded in frontmatter; human curation can expand this entry without disabling automated repository metadata synchronization.
