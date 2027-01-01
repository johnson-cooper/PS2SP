---
name: armsx2-libretro
slug: armsx2-libretro-wizzardsk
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
  repository: WizzardSK/armsx2-libretro
  repositoryId: '1351467280'
repository:
  archived: false
  defaultBranch: master
  stars: 0
  forks: 0
  lastCommit: '2026-11-11T07:29:50Z'
latestRelease:
  tag: android-test
  name: Android test build (2bc39be)
  publishedAt: '2026-09-09T21:20:03Z'
  url: 'https://github.com/WizzardSK/armsx2-libretro/releases/tag/android-test'
activity:
  lastSynchronized: '2027-01-01T00:36:31.387Z'
automation:
  sync: true
  github:
    repoEtag: W/"0d013ee209f55a3adf5182ea8dd6d8fab96dc7cac368b0a4e9e0bb42e84ffbf3"
    releasesEtag: W/"ea5445b7cc759f9f832aec1dac6159938a5c74f6f3440863d636e474a338b52a"
discovery:
  method: 'fork-network:ARMSX2/ARMSX2'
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
