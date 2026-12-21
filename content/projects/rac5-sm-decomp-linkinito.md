---
name: rac5-sm-decomp
slug: rac5-sm-decomp-linkinito
summary: >-
  Matching decompilation workspace for Ratchet & Clank: Size Matters (PS2, USA
  SCUS-97615)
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
  repository: Linkinito/rac5-sm-decomp
  repositoryId: '1455489016'
repository:
  archived: false
  defaultBranch: master
  stars: 0
  forks: 0
  lastCommit: '2026-12-13T22:45:03Z'
latestRelease:
  tag: null
  name: null
  publishedAt: null
  url: null
activity:
  lastSynchronized: '2026-12-21T08:57:40.018Z'
automation:
  sync: true
  github:
    repoEtag: W/"0108be88a436163e5988eb852961f997c70c66a14d620b5957aa62ecdaa8b456"
    releasesEtag: '"7772798e72a415f0e68e2e79bcad9f345b8707e2fe126978474ccdfa60d7a84e"'
discovery:
  method: 'incremental:ps2 in:name,description'
  confidence: 100
  evidence:
    - repository description explicitly identifies PS2
    - README explicitly mentions PlayStation 2
    - GitHub fork of another repository
    - 'fork lineage traces to indexed PS2 project: OpenRAC/rac5-sm-decomp'
  maturity: active-unreleased
verified: false
featured: false
hidden: false
relationships:
  forkOf: OpenRAC/rac5-sm-decomp
  source: OpenRAC/rac5-sm-decomp
---
Automatically discovered by PS2SP. Relevance evidence is recorded in frontmatter; human curation can expand this entry without disabling automated repository metadata synchronization.
