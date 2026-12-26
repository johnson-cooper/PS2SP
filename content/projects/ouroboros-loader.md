---
name: ouroboros-loader
slug: ouroboros-loader
summary: >-
  Next-generation 60 FPS OLED PlayStation 2 launcher with 1:1 3D PS2 Keep-Cases,
  native PDF manuals, live accent colors, and expanded USB controller support.
categories:
  - launchers
  - games
tags:
  - auto-discovered
features: []
authors: []
license: AFL-3.0
homepage: null
source:
  provider: github
  repository: brunausenpai/ouroboros-loader
  repositoryId: '1512240304'
repository:
  archived: false
  defaultBranch: main
  stars: 0
  forks: 0
  lastCommit: '2026-12-26T08:12:02Z'
latestRelease:
  tag: v1.0.0
  name: Ouroboros Loader 1.0
  publishedAt: '2026-12-26T07:35:22Z'
  url: 'https://github.com/brunausenpai/ouroboros-loader/releases/tag/v1.0.0'
activity:
  lastSynchronized: '2026-12-26T10:38:21.377Z'
automation:
  sync: true
discovery:
  method: 'incremental:"ps2 port" in:name,description,readme'
  confidence: 100
  evidence:
    - repository description explicitly identifies PS2
    - README explicitly mentions PlayStation 2
    - README contains PS2 development/toolchain evidence
    - published GitHub release present
    - release contains a PS2-style ELF asset
  maturity: released-active
verified: false
featured: false
hidden: false
---

Automatically discovered by PS2SP. Relevance evidence is recorded in frontmatter; human curation can expand this entry without disabling automated repository metadata synchronization.
