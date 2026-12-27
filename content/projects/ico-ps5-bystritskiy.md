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
  lastSynchronized: '2026-12-27T00:50:04.787Z'
automation:
  sync: true
  github:
    repoEtag: W/"359ba6ecac0ca91f4e0a4d455cf9fd70368f42d2b05ecfaee46bf2b823acf188"
    releasesEtag: W/"453e97011322d92927aab9e9db2b45806a304ee91b71ebe5f697a0ec97d6274f"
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
