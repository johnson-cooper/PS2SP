---
name: decompdecomp
slug: decompdecomp-risner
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
  repository: risner/decompdecomp
  repositoryId: '1434268247'
repository:
  archived: false
  defaultBranch: main
  stars: 0
  forks: 0
  lastCommit: '2026-12-26T20:35:17Z'
latestRelease:
  tag: v1.0.11-alpha.3.post316
  name: v1.0.11-alpha.3.post316
  publishedAt: '2026-12-10T23:06:21Z'
  url: 'https://github.com/risner/decompdecomp/releases/tag/v1.0.11-alpha.3.post316'
activity:
  lastSynchronized: '2026-12-27T00:49:48.672Z'
automation:
  sync: true
  github:
    repoEtag: W/"d2988b5476ec4b680ef42079d64c6e288bb793557863f45238624ea2120513f7"
    releasesEtag: W/"fa8b50f2febd2e4661cac5bda57dc43759d1c7498dd42490863810791081e9d5"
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
