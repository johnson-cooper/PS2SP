---
name: ARMSX2
slug: armsx2-aequis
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
  repository: aequis/ARMSX2
  repositoryId: '1485167841'
repository:
  archived: false
  defaultBranch: quest-vr
  stars: 0
  forks: 0
  lastCommit: '2026-12-06T00:32:34Z'
latestRelease:
  tag: quest-vr-2.6.1-v1
  name: Quest VR 2.6.1 v1
  publishedAt: '2026-12-06T00:32:35Z'
  url: 'https://github.com/aequis/ARMSX2/releases/tag/quest-vr-2.6.1-v1'
activity:
  lastSynchronized: '2026-12-06T01:15:11.752Z'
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
