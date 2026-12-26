---
name: linux
slug: linux-hubix94
summary: 'Linux 2.2, 2.6, 3.x, 4.x and 5.x kernels for the PlayStation 2.'
categories:
  - utilities
tags:
  - fork
  - auto-discovered
features: []
authors: []
license: null
homepage: null
source:
  provider: github
  repository: hubix94/linux
  repositoryId: '1358303512'
repository:
  archived: false
  defaultBranch: ps2-main
  stars: 1
  forks: 0
  lastCommit: '2026-09-07T10:37:11Z'
latestRelease:
  tag: null
  name: null
  publishedAt: null
  url: null
activity:
  lastSynchronized: '2026-12-26T16:26:57.806Z'
automation:
  sync: true
  github:
    repoEtag: W/"183d1ba09d55a62a467f7929898c2f32795eedeaff02cad7f5efc4867addbead"
    releasesEtag: '"d577921f80b0479bba08fbdf5bba3778605909fb029eb73953eb5bc96a5854f5"'
discovery:
  method: 'fork-network:frno7/linux'
  confidence: 100
  evidence:
    - repository description explicitly identifies PS2
    - README explicitly mentions PlayStation 2
    - GitHub fork of another repository
    - 'fork lineage traces to indexed PS2 project: torvalds/linux'
  maturity: active-unreleased
verified: false
featured: false
hidden: false
relationships:
  forkOf: frno7/linux
  source: torvalds/linux
---
Automatically discovered by PS2SP. Relevance evidence is recorded in frontmatter; human curation can expand this entry without disabling automated repository metadata synchronization.
