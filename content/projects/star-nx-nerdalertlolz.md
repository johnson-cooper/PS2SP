---
name: STAR-nx
slug: star-nx-nerdalertlolz
summary: >-
  A native Switch version of Shadow Tower Abyss (PS2) by static recompilation
  using your own disc image
categories:
  - preservation
  - development
tags:
  - auto-discovered
  - fork
features: []
authors: []
license: GPL-3.0
homepage: null
source:
  provider: github
  repository: nerdalertlolz/STAR-nx
  repositoryId: '1496827788'
repository:
  archived: false
  defaultBranch: switch-port
  stars: 0
  forks: 0
  lastCommit: '2026-12-15T23:24:43Z'
latestRelease:
  tag: null
  name: null
  publishedAt: null
  url: null
activity:
  lastSynchronized: '2026-12-16T01:34:40.756Z'
automation:
  sync: true
discovery:
  method: 'incremental:ps2 in:name,description'
  confidence: 100
  evidence:
    - repository description explicitly identifies PS2
    - README explicitly mentions PlayStation 2
    - GitHub fork of another repository
    - >-
      fork lineage traces to indexed PS2 project:
      crow15669/STAR-Shadow-Tower-Abyss-Recomp
  maturity: active-unreleased
verified: false
featured: false
hidden: false
relationships:
  forkOf: crow15669/STAR-Shadow-Tower-Abyss-Recomp
  source: crow15669/STAR-Shadow-Tower-Abyss-Recomp
---

Automatically discovered by PS2SP. Relevance evidence is recorded in frontmatter; human curation can expand this entry without disabling automated repository metadata synchronization.
