---
name: open-splashdown
slug: open-splashdown-itzferret
summary: >-
  Matching decompilation of Splashdown (PS2, 2001) and a native Linux port +
  MacOS + Windows support
categories:
  - preservation
  - development
  - ports
tags:
  - auto-discovered
  - fork
features: []
authors: []
license: null
homepage: null
source:
  provider: github
  repository: ItZFerret/open-splashdown
  repositoryId: '1456114932'
repository:
  archived: false
  defaultBranch: main
  stars: 2
  forks: 0
  lastCommit: '2026-11-13T13:55:10Z'
latestRelease:
  tag: v0.1-test1
  name: PC port test build 1
  publishedAt: '2026-11-13T13:55:10Z'
  url: 'https://github.com/ItZFerret/open-splashdown/releases/tag/v0.1-test1'
activity:
  lastSynchronized: '2026-12-29T23:40:52.468Z'
automation:
  sync: true
  github:
    repoEtag: W/"5c152bbb56404c6c38b31dcfccc379d49d1de702240ab07b92722d99d37247f6"
    releasesEtag: W/"36532f7cda643a84ea1ba83da3e7103b943e42c68df637f2bd507cebb01b8d15"
discovery:
  method: 'incremental:ps2 in:name,description'
  confidence: 100
  evidence:
    - repository description explicitly identifies PS2
    - README explicitly mentions PlayStation 2
    - GitHub fork of another repository
    - 'fork lineage traces to indexed PS2 project: CoastRedWood/splashdown'
  maturity: active-unreleased
verified: false
featured: false
hidden: false
relationships:
  forkOf: CoastRedWood/splashdown
  source: CoastRedWood/splashdown
---
Automatically discovered by PS2SP. Relevance evidence is recorded in frontmatter; human curation can expand this entry without disabling automated repository metadata synchronization.
