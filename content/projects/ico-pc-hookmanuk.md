---
name: ico-pc
slug: ico-pc-hookmanuk
summary: >-
  PC VR port of the ICO (PS2) decompilation (nathanialf/ico): Windows. Contains
  no game data.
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
  repository: hookmanuk/ico-pc
  repositoryId: '1454455464'
repository:
  archived: false
  defaultBranch: main
  stars: 1
  forks: 0
  lastCommit: '2026-11-12T17:28:58Z'
latestRelease:
  tag: v0.11.4-vr-0.1
  name: ICO VR v0.11.4-vr-0.1
  publishedAt: '2026-11-12T17:30:11Z'
  url: 'https://github.com/hookmanuk/ico-pc/releases/tag/v0.11.4-vr-0.1'
activity:
  lastSynchronized: '2026-12-03T13:26:14.843Z'
automation:
  sync: true
  github:
    repoEtag: W/"864194d5b7fa3130a95cd893d7c81b2a570ee32494918bc3609e760d06fea3f1"
    releasesEtag: W/"40fbb4c8892d79f992729bb055b4bdc08850123b119f40a31e257a60897cdc3b"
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
