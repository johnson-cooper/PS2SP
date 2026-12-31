---
name: ARMSX2
slug: armsx2-icey9527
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
  repository: iOS15Ports/ARMSX2-iOS15
  repositoryId: '1510169877'
repository:
  archived: false
  defaultBranch: ios15
  stars: 0
  forks: 0
  lastCommit: '2026-12-28T16:49:32Z'
latestRelease:
  tag: v2.6.1-ios15
  name: v2.6.1-ios15
  publishedAt: '2026-12-26T11:14:41Z'
  url: 'https://github.com/iOS15Ports/ARMSX2-iOS15/releases/tag/v2.6.1-ios15'
activity:
  lastSynchronized: '2026-12-31T02:43:06.791Z'
automation:
  sync: true
  github:
    repoEtag: W/"640a23ea7f7ceec05504dd855a84a8c87a754a903368b281f3a125587086ecf7"
    releasesEtag: W/"02f9c22ad339af14d626b184e4a8569be7af7ba3e5314bc7a234c45c164689de"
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
  forkOf: kryswade/ARMSX2
  source: PCSX2/pcsx2
---
Automatically discovered by PS2SP. Relevance evidence is recorded in frontmatter; human curation can expand this entry without disabling automated repository metadata synchronization.
