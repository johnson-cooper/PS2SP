---
name: ARMSX2
slug: armsx2-kryswade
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
  repository: kryswade/ARMSX2
  repositoryId: '1493874577'
repository:
  archived: false
  defaultBranch: ios16-trollstore
  stars: 0
  forks: 0
  lastCommit: '2026-12-13T02:59:27Z'
latestRelease:
  tag: v2.6.1-ios16
  name: ARMSX2 for iOS 16 (v2.6.1-ios16)
  publishedAt: '2026-12-13T01:46:25Z'
  url: 'https://github.com/kryswade/ARMSX2/releases/tag/v2.6.1-ios16'
activity:
  lastSynchronized: '2026-12-13T03:18:38.091Z'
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
  forkOf: ARMSX2/ARMSX2
  source: PCSX2/pcsx2
---

Automatically discovered by PS2SP. Relevance evidence is recorded in frontmatter; human curation can expand this entry without disabling automated repository metadata synchronization.
