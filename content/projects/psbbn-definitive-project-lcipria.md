---
name: PSBBN-Definitive-Project
slug: psbbn-definitive-project-lcipria
summary: ' The ultimate setup for the PlayStation 2''s internal drive.'
categories:
  - dashboards
  - installers
tags:
  - auto-discovered
  - fork
features: []
authors: []
license: GPL-3.0
homepage: 'https://ko-fi.com/cosmicscale'
source:
  provider: github
  repository: lcipria/PSBBN-Definitive-Project
  repositoryId: '1492415894'
repository:
  archived: false
  defaultBranch: main
  stars: 0
  forks: 0
  lastCommit: '2026-12-21T08:49:47Z'
latestRelease:
  tag: null
  name: null
  publishedAt: null
  url: null
activity:
  lastSynchronized: '2026-12-21T09:41:52.218Z'
automation:
  sync: true
discovery:
  method: 'incremental:"PS2 homebrew" in:name,description,readme'
  confidence: 100
  evidence:
    - repository description explicitly identifies PS2
    - README explicitly mentions PlayStation 2
    - README contains PS2 development/toolchain evidence
    - README identifies PS2 homebrew
    - GitHub fork of another repository
    - >-
      fork lineage traces to indexed PS2 project:
      CosmicScale/PSBBN-Definitive-Project
  maturity: active-unreleased
verified: false
featured: false
hidden: false
relationships:
  forkOf: CosmicScale/PSBBN-Definitive-Project
  source: CosmicScale/PSBBN-Definitive-Project
---

Automatically discovered by PS2SP. Relevance evidence is recorded in frontmatter; human curation can expand this entry without disabling automated repository metadata synchronization.
