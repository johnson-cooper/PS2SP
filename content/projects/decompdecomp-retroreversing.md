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
  lastCommit: '2026-12-14T07:51:46Z'
latestRelease:
  tag: v1.0.15-rr.1
  name: null
  publishedAt: '2026-12-12T01:18:07Z'
  url: 'https://github.com/RetroReversing/decompdecomp/releases/tag/v1.0.15-rr.1'
activity:
  lastSynchronized: '2026-12-14T07:54:21.955Z'
automation:
  sync: true
  github:
    repoEtag: W/"216f21d468cb8f1137609902849865aeea2e887577e43ac41393de2af2fabd95"
    releasesEtag: W/"acd61274227fdc055b29513cb69a97d18c48bfa8834bf282c0460303847423f2"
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
