---
name: Mushi113
slug: mushi113-d4rksp4rt4n
summary: >-
  PC port of the PS2 game Simple 2000 Vol. 113: The Tairyou Jigoku (The Swarming
  Hell), built from your own disc with PS2Recomp
categories:
  - preservation
  - development
tags:
  - auto-discovered
  - pending-promoted
  - prerelease-only
  - fork
features: []
authors: []
license: GPL-3.0
homepage: null
source:
  provider: github
  repository: d4rksp4rt4n/Mushi113
  repositoryId: '1513401822'
repository:
  archived: false
  defaultBranch: mushi113
  stars: 0
  forks: 0
  lastCommit: '2026-12-28T03:00:26Z'
latestRelease:
  tag: setup-v1.3
  name: Mushi113 setup 1.3
  publishedAt: '2026-12-28T03:00:27Z'
  url: 'https://github.com/d4rksp4rt4n/Mushi113/releases/tag/setup-v1.3'
activity:
  lastSynchronized: '2026-12-28T06:34:21.467Z'
automation:
  sync: true
  github:
    repoEtag: W/"369170a138805e565015c70f5af758a3fc960234eca8a0e008a07e6146a22313"
    releasesEtag: W/"b85edba686d7b9be8e311a32cb2b5332830520843bcab7ba89dea9bb7ccb8b53"
discovery:
  method: 'incremental:ps2 in:name,description'
  confidence: 100
  evidence:
    - repository description explicitly identifies PS2
    - README explicitly mentions PlayStation 2
    - published GitHub release present
    - GitHub fork of another repository
    - 'fork lineage traces to indexed PS2 project: ran-j/PS2Recomp'
  maturity: released-active
verified: false
featured: false
hidden: false
relationships:
  forkOf: ran-j/PS2Recomp
  source: ran-j/PS2Recomp
---
Automatically discovered by PS2SP. Relevance evidence is recorded in frontmatter; human curation can expand this entry without disabling automated repository metadata synchronization.
