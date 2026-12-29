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
  stars: 42
  forks: 3
  lastCommit: '2026-12-29T19:36:00Z'
latestRelease:
  tag: v1.8.2
  name: v1.8.2
  publishedAt: '2026-12-29T11:21:23Z'
  url: 'https://github.com/haritos90/gta-sa-3ds/releases/tag/v1.8.2'
activity:
  lastChecked: '2026-12-24T17:56:33.565Z'
  lastSynchronized: '2026-12-29T23:39:53.283Z'
automation:
  sync: true
  github:
    repoEtag: W/"5fd0a7930dc691b24f691409f8bab9bd215229929de6e18c4795e6ca0828f06a"
    releasesEtag: W/"16a4c176872af5283b572ff78d07b7046d1a3bf64334e403941ed87bd8a389c0"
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
