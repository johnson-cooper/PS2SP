---
name: gta-sa-3ds
slug: gta-sa-3ds
summary: 3DS port of full engine decomp of PC 1.0 US version. Requires New 3DS XL
categories:
  - preservation
  - development
  - ports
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
  repository: haritos90/gta-sa-3ds
  repositoryId: '1487074690'
  url: 'https://github.com/haritos90/gta-sa-3ds'
repository:
  archived: false
  defaultBranch: main
  stars: 34
  forks: 3
  lastCommit: '2026-12-27T19:14:12Z'
latestRelease:
  tag: v1.1.0
  name: v1.1.0
  publishedAt: '2026-12-26T19:45:57Z'
  url: 'https://github.com/haritos90/gta-sa-3ds/releases/tag/v1.1.0'
activity:
  lastChecked: '2026-12-24T17:56:33.565Z'
  lastSynchronized: '2026-12-27T23:54:40.587Z'
automation:
  sync: true
  github:
    repoEtag: W/"5d8633e8c3aa8f5f83f952807e462033770059fe0d33bd1eba7d16e9105b197f"
    releasesEtag: W/"1af745fd0d1a8a30afef24a6c74fa0ab969284faab1ef1225f762677ee80f2b8"
discovery:
  method: 'pending-promotion:incremental:"PlayStation 2" in:name,description,readme'
  confidence: 70
  evidence:
    - README explicitly mentions PlayStation 2
    - published GitHub release present
    - release contains a PS2-style ELF asset
    - GitHub fork of another repository
  maturity: released-active
verified: false
featured: false
hidden: false
relationships:
  forkOf: Almamu/sa_modern
  source: Almamu/sa_modern
---
Automatically promoted from PS2SP's discovery review queue because it met the public catalog threshold. This entry is not yet human-verified; upstream repository and release metadata will continue to synchronize automatically.
