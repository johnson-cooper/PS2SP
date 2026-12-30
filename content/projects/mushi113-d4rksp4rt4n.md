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
  stars: 1
  forks: 0
  lastCommit: '2026-12-28T13:33:29Z'
latestRelease:
  tag: setup-v1.4
  name: Mushi113 setup 1.4
  publishedAt: '2026-12-28T13:33:29Z'
  url: 'https://github.com/d4rksp4rt4n/Mushi113/releases/tag/setup-v1.4'
activity:
  lastSynchronized: '2026-12-30T06:28:06.954Z'
automation:
  sync: true
  github:
    repoEtag: W/"94ab9160e34e6d844110e608df68ec436f630f8a8811a08270eba76153daaa2e"
    releasesEtag: W/"488252a4edf87e7db8e59d4131ab16f430e9f0a8598ca17be3593967204e27b1"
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
