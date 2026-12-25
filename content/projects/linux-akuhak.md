---
name: linux
slug: linux-akuhak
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
  repository: AKuHAK/linux
  repositoryId: '489981730'
repository:
  archived: false
  defaultBranch: ps2-main
  stars: 1
  forks: 0
  lastCommit: '2022-05-18T11:55:22Z'
latestRelease:
  tag: null
  name: null
  publishedAt: null
  url: null
activity:
  lastSynchronized: '2026-12-25T22:57:00.132Z'
automation:
  sync: true
  github:
    repoEtag: W/"8fe692184b957284accab9fa888f8fb665089abf924d0cc6b1768b350d22e59e"
    releasesEtag: '"fe0a4442813a38bdf2664427981d6fca936a3f2bb9df82d881ba16e5d3aee62b"'
discovery:
  method: 'fork-network:frno7/linux'
  confidence: 100
  evidence:
    - repository description explicitly identifies PS2
    - README explicitly mentions PlayStation 2
    - GitHub fork of another repository
    - 'fork lineage traces to indexed PS2 project: torvalds/linux'
  maturity: dormant-unreleased
verified: false
featured: false
hidden: false
relationships:
  forkOf: frno7/linux
  source: torvalds/linux
---
Automatically discovered by PS2SP. Relevance evidence is recorded in frontmatter; human curation can expand this entry without disabling automated repository metadata synchronization.
