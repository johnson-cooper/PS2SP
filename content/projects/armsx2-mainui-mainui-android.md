---
name: ARMSX2-mainui
slug: armsx2-mainui-mainui-android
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
  repository: MainUI-Android/ARMSX2-mainui
  repositoryId: '1454347712'
repository:
  archived: false
  defaultBranch: master
  stars: 0
  forks: 0
  lastCommit: '2026-12-27T17:10:18Z'
latestRelease:
  tag: 3.0.6-mainui
  name: 3.0.6 (MainUI)
  publishedAt: '2026-12-25T17:30:33Z'
  url: 'https://github.com/MainUI-Android/ARMSX2-mainui/releases/tag/3.0.6-mainui'
activity:
  lastSynchronized: '2026-12-29T23:39:06.559Z'
automation:
  sync: true
  github:
    repoEtag: W/"374dc7e337b6ce5131f8dab08b2676bbdd83c2f06013957638c35203f1e52f48"
    releasesEtag: W/"c95af1b283a84b80e2ec45b6ae9192dda375e50071b72656831d3c3afb995492"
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
