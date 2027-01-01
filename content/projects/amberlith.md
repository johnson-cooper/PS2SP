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
  stars: 5
  forks: 2
  lastCommit: '2027-01-01T01:08:46Z'
latestRelease:
  tag: nightly-2026-12-31-bf2f42a
  name: Amberlith nightly 2026-12-31 (bf2f42a)
  publishedAt: '2027-01-01T00:56:39Z'
  url: >-
    https://github.com/scarletnx/amberlith/releases/tag/nightly-2026-12-31-bf2f42a
activity:
  lastSynchronized: '2027-01-01T23:38:37.949Z'
automation:
  sync: true
  github:
    repoEtag: W/"4672dc39ace0655022a7e78f79697188dd58f6c02d659d11ceff9c468bdbf279"
    releasesEtag: W/"e024994a076a7f223b0feea295bd2943944d08e0dc6b5fe6647ef2e1598e0f14"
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
