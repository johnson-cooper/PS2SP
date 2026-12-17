---
name: Yadokari
slug: yadokari-berlint-hub
summary: Nintendo Switch Port of ARMSX2
categories:
  - emulators
tags:
  - auto-discovered
  - fork
features: []
authors: []
license: GPL-3.0
homepage: 'https://armsx2.net/'
source:
  provider: github
  repository: berlint-hub/Yadokari
  repositoryId: '1441156762'
repository:
  archived: false
  defaultBranch: master
  stars: 0
  forks: 0
  lastCommit: '2026-12-08T13:35:03Z'
latestRelease:
  tag: nightly-ccr-58e2fb45-44q4qa
  name: Switch build (ccr-58e2fb45-44q4qa)
  publishedAt: '2026-11-25T06:21:28Z'
  url: >-
    https://github.com/berlint-hub/Yadokari/releases/tag/nightly-ccr-58e2fb45-44q4qa
activity:
  lastSynchronized: '2026-12-17T02:29:08.996Z'
automation:
  sync: true
  github:
    repoEtag: W/"4cbfd1b912f17206cd68b2d3c3e6f6a36cdd36d08af9748a6dedfaaa21d68c42"
    releasesEtag: W/"1d721621bfd5d1608961dcab3ce8312c327ee96a664df398ffe2d6fcfb09da9d"
discovery:
  method: 'fork-network:PalindromicBreadLoaf/ARMSX2-NX'
  confidence: 95
  evidence:
    - README explicitly mentions PlayStation 2
    - published GitHub release present
    - GitHub fork of another repository
    - 'fork lineage traces to indexed PS2 project: PCSX2/pcsx2'
  maturity: prerelease-only
verified: false
featured: false
hidden: false
relationships:
  forkOf: PalindromicBreadLoaf/Yadokari
  source: PCSX2/pcsx2
---
Automatically discovered by PS2SP. Relevance evidence is recorded in frontmatter; human curation can expand this entry without disabling automated repository metadata synchronization.
