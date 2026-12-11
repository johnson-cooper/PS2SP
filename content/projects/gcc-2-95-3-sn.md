---
name: gcc-2.95.3-sn
slug: gcc-2-95-3-sn
summary: Reconstruction of SN Systems' GCC 2.95.3 for the PlayStation 2 (EE/R5900)
categories:
  - sdks
  - development
tags:
  - auto-discovered
  - pending-promoted
  - active-unreleased
  - fork
features: []
authors: []
license: GPL-2.0
homepage: null
source:
  provider: github
  repository: Joseph-DiGiovanni/gcc-2.95.3-sn
  repositoryId: '1491734857'
  url: 'https://github.com/Joseph-DiGiovanni/gcc-2.95.3-sn'
repository:
  archived: false
  defaultBranch: sn-ps2-1.14
  stars: 0
  forks: 0
  lastCommit: '2026-12-11T03:02:10Z'
latestRelease:
  tag: null
  name: null
  publishedAt: null
  url: null
activity:
  lastChecked: '2026-12-11T03:52:41.020Z'
  lastSynchronized: '2026-12-11T20:54:18.497Z'
automation:
  sync: true
  github:
    repoEtag: W/"fe3556d42c07c37c338b5a0910e68bd1d263ac61cde1d65ab0c97897f258f529"
    releasesEtag: '"963eca3d3ccf91cc1392c9d1e5fc140207718fc467aa377a73d244d2e6c33d58"'
discovery:
  method: 'pending-promotion:incremental:"PlayStation 2" in:name,description,readme'
  confidence: 85
  evidence:
    - repository description explicitly identifies PS2
    - README explicitly mentions PlayStation 2
    - GitHub fork of another repository
  maturity: active-unreleased
verified: false
featured: false
hidden: false
relationships:
  forkOf: gcc-mirror/gcc
  source: gcc-mirror/gcc
---
Automatically promoted from PS2SP's discovery review queue because it met the public catalog threshold. This entry is not yet human-verified; upstream repository and release metadata will continue to synchronize automatically.
