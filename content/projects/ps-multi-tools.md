---
name: PS-Multi-Tools
slug: ps-multi-tools
summary: >-
  Backup manager with utilities for PS1, PS2, PSX (DVR), PS3, PS4, PS5, PSP & PS
  Vita, containing downloads for homebrew, firmwares, payloads & more.
categories:
  - utilities
tags:
  - auto-discovered
  - pending-promoted
  - released-active
features: []
authors: []
license: AGPL-3.0
homepage: 'https://psmulti.tools'
source:
  provider: github
  repository: SvenGDK/PS-Multi-Tools
  repositoryId: '637874485'
  url: 'https://github.com/SvenGDK/PS-Multi-Tools'
repository:
  archived: false
  defaultBranch: main
  stars: 445
  forks: 30
  lastCommit: '2026-12-27T17:58:26Z'
latestRelease:
  tag: v17.0.0
  name: PS Multi Tools v17.0.0
  publishedAt: '2026-12-27T17:58:26Z'
  url: 'https://github.com/SvenGDK/PS-Multi-Tools/releases/tag/v17.0.0'
activity:
  lastChecked: '2026-12-27T19:10:13.808Z'
  lastSynchronized: '2026-12-29T09:39:04.359Z'
automation:
  sync: true
  github:
    repoEtag: W/"63db33c1f397409e84969d32f3d0a36deb18ba89bb060aeebf93360dae6c6c7a"
    releasesEtag: W/"9a96c4be4df041856688215656ff95b2049955e96a7957e5d6122462a1ef0c11"
discovery:
  method: 'pending-promotion:incremental:ps2 in:name,description'
  confidence: 80
  evidence:
    - PS2-specific topic
    - repository description explicitly identifies PS2
    - published GitHub release present
  maturity: released-active
verified: false
featured: false
hidden: false
---
Automatically promoted from PS2SP's discovery review queue because it met the public catalog threshold. This entry is not yet human-verified; upstream repository and release metadata will continue to synchronize automatically.
