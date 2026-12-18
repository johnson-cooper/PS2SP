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
  stars: 4
  forks: 0
  lastCommit: '2026-11-24T01:35:19Z'
latestRelease:
  tag: v0.8.10-switch.2
  name: Downhill Revived for Switch 0.8.10-switch.2
  publishedAt: '2026-11-24T01:35:20Z'
  url: 'https://github.com/marmota94/downhill-revived/releases/tag/v0.8.10-switch.2'
activity:
  lastSynchronized: '2026-12-18T13:53:29.746Z'
automation:
  sync: true
  github:
    repoEtag: W/"33fc6177bf25de526345019eee42c812379df314682f3731d49acc557d674709"
    releasesEtag: W/"79bdb6f3365e20b8a3d13be42bc98af07e6f7d6090204f6e68505fb4bb5e5ce1"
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
