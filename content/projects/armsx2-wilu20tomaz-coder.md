---
name: ARMSX2
slug: armsx2-wilu20tomaz-coder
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
  repository: wilu20tomaz-coder/ARMSX2
  repositoryId: '1426269571'
repository:
  archived: false
  defaultBranch: master
  stars: 0
  forks: 0
  lastCommit: '2026-10-19T23:32:55Z'
latestRelease:
  tag: zodiaco-1
  name: ARMSX2 Zodíaco (build 1)
  publishedAt: '2026-10-19T23:32:55Z'
  url: 'https://github.com/wilu20tomaz-coder/ARMSX2/releases/tag/zodiaco-1'
activity:
  lastSynchronized: '2026-12-29T18:01:28.110Z'
automation:
  sync: true
  github:
    repoEtag: W/"38e10f8103ee6cc6222b52ddc27da677bd76236e62040dabf1e2461f47c467bd"
    releasesEtag: W/"5f81cac37ce9eca3e277739c3b9155f266975f780142c4cc4a3b16de4e2428c8"
discovery:
  method: 'incremental:"PlayStation 2" in:name,description,readme'
  confidence: 100
  evidence:
    - repository description explicitly identifies PS2
    - README explicitly mentions PlayStation 2
    - published GitHub release present
    - GitHub fork of another repository
    - 'fork lineage traces to indexed PS2 project: PCSX2/pcsx2'
  maturity: released-active
verified: false
featured: false
hidden: false
relationships:
  forkOf: ARMSX2/ARMSX2
  source: PCSX2/pcsx2
---
Automatically discovered by PS2SP. Relevance evidence is recorded in frontmatter; human curation can expand this entry without disabling automated repository metadata synchronization.
