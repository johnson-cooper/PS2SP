---
name: Stationplay2EMU
slug: stationplay2emu-blaze1burn2
summary: 'PCSX2 - The Playstation 2 Emulator fork '
categories:
  - emulators
tags:
  - auto-discovered
  - fork
features: []
authors: []
license: GPL-3.0
homepage: 'https://pcsx2.net'
source:
  provider: github
  repository: Blaze1burn2/Stationplay2EMU
  repositoryId: '1148753570'
repository:
  archived: false
  defaultBranch: master
  stars: 1
  forks: 0
  lastCommit: '2026-11-20T13:53:04Z'
latestRelease:
  tag: '1.0'
  name: 2-3-2026
  publishedAt: '2026-02-03T11:35:32Z'
  url: 'https://github.com/Blaze1burn2/Stationplay2EMU/releases/tag/1.0'
activity:
  lastSynchronized: '2026-12-17T16:38:09.917Z'
automation:
  sync: true
  github:
    repoEtag: W/"e6acfd8fe71e94697697eb56644905718297d47ac139b90e452f93f1a2f29bd1"
    releasesEtag: W/"48fb1a3de5d497bc632116ab2d98ed2b75f2e786748e51fe3ce649eea741ce39"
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
relationships:
  forkOf: PCSX2/pcsx2
  source: PCSX2/pcsx2
---
Automatically discovered by PS2SP. Relevance evidence is recorded in frontmatter; human curation can expand this entry without disabling automated repository metadata synchronization.
