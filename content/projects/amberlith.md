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
  lastCommit: '2026-12-29T20:49:36Z'
latestRelease:
  tag: nightly-2026-12-29-dbbecac
  name: Amberlith nightly 2026-12-29 (dbbecac)
  publishedAt: '2026-12-29T06:38:22Z'
  url: >-
    https://github.com/scarletnx/amberlith/releases/tag/nightly-2026-12-29-dbbecac
activity:
  lastSynchronized: '2026-12-29T23:38:57.944Z'
automation:
  sync: true
  github:
    repoEtag: W/"53fb8d9a1a691a8dc2b0a76cd6b6fafd14e59f2cc7c25e5013b91af1802066ec"
    releasesEtag: W/"7b0e692bd337ebd246f40d2dde863ed141c04b541264de49d88453103d8e2e91"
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
