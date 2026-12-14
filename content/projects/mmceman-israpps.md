---
name: mmceman
slug: mmceman-israpps
summary: >-
  IOP kernel modules and manager for MMCE hardware devices on PlayStation 2,
  enabling memory card switching and Game ID integration.
categories:
  - hardware
  - drivers
tags:
  - auto-discovered
  - fork
features: []
authors: []
license: MIT
homepage: null
source:
  provider: github
  repository: israpps/mmceman
  repositoryId: '922711275'
repository:
  archived: false
  defaultBranch: main
  stars: 1
  forks: 0
  lastCommit: '2026-12-01T00:41:50Z'
latestRelease:
  tag: latest
  name: Latest mmceman IRX driver
  publishedAt: '2026-12-01T00:41:52Z'
  url: 'https://github.com/israpps/mmceman/releases/tag/latest'
activity:
  lastSynchronized: '2026-12-14T07:55:01.721Z'
automation:
  sync: true
  github:
    repoEtag: W/"f837d3ce578c2d9b0c515ed92873902928494346794cedf55c2098e193ae2524"
    releasesEtag: W/"d51d0271b5c2358432628a5baa578fe285a27839d4968096d188cdede06006de"
discovery:
  method: 'fork-network:ps2-mmce/mmceman'
  confidence: 100
  evidence:
    - README explicitly mentions PlayStation 2
    - README contains PS2 development/toolchain evidence
    - published GitHub release present
    - GitHub fork of another repository
    - 'fork lineage traces to indexed PS2 project: ps2-mmce/mmceman'
  maturity: prerelease-only
verified: false
featured: false
relationships:
  forkOf: ps2-mmce/mmceman
  source: ps2-mmce/mmceman
---
Automatically discovered by PS2SP. Relevance evidence is recorded in frontmatter; human curation can expand this entry without disabling automated repository metadata synchronization.
