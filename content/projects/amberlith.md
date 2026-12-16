---
name: amberlith
slug: amberlith
summary: >-
  A test suite for consoles and their emulators: one engine built for the
  Switch, Android, Vita, 3DS, DS, GBA, PS3, PS2 and PS1
categories:
  - utilities
tags:
  - auto-discovered
features: []
authors: []
license: GPL-3.0
homepage: null
source:
  provider: github
  repository: scarletnx/amberlith
  repositoryId: '1423512945'
repository:
  archived: false
  defaultBranch: main
  stars: 6
  forks: 1
  lastCommit: '2026-12-16T07:51:01Z'
latestRelease:
  tag: v1.31.0
  name: Amberlith v1.31.0
  publishedAt: '2026-12-08T05:54:45Z'
  url: 'https://github.com/scarletnx/amberlith/releases/tag/v1.31.0'
activity:
  lastSynchronized: '2026-12-16T12:53:56.132Z'
automation:
  sync: true
discovery:
  method: 'incremental:ps2 in:name,description'
  confidence: 100
  evidence:
    - repository description explicitly identifies PS2
    - README contains PS2 development/toolchain evidence
    - published GitHub release present
    - release metadata identifies PS2
    - release contains a PS2-style ELF asset
  maturity: released-active
verified: false
featured: false
hidden: false
---

Automatically discovered by PS2SP. Relevance evidence is recorded in frontmatter; human curation can expand this entry without disabling automated repository metadata synchronization.
