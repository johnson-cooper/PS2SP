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
  forks: 2
  lastCommit: '2026-12-23T22:36:01Z'
latestRelease:
  tag: nightly-2026-12-23-f7b805b
  name: Amberlith nightly 2026-12-23 (f7b805b)
  publishedAt: '2026-12-23T05:12:36Z'
  url: >-
    https://github.com/scarletnx/amberlith/releases/tag/nightly-2026-12-23-f7b805b
activity:
  lastSynchronized: '2026-12-27T23:53:58.120Z'
automation:
  sync: true
  github:
    repoEtag: W/"5622b719d5dbaa5c4bab41535ad4b9bcdeb925c8d2691d14a40d923be7aaa701"
    releasesEtag: W/"ff7d50c1c04ff882bf9031d5441d10304b016a3837b5685b49ff7c3b732915fc"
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
