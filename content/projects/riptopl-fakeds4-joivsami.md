---
name: RiptOPL-FakeDS4
slug: riptopl-fakeds4-joivsami
summary: Proyecto para permitir usar mandos DS4 no originales
categories:
  - loaders
tags:
  - auto-discovered
  - fork
features: []
authors: []
license: AFL-3.0
homepage: 'https://nathanneurotic.github.io/RiptOPL/releases.html'
source:
  provider: github
  repository: Joivsami/RiptOPL-FakeDS4
  repositoryId: '1504937137'
repository:
  archived: false
  defaultBranch: rebuild/main
  stars: 0
  forks: 0
  lastCommit: '2026-12-24T17:31:41Z'
latestRelease:
  tag: v1
  name: RiptOPL FakeDS4 v1 (USB only)
  publishedAt: '2026-12-22T06:39:03Z'
  url: 'https://github.com/Joivsami/RiptOPL-FakeDS4/releases/tag/v1'
activity:
  lastSynchronized: '2026-12-29T01:57:20.231Z'
automation:
  sync: true
  github:
    repoEtag: W/"dbd7d5b32dc8db0fbb1af415c610c8f73bd528a3c24a980d970e1815bd0c0802"
    releasesEtag: W/"fe627673919dbcd7d3400448b2de5c51de757ffebffeff74a10448c17d509979"
discovery:
  method: 'incremental:"PS2 homebrew" in:name,description,readme'
  confidence: 100
  evidence:
    - README explicitly mentions PlayStation 2
    - README contains PS2 development/toolchain evidence
    - README identifies PS2 homebrew
    - GitHub fork of another repository
    - 'fork lineage traces to indexed PS2 project: NathanNeurotic/RiptOPL'
  maturity: active-unreleased
verified: false
featured: false
hidden: false
relationships:
  forkOf: NathanNeurotic/RiptOPL
  source: NathanNeurotic/RiptOPL
---
Automatically discovered by PS2SP. Relevance evidence is recorded in frontmatter; human curation can expand this entry without disabling automated repository metadata synchronization.
