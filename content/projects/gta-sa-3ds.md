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
  stars: 53
  forks: 6
  lastCommit: '2026-12-30T10:09:01Z'
latestRelease:
  tag: v1.8.2
  name: v1.8.2
  publishedAt: '2026-12-29T11:21:23Z'
  url: 'https://github.com/haritos90/gta-sa-3ds/releases/tag/v1.8.2'
activity:
  lastChecked: '2026-12-24T17:56:33.565Z'
  lastSynchronized: '2027-01-01T23:39:26.370Z'
automation:
  sync: true
  github:
    repoEtag: W/"6d72322d2737e6274ed9e962e872ab769ddd0d44e30604d9d0f237137635fe1e"
    releasesEtag: W/"8cfc80ae1ea2672a9bae92d7453362a553a9de26408940ab7b1b11cadf020596"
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
