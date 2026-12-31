---
name: ARMSX2
slug: armsx2-solairerocks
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
  repository: SolaireRocks/ARMSX2
  repositoryId: '1448921974'
repository:
  archived: false
  defaultBranch: master
  stars: 0
  forks: 0
  lastCommit: '2026-12-04T17:11:35Z'
latestRelease:
  tag: armsx2-custom-latest
  name: ARMSX2 Custom (custom-73612983)
  publishedAt: '2026-12-04T17:11:36Z'
  url: 'https://github.com/SolaireRocks/ARMSX2/releases/tag/armsx2-custom-latest'
activity:
  lastSynchronized: '2026-12-31T18:46:29.971Z'
automation:
  sync: true
  github:
    repoEtag: W/"be5a03d328288eaec2f11d48b6f06811e553705379e5c91a79cc06e4b48d7725"
    releasesEtag: W/"ced6da370325ad0ba4bdfab079b654e44448af4e2e6c5368da4c0f07bd8a1523"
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
