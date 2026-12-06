---
name: PS3-PSU-Manager
slug: ps3-psu-manager
summary: >-
  PS3 homebrew application for managing PS2 save files, featuring PSU extraction
  and creation, animated 3D save icon previews, format conversion, file
  browsing, renaming, and an integrated HTTPS downloader with homebrew and save
  catalogues.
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
  repository: khant735/PS3-PSU-Manager
  repositoryId: '1425262075'
repository:
  archived: false
  defaultBranch: main
  stars: 1
  forks: 0
  lastCommit: '2026-11-15T16:21:47Z'
latestRelease:
  tag: stage6v-phase2-run-61
  name: Stage 6V Phase 2 diagnostic run 61
  publishedAt: '2026-11-15T16:21:48Z'
  url: >-
    https://github.com/khant735/PS3-PSU-Manager/releases/tag/stage6v-phase2-run-61
activity:
  lastSynchronized: '2026-12-06T23:25:18.823Z'
automation:
  sync: true
  github:
    repoEtag: W/"b8507c0f85269eff6d855e70de50e157be329c75649f0b75cf6130b8d33d211d"
    releasesEtag: W/"53fc10232e9a0f3a7d2ca8414c9b3161c7c3db95514d2afa9c6f52a45b25f0ee"
discovery:
  method: 'incremental:ps2 in:name,description'
  confidence: 100
  evidence:
    - repository description explicitly identifies PS2
    - README explicitly mentions PlayStation 2
    - published GitHub release present
    - release contains a PS2-style ELF asset
  maturity: released-active
verified: false
featured: false
hidden: false
---
Automatically discovered by PS2SP. Relevance evidence is recorded in frontmatter; human curation can expand this entry without disabling automated repository metadata synchronization.
