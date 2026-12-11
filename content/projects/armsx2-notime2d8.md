---
name: ARMSX2
slug: armsx2-notime2d8
summary: ARMSX2 - The Playstation 2 Emulator for ARM64 Platforms
categories:
  - emulators
tags:
  - auto-discovered
  - fork
features: []
authors: []
license: GPL-3.0
homepage: 'https://armsx2.net/'
source:
  provider: github
  repository: notime2d8/ARMSX2
  repositoryId: '1482617570'
repository:
  archived: false
  defaultBranch: armsx2-woa
  stars: 0
  forks: 0
  lastCommit: '2026-12-04T15:24:23Z'
latestRelease:
  tag: null
  name: null
  publishedAt: null
  url: null
activity:
  lastSynchronized: '2026-12-11T20:53:50.781Z'
automation:
  sync: true
  github:
    repoEtag: W/"84fa44d34b7eab03b2885c8487e94ed0c77f3d667f9931f601a7b645de013229"
    releasesEtag: '"963eca3d3ccf91cc1392c9d1e5fc140207718fc467aa377a73d244d2e6c33d58"'
discovery:
  method: 'incremental:"PlayStation 2" in:name,description,readme'
  confidence: 100
  evidence:
    - repository description explicitly identifies PS2
    - README explicitly mentions PlayStation 2
    - GitHub fork of another repository
    - 'fork lineage traces to indexed PS2 project: PCSX2/pcsx2'
  maturity: active-unreleased
verified: false
featured: false
hidden: false
relationships:
  forkOf: ARMSX2/ARMSX2
  source: PCSX2/pcsx2
---
Automatically discovered by PS2SP. Relevance evidence is recorded in frontmatter; human curation can expand this entry without disabling automated repository metadata synchronization.
