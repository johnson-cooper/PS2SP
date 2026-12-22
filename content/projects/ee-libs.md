---
name: ee-libs
slug: ee-libs
summary: >-
  Open PlayStation 2 Emotion Engine runtime libraries, compatible with version
  2.4.2: libkernl, libgraph, libdma, libcdvd, libmc, libpad, libipu, libmpeg and
  libscf
categories:
  - libraries
  - development
  - runtimes
tags:
  - auto-discovered
features: []
authors: []
license: CC0-1.0
homepage: null
source:
  provider: github
  repository: Joseph-DiGiovanni/ee-libs
  repositoryId: '1506620825'
repository:
  archived: false
  defaultBranch: main
  stars: 0
  forks: 0
  lastCommit: '2026-12-22T05:35:20Z'
latestRelease:
  tag: null
  name: null
  publishedAt: null
  url: null
activity:
  lastSynchronized: '2026-12-22T09:34:40.422Z'
automation:
  sync: true
discovery:
  method: 'incremental:ps2sdk in:name,description,readme'
  confidence: 100
  evidence:
    - repository description explicitly identifies PS2
    - README explicitly mentions PlayStation 2
    - README contains PS2 development/toolchain evidence
  maturity: active-unreleased
verified: false
featured: false
hidden: false
---

Automatically discovered by PS2SP. Relevance evidence is recorded in frontmatter; human curation can expand this entry without disabling automated repository metadata synchronization.
