---
name: XBSX2
slug: xbsx2-xboxemulationhub
summary: XBSX2 UWP/WinRT - The PlayStation 2 Emulator for Xbox Series/Xbox One
categories:
  - emulators
tags:
  - auto-discovered
  - fork
features: []
authors: []
license: GPL-3.0
homepage: 'https://wiki.sternserv.xyz/docs/emulation/xbsx2-guide'
source:
  provider: github
  repository: XboxEmulationHub/XBSX2
  repositoryId: '1079774068'
repository:
  archived: false
  defaultBranch: master
  stars: 143
  forks: 24
  lastCommit: '2026-11-01T21:57:20Z'
latestRelease:
  tag: v2.0.9.2
  name: v2.0.9.2 Release
  publishedAt: '2026-10-20T15:04:47Z'
  url: 'https://github.com/XboxEmulationHub/XBSX2/releases/tag/v2.0.9.2'
activity:
  lastSynchronized: '2026-12-16T12:28:05.784Z'
automation:
  sync: true
  github:
    repoEtag: W/"3cf8b0446394c29e53643c6d14d1e295100b0f2abfdd3cb3c2eff006d2da1aa9"
    releasesEtag: W/"cfcddeb1273d675d3fc5cd73771f16d72e9beac6a914f9bbf1db7a7f939ea2d3"
discovery:
  method: 'incremental:"PlayStation 2" in:name,description,readme'
  confidence: 100
  evidence:
    - PS2-specific topic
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
  forkOf: PCSX2/pcsx2
  source: PCSX2/pcsx2
---
Automatically discovered by PS2SP. Relevance evidence is recorded in frontmatter; human curation can expand this entry without disabling automated repository metadata synchronization.
