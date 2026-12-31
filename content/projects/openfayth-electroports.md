---
name: OpenFayth
slug: openfayth-electroports
summary: >-
  Native iOS (ARM64, Apple Metal, no JIT) port of OpenFayth, an open-source Rust
  engine for Final Fantasy X (PS2). Bring your own PAL disc, no game data
  included.
categories:
  - utilities
tags:
  - auto-discovered
  - pending-promoted
  - released-active
  - fork
features: []
authors: []
license: GPL-3.0
homepage: null
source:
  provider: github
  repository: electroports/OpenFayth
  repositoryId: '1518803488'
repository:
  archived: false
  defaultBranch: ios-metal
  stars: 0
  forks: 0
  lastCommit: '2026-12-31T00:53:16Z'
latestRelease:
  tag: null
  name: null
  publishedAt: null
  url: null
activity:
  lastSynchronized: '2026-12-31T15:46:20.367Z'
automation:
  sync: true
discovery:
  method: 'incremental:topic:ps2'
  confidence: 100
  evidence:
    - PS2-specific topic
    - repository description explicitly identifies PS2
    - README explicitly mentions PlayStation 2
    - GitHub fork of another repository
    - 'fork lineage traces to indexed PS2 project: mugigi/OpenFayth'
  maturity: active-unreleased
verified: false
featured: false
hidden: false
relationships:
  forkOf: mugigi/OpenFayth
  source: mugigi/OpenFayth
---

Automatically discovered by PS2SP. Relevance evidence is recorded in frontmatter; human curation can expand this entry without disabling automated repository metadata synchronization.
