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
  lastCommit: '2026-12-06T01:04:58Z'
latestRelease:
  tag: v1.0.14-rr.1
  name: null
  publishedAt: '2026-11-26T16:08:06Z'
  url: 'https://github.com/RetroReversing/decompdecomp/releases/tag/v1.0.14-rr.1'
activity:
  lastSynchronized: '2026-12-06T07:33:12.613Z'
automation:
  sync: true
  github:
    repoEtag: W/"81cfe8d14e78ed5b1e8796a13a3641fe1b5a465ec153467dd7033e8ae883d8de"
    releasesEtag: W/"1aa9aaaaff96e5515b8edac906b8f646d26f38c3f761ad5141076da0f7315dd2"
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
