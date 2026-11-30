---
name: ico-ps5
slug: ico-ps5-bystritskiy
summary: >-
  Native PS5 port of ICO, based on nathanialf/ico-pc. Requires your own PS2 disc
  data.
categories:
  - preservation
  - development
  - ports
  - games
tags:
  - auto-discovered
  - pending-promoted
  - released-active
  - fork
features: []
authors: []
license: null
homepage: null
source:
  provider: github
  repository: bystritskiy/ico-ps5
  repositoryId: '1444512057'
repository:
  archived: false
  defaultBranch: main
  stars: 3
  forks: 0
  lastCommit: '2026-11-26T17:04:34Z'
latestRelease:
  tag: 01.001.000
  name: ICO for PS5 01.001.000
  publishedAt: '2026-11-26T16:52:57Z'
  url: 'https://github.com/bystritskiy/ico-ps5/releases/tag/01.001.000'
activity:
  lastSynchronized: '2026-11-30T00:16:03.507Z'
automation:
  sync: true
  github:
    repoEtag: W/"7bc5eeeeccf3a6f7be14e7961761f04d8b77b791a611f8465f9d0a4ff47f4e8a"
    releasesEtag: W/"4985f0bf63b817b37abc42d75aa70d26ca6d17e98063a877c40367cbf54a426f"
discovery:
  method: 'incremental:ps2 in:name,description'
  confidence: 100
  evidence:
    - repository description explicitly identifies PS2
    - README explicitly mentions PlayStation 2
    - published GitHub release present
    - GitHub fork of another repository
    - 'fork lineage traces to indexed PS2 project: nathanialf/ico-pc'
  maturity: released-active
verified: false
featured: false
hidden: false
relationships:
  forkOf: nathanialf/ico-pc
  source: nathanialf/ico-pc
---
Automatically discovered by PS2SP. Relevance evidence is recorded in frontmatter; human curation can expand this entry without disabling automated repository metadata synchronization.
