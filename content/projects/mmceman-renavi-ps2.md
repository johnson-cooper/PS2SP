---
name: mmceman
slug: mmceman-renavi-ps2
summary: >-
  mmceman IOP driver fork for ReNavi (SIO2 queue/mutex fixes, GETFREE,
  OLD_MODLOAD=1, USB DBG_IO console)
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
  repository: ReNavi-ps2/mmceman
  repositoryId: '1487642600'
repository:
  archived: false
  defaultBranch: main
  stars: 0
  forks: 0
  lastCommit: '2026-12-19T09:53:15Z'
latestRelease:
  tag: v0.1.0-preview
  name: mmceman.irx for ReNavi (v0.1.0-preview)
  publishedAt: '2026-12-07T21:49:19Z'
  url: 'https://github.com/ReNavi-ps2/mmceman/releases/tag/v0.1.0-preview'
activity:
  lastSynchronized: '2026-12-26T03:01:27.739Z'
automation:
  sync: true
  github:
    repoEtag: W/"84627a7e7d1b9c53ca26bf600a98b2dfbfe03adf55548f6643a50cee93e5eb06"
    releasesEtag: W/"2f7dcd3ffa2a961f191b6b869ada0793578a5e0448b03508422de3879c55fda3"
discovery:
  method: 'incremental:ps2 in:name,description'
  confidence: 100
  evidence:
    - README explicitly mentions PlayStation 2
    - README contains PS2 development/toolchain evidence
    - published GitHub release present
    - GitHub fork of another repository
    - 'fork lineage traces to indexed PS2 project: ps2-mmce/mmceman'
  maturity: released-active
verified: false
featured: false
hidden: false
relationships:
  forkOf: ps2-mmce/mmceman
  source: ps2-mmce/mmceman
---
Automatically discovered by PS2SP. Relevance evidence is recorded in frontmatter; human curation can expand this entry without disabling automated repository metadata synchronization.
