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
  lastSynchronized: '2026-12-22T08:57:24.520Z'
automation:
  sync: true
  github:
    repoEtag: W/"c877fdecfb299ac9e8a861d14a341e4c3858fb5148cff6d6d313be21086d524b"
    releasesEtag: '"826494ab4ce7809da7e361b99728a9f74ce2d259c1045d811a2ce72fe92b0795"'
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
