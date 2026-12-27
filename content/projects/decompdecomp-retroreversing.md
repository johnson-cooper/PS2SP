---
name: decompdecomp
slug: decompdecomp-retroreversing
summary: >-
  A desktop app where AI agents decompile the games you own into C/C++ that
  rebuilds them byte for byte. 
categories:
  - preservation
  - development
tags:
  - auto-discovered
  - pending-promoted
  - historical-or-discontinued
  - fork
features: []
authors: []
license: AGPL-3.0
homepage: 'http://decomp.ndelic.com/'
source:
  provider: github
  repository: RetroReversing/decompdecomp
  repositoryId: '1431103937'
repository:
  archived: false
  defaultBranch: main
  stars: 14
  forks: 4
  lastCommit: '2026-12-27T07:15:26Z'
latestRelease:
  tag: v2026-Dec-22nd
  name: null
  publishedAt: '2026-12-22T13:54:29Z'
  url: 'https://github.com/RetroReversing/decompdecomp/releases/tag/v2026-Dec-22nd'
activity:
  lastSynchronized: '2026-12-27T07:15:47.839Z'
automation:
  sync: true
  github:
    repoEtag: W/"7e3ee1f7372ed3acb7e887c82ee5803db7c899dc235b8f2e2c990993acf6537e"
    releasesEtag: W/"648ef6f2cf77149547a1630a31b5c5a20d500983b9ecae257e518f67bcdca307"
discovery:
  method: 'incremental:"PlayStation 2" in:name,description,readme'
  confidence: 100
  evidence:
    - README explicitly mentions PlayStation 2
    - README contains PS2 development/toolchain evidence
    - GitHub fork of another repository
    - 'fork lineage traces to indexed PS2 project: i12bp8/decomp.wtf'
  maturity: active-unreleased
verified: false
featured: false
hidden: false
relationships:
  forkOf: n-delic/decompdecomp
  source: i12bp8/decomp.wtf
---
Automatically discovered by PS2SP. Relevance evidence is recorded in frontmatter; human curation can expand this entry without disabling automated repository metadata synchronization.
