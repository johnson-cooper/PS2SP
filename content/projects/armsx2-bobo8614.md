---
name: ARMSX2
slug: armsx2-bobo8614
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
  repository: bobo8614/ARMSX2
  repositoryId: '1520161949'
repository:
  archived: false
  defaultBranch: master
  stars: 0
  forks: 0
  lastCommit: '2027-01-01T08:16:02Z'
latestRelease:
  tag: ios-nightly
  name: ARMSX2 iOS Nightly (self-built)
  publishedAt: '2027-01-01T08:16:03Z'
  url: 'https://github.com/bobo8614/ARMSX2/releases/tag/ios-nightly'
activity:
  lastSynchronized: '2027-01-01T10:15:03.011Z'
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
  maturity: prerelease-only
verified: false
featured: false
hidden: false
relationships:
  forkOf: ARMSX2/ARMSX2
  source: PCSX2/pcsx2
---

Automatically discovered by PS2SP. Relevance evidence is recorded in frontmatter; human curation can expand this entry without disabling automated repository metadata synchronization.
