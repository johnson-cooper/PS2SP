---
name: cinnamon-latest
slug: cinnamon-latest-grayforz2468
summary: >-
  A fork of the open source re-implementation of the YoYo runner (Butterscotch)
  designed for the Nintendo 3DS and Wii U
categories:
  - runtimes
  - engines
tags:
  - auto-discovered
  - ps2
  - gamemaker
  - fork
features: []
authors: []
license: AGPL-3.0
homepage: 'https://project-sunshine-native.github.io/website/'
source:
  provider: github
  repository: Project-Sunshine-Native/cinnamon-runner
  repositoryId: '1333604947'
repository:
  archived: false
  defaultBranch: main
  stars: 69
  forks: 12
  lastCommit: '2026-12-24T06:35:31Z'
latestRelease:
  tag: v1.08
  name: Cinnamon Launcher v1.08
  publishedAt: '2026-12-07T00:45:00Z'
  url: >-
    https://github.com/Project-Sunshine-Native/cinnamon-runner/releases/tag/v1.08
activity:
  lastSynchronized: '2026-12-27T19:48:13.062Z'
automation:
  sync: true
  github:
    repoEtag: W/"ee1923db7325b4f7c5c6a561846a512f143bdb1b1bf7b7a3c9c6973da9acd578"
    releasesEtag: W/"12611adaa3630f02d3aaf9f8285d30c04549d6b223f0e4f109e5bb6e456d7f10"
discovery:
  method: 'incremental:"PlayStation 2" in:name,description,readme'
  confidence: 95
  evidence:
    - README explicitly mentions PlayStation 2
    - GitHub fork of another repository
    - >-
      fork lineage traces to indexed PS2 project:
      ButterscotchRunner/Butterscotch
  maturity: active-wip
verified: false
featured: false
relationships:
  forkOf: ButterscotchRunner/Butterscotch
  source: ButterscotchRunner/Butterscotch
---
Automatically discovered by PS2SP. Relevance evidence is recorded in frontmatter; human curation can expand this entry without disabling automated repository metadata synchronization.
