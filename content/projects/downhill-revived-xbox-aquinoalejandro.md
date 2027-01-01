---
name: downhill-revived-xbox
slug: downhill-revived-xbox-aquinoalejandro
summary: >-
  A XBOX port of Downhill Domination (PS2), built on a matching decompilation.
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
  repository: aquinoalejandro/downhill-revived-xbox
  repositoryId: '1448175590'
repository:
  archived: false
  defaultBranch: main
  stars: 1
  forks: 0
  lastCommit: '2026-11-06T14:54:51Z'
latestRelease:
  tag: null
  name: null
  publishedAt: null
  url: null
activity:
  lastSynchronized: '2027-01-01T23:39:05.372Z'
automation:
  sync: true
  github:
    repoEtag: W/"689bb66ceea4d7bd94bf6355c19de2565e6fb0e70795a06f3193c6bc797fd965"
    releasesEtag: '"0fbf73d0acae4ea63b3d4c5389cd4cbb9424c0a28e4b8a754e5f64b7a5c00ead"'
discovery:
  method: 'incremental:ps2 in:name,description'
  confidence: 100
  evidence:
    - repository description explicitly identifies PS2
    - README explicitly mentions PlayStation 2
    - GitHub fork of another repository
    - 'fork lineage traces to indexed PS2 project: skuza-oss/downhill-revived'
  maturity: active-unreleased
verified: false
featured: false
hidden: false
relationships:
  forkOf: skuza-oss/downhill-revived
  source: skuza-oss/downhill-revived
---
Automatically discovered by PS2SP. Relevance evidence is recorded in frontmatter; human curation can expand this entry without disabling automated repository metadata synchronization.
