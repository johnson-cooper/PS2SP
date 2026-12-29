---
name: ARMSX2
slug: armsx2-ripestore
summary: ARMSX2 - The Playstation 2 Emulator for ARM64 Platforms
categories:
  - emulators
tags:
  - auto-discovered
  - fork
features: []
authors: []
license: null
homepage: 'https://armsx2.net/'
source:
  provider: github
  repository: RipeStore/ARMSX2
  repositoryId: '1086166239'
repository:
  archived: false
  defaultBranch: master
  stars: 0
  forks: 0
  lastCommit: '2025-11-08T09:09:03Z'
latestRelease:
  tag: com.nanodata.armsx2-nightly-1.0.4-20251108-0909
  name: Nightly Build (DEBUG - 1.0.4) - 20251108-0909
  publishedAt: '2025-11-08T09:09:03Z'
  url: >-
    https://github.com/RipeStore/ARMSX2/releases/tag/com.nanodata.armsx2-nightly-1.0.4-20251108-0909
activity:
  lastSynchronized: '2026-12-29T01:54:47.382Z'
automation:
  sync: true
  github:
    repoEtag: W/"84acf1e29a2c964fc25240f25cc92568c0b34d574f8af1a9fe7b9d3e2704d2b8"
    releasesEtag: W/"234d8e1e947b34a2db44dd7252f8d9c0a19b8778cfa965340e70706b6cba7d09"
discovery:
  method: 'fork-network:ARMSX2/ARMSX2'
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
