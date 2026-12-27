---
name: DarkSoulsPS2
slug: darksoulsps2-matiassa22
summary: >-
  Homebrew PS2 port of Dark Souls Remastered: C/VU1 engine plus exporters that
  read your own copy of the game (no game data included)
categories:
  - ports
  - games
tags:
  - auto-discovered
  - fork
features: []
authors: []
license: GPL-3.0
homepage: null
source:
  provider: github
  repository: matiassa22/DarkSoulsPS2
  repositoryId: '1446473891'
repository:
  archived: false
  defaultBranch: main
  stars: 0
  forks: 0
  lastCommit: '2026-11-05T03:13:09Z'
latestRelease:
  tag: null
  name: null
  publishedAt: null
  url: null
activity:
  lastSynchronized: '2026-12-27T14:38:34.785Z'
automation:
  sync: true
  github:
    repoEtag: W/"bdbbbf1ac35da5fe358ed950a03a63cb507045102390cd1aaad1578e2cd96fbd"
    releasesEtag: '"aa9e9e2511fa2044fe7621245844360a41393fa0d7de6702d8dd0f0e53820266"'
discovery:
  method: 'incremental:"ps2 port" in:name,description,readme'
  confidence: 100
  evidence:
    - repository description explicitly identifies PS2
    - README explicitly mentions PlayStation 2
    - README contains PS2 development/toolchain evidence
    - GitHub fork of another repository
    - 'fork lineage traces to indexed PS2 project: nekomancer01/DarkSoulsPS2'
  maturity: active-wip
verified: false
featured: false
hidden: false
relationships:
  forkOf: nekomancer01/DarkSoulsPS2
  source: nekomancer01/DarkSoulsPS2
---
Automatically discovered by PS2SP. Relevance evidence is recorded in frontmatter; human curation can expand this entry without disabling automated repository metadata synchronization.
