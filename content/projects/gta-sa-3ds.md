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
license: null
homepage: null
source:
  provider: github
  repository: haritos90/gta-sa-3ds
  repositoryId: '1487074690'
  url: 'https://github.com/haritos90/gta-sa-3ds'
repository:
  archived: false
  defaultBranch: null
  stars: 0
  forks: 0
  lastCommit: null
latestRelease:
  tag: null
  name: null
  publishedAt: null
  url: null
activity:
  lastChecked: '2026-12-24T17:56:33.565Z'
automation:
  sync: true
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
