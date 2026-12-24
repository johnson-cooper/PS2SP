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
  repository: icey9527/ARMSX2
  repositoryId: '1510169877'
repository:
  archived: false
  defaultBranch: ios15-compat
  stars: 0
  forks: 0
  lastCommit: '2026-12-24T17:43:57Z'
latestRelease:
  tag: v2.6.1-ios15-compat
  name: ARMSX2 for iOS 15 (v2.6.1-ios15-compat)
  publishedAt: '2026-12-24T15:24:22Z'
  url: 'https://github.com/icey9527/ARMSX2/releases/tag/v2.6.1-ios15-compat'
activity:
  lastSynchronized: '2026-12-24T17:56:33.565Z'
automation:
  sync: true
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
