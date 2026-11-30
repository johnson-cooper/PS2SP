---
name: rac4-decomp
slug: rac4-decomp-decompile-tech
summary: 'Matching decompilation of Ratchet: Deadlocked (2005, PS2)'
categories:
  - preservation
  - development
tags:
  - auto-discovered
  - fork
features: []
authors: []
license: GPL-3.0
homepage: 'https://openrac.dev/'
source:
  provider: github
  repository: decompile-tech/rac4-decomp
  repositoryId: '1435293028'
repository:
  archived: false
  defaultBranch: main
  stars: 0
  forks: 0
  lastCommit: '2026-10-24T10:06:55Z'
latestRelease:
  tag: null
  name: null
  publishedAt: null
  url: null
activity:
  lastSynchronized: '2026-11-30T08:36:06.477Z'
automation:
  sync: true
  github:
    repoEtag: W/"de35b3ce926ca0a16fa50651e66a7f46d8d2040027e925697f8715074836ea84"
    releasesEtag: '"db1237dfe1b5907793334342b8a48a46b6ddaab9ced38e089d0edf9af999adfe"'
discovery:
  method: 'fork-network:OpenRAC/rac-deadlocked-decomp'
  confidence: 100
  evidence:
    - repository description explicitly identifies PS2
    - README explicitly mentions PlayStation 2
    - README contains PS2 development/toolchain evidence
    - GitHub fork of another repository
    - 'fork lineage traces to indexed PS2 project: OpenRAC/rac4-decomp'
  maturity: active-unreleased
verified: false
featured: false
hidden: false
relationships:
  forkOf: OpenRAC/rac4-decomp
  source: OpenRAC/rac4-decomp
---
Automatically discovered by PS2SP. Relevance evidence is recorded in frontmatter; human curation can expand this entry without disabling automated repository metadata synchronization.
