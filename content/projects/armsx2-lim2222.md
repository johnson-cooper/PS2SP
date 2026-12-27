---
name: ARMSX2
slug: armsx2-lim2222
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
  repository: lim2222/ARMSX2_taiko
  repositoryId: '1420344860'
repository:
  archived: false
  defaultBranch: master
  stars: 0
  forks: 0
  lastCommit: '2026-12-02T10:19:56Z'
latestRelease:
  tag: TaikoV1.1
  name: ARMSX2_3.0.Taiko1.1
  publishedAt: '2026-12-02T10:19:56Z'
  url: 'https://github.com/lim2222/ARMSX2_taiko/releases/tag/TaikoV1.1'
activity:
  lastSynchronized: '2026-12-27T23:54:02.755Z'
automation:
  sync: true
  github:
    repoEtag: W/"098223c38cf51219a85454dfb9a90fdb6f5da980592f40bc58a7a94b54584a94"
    releasesEtag: W/"df93c57f9f2e5c606823bce958851708bdb7a2059635d186b6e2449a1031a0c7"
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
