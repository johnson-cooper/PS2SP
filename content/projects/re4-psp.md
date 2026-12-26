---
name: re4_psp
slug: re4-psp
summary: 'Resident Evil 4 (GameCube, G4BE08 debug build)'
categories:
  - utilities
tags:
  - auto-discovered
  - pending-promoted
  - active-unreleased
  - fork
features: []
authors: []
license: null
homepage: null
source:
  provider: github
  repository: bruder-grimm/re4_psp
  repositoryId: '1482764759'
  url: 'https://github.com/bruder-grimm/re4_psp'
repository:
  archived: false
  defaultBranch: main
  stars: 32
  forks: 3
  lastCommit: '2026-12-26T10:43:55Z'
latestRelease:
  tag: v20261226-a95e07c
  name: re4-psp 20261226-a95e07c
  publishedAt: '2026-12-26T10:43:56Z'
  url: 'https://github.com/bruder-grimm/re4_psp/releases/tag/v20261226-a95e07c'
activity:
  lastChecked: '2026-12-20T01:27:27.316Z'
  lastSynchronized: '2026-12-26T20:56:50.873Z'
automation:
  sync: true
  github:
    repoEtag: W/"b87268f668ff1a413d97839a3f6b6eb1f30d3a07719b8f330b5c9f6f9c98cea8"
    releasesEtag: W/"2abaa12f07bff6b2b8bc27c1c90115410b491efc7b7cc58d880d86befb990405"
discovery:
  method: 'pending-promotion:incremental:"PlayStation 2" in:name,description,readme'
  confidence: 75
  evidence:
    - README explicitly mentions PlayStation 2
    - README contains PS2 development/toolchain evidence
    - GitHub fork of another repository
  maturity: active-unreleased
verified: false
featured: false
hidden: false
relationships:
  forkOf: adonis-singh/re4
  source: adonis-singh/re4
---
Automatically promoted from PS2SP's discovery review queue because it met the public catalog threshold. This entry is not yet human-verified; upstream repository and release metadata will continue to synchronize automatically.
