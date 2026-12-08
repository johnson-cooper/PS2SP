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
  lastCommit: '2026-12-08T00:14:46Z'
latestRelease:
  tag: v2026-Dec-6th
  name: 2026 December 6th Release
  publishedAt: '2026-12-06T16:28:41Z'
  url: 'https://github.com/RetroReversing/decompdecomp/releases/tag/v2026-Dec-6th'
activity:
  lastSynchronized: '2026-12-08T07:43:19.900Z'
automation:
  sync: true
  github:
    repoEtag: W/"91e74a9dadad4e88f030f1a53c0bd2f299e0fef85e453f1ef4e1a7607c958d41"
    releasesEtag: W/"7bd8a549ab84af4afc5cbdfb9a4d7bdde899a5dba4aa2d060cf2a0c2e18ac293"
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
