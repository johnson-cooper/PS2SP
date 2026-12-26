---
name: gh2-android
slug: gh2-android
summary: >-
  Native Android port of Guitar Hero II (PS2) powered by static recompilation,
  SDL3, and Vulkan.
categories:
  - preservation
  - development
  - ports
tags:
  - auto-discovered
features: []
authors: []
license: GPL-3.0
homepage: null
source:
  provider: github
  repository: p4z8n1vr/gh2-android
  repositoryId: '1508475054'
repository:
  archived: false
  defaultBranch: main
  stars: 0
  forks: 0
  lastCommit: '2026-12-26T17:43:52Z'
latestRelease:
  tag: v0.1.0
  name: Guitar Hero 2 v0.1.0
  publishedAt: '2026-12-26T17:43:52Z'
  url: 'https://github.com/p4z8n1vr/gh2-android/releases/tag/v0.1.0'
activity:
  lastSynchronized: '2026-12-26T20:28:54.017Z'
automation:
  sync: true
discovery:
  method: 'incremental:ps2 in:name,description'
  confidence: 100
  evidence:
    - repository description explicitly identifies PS2
    - README explicitly mentions PlayStation 2
    - README contains PS2 development/toolchain evidence
    - published GitHub release present
  maturity: released-active
verified: false
featured: false
hidden: false
---

Automatically discovered by PS2SP. Relevance evidence is recorded in frontmatter; human curation can expand this entry without disabling automated repository metadata synchronization.
