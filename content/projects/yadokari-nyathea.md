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
  lastSynchronized: '2026-12-22T01:28:44.670Z'
automation:
  sync: true
  github:
    repoEtag: W/"275b61255d2511f716a0d66a38eb2c5b1f7ead5a765f063909f59536b3d80ad7"
    releasesEtag: W/"96307ae4bcb87cc0bda5f196a9d7d0017722899e50a259494cf16f615de8bc2b"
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
