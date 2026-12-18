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
  lastCommit: '2026-12-17T20:39:36Z'
latestRelease:
  tag: v1.0.11-alpha.3.post316
  name: v1.0.11-alpha.3.post316
  publishedAt: '2026-12-10T23:06:21Z'
  url: 'https://github.com/risner/decompdecomp/releases/tag/v1.0.11-alpha.3.post316'
activity:
  lastSynchronized: '2026-12-18T00:37:36.675Z'
automation:
  sync: true
  github:
    repoEtag: W/"a5f624b87d27b119683ea9f71f03357c20585c6f1747d3d83d9df0589f994b98"
    releasesEtag: W/"c11439327fa421969030edb6084a5372052ebb37486ea1c7028169fb2c711224"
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
