---
name: burnout3-rg-rotate
slug: burnout3-rg-rotate-critical20error
summary: >-
  Native Android ARM64 port of Burnout 3: Takedown (PS2 static recompilation)
  optimized for Anbernic RG Rotate — locked 60 VBlanks/s CPU & authentic PS2
  Vulkan renderer
categories:
  - preservation
  - development
  - ports
tags:
  - auto-discovered
  - fork
features: []
authors: []
license: MIT
homepage: 'https://github.com/buberlo/burnout3-rg-rotate'
source:
  provider: github
  repository: Critical20error/burnout3-rg-rotate
  repositoryId: '1517081525'
repository:
  archived: false
  defaultBranch: main
  stars: 0
  forks: 0
  lastCommit: '2026-12-29T19:21:47Z'
latestRelease:
  tag: null
  name: null
  publishedAt: null
  url: null
activity:
  lastSynchronized: '2026-12-30T02:15:39.362Z'
automation:
  sync: true
discovery:
  method: 'incremental:ps2 in:name,description'
  confidence: 100
  evidence:
    - repository description explicitly identifies PS2
    - README contains PS2 development/toolchain evidence
    - README identifies PS2 homebrew
    - GitHub fork of another repository
    - 'fork lineage traces to indexed PS2 project: buberlo/burnout3-rg-rotate'
  maturity: active-wip
verified: false
featured: false
hidden: false
relationships:
  forkOf: buberlo/burnout3-rg-rotate
  source: buberlo/burnout3-rg-rotate
---

Automatically discovered by PS2SP. Relevance evidence is recorded in frontmatter; human curation can expand this entry without disabling automated repository metadata synchronization.
