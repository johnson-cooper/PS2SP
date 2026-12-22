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
  lastCommit: '2026-12-21T23:39:56Z'
latestRelease:
  tag: FakeDS4
  name: RiptOPL FakeDS4 pre-release (USB only)
  publishedAt: '2026-12-21T19:18:53Z'
  url: 'https://github.com/Joivsami/RiptOPL-FakeDS4/releases/tag/FakeDS4'
activity:
  lastSynchronized: '2026-12-22T01:28:23.878Z'
automation:
  sync: true
  github:
    repoEtag: W/"780996d988ccc48a0f1ba0ffe83ce4d0033e10618c984360fb45f1ac015a5c6b"
    releasesEtag: W/"52b0ec20fcef01cec4f3d330c941a26a8bc690ee19945afaa8655e34410a5f86"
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
