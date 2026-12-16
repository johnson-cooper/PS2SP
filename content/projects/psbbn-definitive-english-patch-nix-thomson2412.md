---
name: PSBBN-Definitive-English-Patch-Nix
slug: psbbn-definitive-english-patch-nix-thomson2412
summary: >-
  A full English translation of the stock Japanese PlayStation Broadband
  Navigator (PSBBN) software with large drive support
categories:
  - dashboards
  - installers
tags:
  - auto-discovered
  - fork
features: []
authors: []
license: GPL-3.0
homepage: null
source:
  provider: github
  repository: Thomson2412/PSBBN-Definitive-English-Patch-Nix
  repositoryId: '1030312137'
repository:
  archived: false
  defaultBranch: main
  stars: 0
  forks: 0
  lastCommit: '2026-10-01T10:24:16Z'
latestRelease:
  tag: null
  name: null
  publishedAt: null
  url: null
activity:
  lastSynchronized: '2026-12-16T12:27:38.929Z'
automation:
  sync: true
  github:
    repoEtag: W/"6690f29ec0ddcdfa6c1661084dd0a3d78fc79da4411dbd195aa55c51be7f23c8"
    releasesEtag: '"4cae17b0b589d18f9b290ac5d39d40523eec6cf2a6e85c21229bcfb6ae0984ff"'
discovery:
  method: 'incremental:"PS2 homebrew" in:name,description,readme'
  confidence: 95
  evidence:
    - README explicitly mentions PlayStation 2
    - README identifies PS2 homebrew
    - GitHub fork of another repository
    - >-
      fork lineage traces to indexed PS2 project:
      CosmicScale/PSBBN-Definitive-Project
  maturity: active-unreleased
verified: false
featured: false
relationships:
  forkOf: CosmicScale/PSBBN-Definitive-Project
  source: CosmicScale/PSBBN-Definitive-Project
---
Automatically discovered by PS2SP. Relevance evidence is recorded in frontmatter; human curation can expand this entry without disabling automated repository metadata synchronization.
