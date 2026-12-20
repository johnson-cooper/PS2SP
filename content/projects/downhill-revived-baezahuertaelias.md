---
name: downhill-revived
slug: downhill-revived-baezahuertaelias
summary: >-
  A PC port of Downhill Domination (PS2), built on a matching decompilation.
  Bring your own disc.
categories:
  - preservation
  - development
  - ports
tags:
  - auto-discovered
  - fork
features: []
authors: []
license: GPL-3.0
homepage: 'https://downhill-revived.pages.dev'
source:
  provider: github
  repository: marmota94/downhill-revived
  repositoryId: '1448384806'
repository:
  archived: false
  defaultBranch: main
  stars: 5
  forks: 1
  lastCommit: '2026-11-24T01:35:19Z'
latestRelease:
  tag: v0.8.10-switch.2
  name: Downhill Revived for Switch 0.8.10-switch.2
  publishedAt: '2026-11-24T01:35:20Z'
  url: 'https://github.com/marmota94/downhill-revived/releases/tag/v0.8.10-switch.2'
activity:
  lastSynchronized: '2026-12-20T13:20:37.149Z'
automation:
  sync: true
  github:
    repoEtag: W/"0f8d5f9b7752e81034a7c476ac7bc7e05bcf56ed61ae853f836f8a9d8a3c59d1"
    releasesEtag: W/"f539155a5309c09127d4bafadf7779defa5d3ac8ef9688007a3471dd9798f2c5"
discovery:
  method: 'incremental:ps2 in:name,description'
  confidence: 100
  evidence:
    - repository description explicitly identifies PS2
    - README explicitly mentions PlayStation 2
    - README contains PS2 development/toolchain evidence
    - GitHub fork of another repository
    - 'fork lineage traces to indexed PS2 project: skuza-oss/downhill-revived'
  maturity: active-wip
verified: false
featured: false
hidden: false
relationships:
  forkOf: skuza-oss/downhill-revived
  source: skuza-oss/downhill-revived
---
Automatically discovered by PS2SP. Relevance evidence is recorded in frontmatter; human curation can expand this entry without disabling automated repository metadata synchronization.
