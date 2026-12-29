---
name: Yadokari
slug: yadokari-nyathea
summary: Nintendo Switch 2 Port of ARMSX2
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
  repository: nyathea/OunceSX2
  repositoryId: '1457445040'
repository:
  archived: false
  defaultBranch: main
  stars: 4
  forks: 1
  lastCommit: '2026-11-23T18:37:15Z'
latestRelease:
  tag: '1.1'
  name: v1.1
  publishedAt: '2026-11-23T18:26:08Z'
  url: 'https://github.com/nyathea/OunceSX2/releases/tag/1.1'
activity:
  lastSynchronized: '2026-12-29T01:57:42.676Z'
automation:
  sync: true
  github:
    repoEtag: W/"39610ada986de042fdc383236662a3efa494e789df12d1650c4710272a2d35be"
    releasesEtag: W/"f23e982523038c9a09af33884d4a9a639e2ca8d923e66ebf818c98f148e2e7c3"
discovery:
  method: 'incremental:"PlayStation 2" in:name,description,readme'
  confidence: 95
  evidence:
    - README explicitly mentions PlayStation 2
    - published GitHub release present
    - GitHub fork of another repository
    - 'fork lineage traces to indexed PS2 project: PCSX2/pcsx2'
  maturity: released-active
verified: false
featured: false
hidden: false
relationships:
  forkOf: PalindromicBreadLoaf/Yadokari
  source: PCSX2/pcsx2
---
Automatically discovered by PS2SP. Relevance evidence is recorded in frontmatter; human curation can expand this entry without disabling automated repository metadata synchronization.
