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
  stars: 5
  forks: 1
  lastCommit: '2026-11-23T18:37:15Z'
latestRelease:
  tag: '1.1'
  name: v1.1
  publishedAt: '2026-11-23T18:26:08Z'
  url: 'https://github.com/nyathea/OunceSX2/releases/tag/1.1'
activity:
  lastSynchronized: '2026-12-16T01:14:43.440Z'
automation:
  sync: true
  github:
    repoEtag: W/"c4bcce9376072fa0f7f5efca5fae1e800c3aa168cff67d511c575c35e4daa87e"
    releasesEtag: W/"008aad6a8199ea349bcb608492cfddbcf5d6532ea5e4b813e13e0e6448298a1c"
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
