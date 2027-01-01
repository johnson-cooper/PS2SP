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
  stars: 4
  forks: 1
  lastCommit: '2026-11-26T17:04:34Z'
latestRelease:
  tag: 01.001.000
  name: ICO for PS5 01.001.000
  publishedAt: '2026-11-26T16:52:57Z'
  url: 'https://github.com/bystritskiy/ico-ps5/releases/tag/01.001.000'
activity:
  lastSynchronized: '2027-01-01T00:37:09.105Z'
automation:
  sync: true
  github:
    repoEtag: W/"db5051281c9e34a7719a3627dedb6ce9e0c4a9a829d762fde817fb6ce1fd0c7b"
    releasesEtag: W/"429f4c3f49b0dc359fd4fd4121c835951f045882c030d9268449359c21fd5b6f"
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
