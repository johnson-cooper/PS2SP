---
name: ARMSX2
slug: armsx2-lim2222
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
  repository: lim2222/ARMSX2_taiko
  repositoryId: '1420344860'
repository:
  archived: false
  defaultBranch: master
  stars: 0
  forks: 0
  lastCommit: '2026-12-02T10:19:56Z'
latestRelease:
  tag: TaikoV1.1
  name: ARMSX2_3.0.Taiko1.1
  publishedAt: '2026-12-02T10:19:56Z'
  url: 'https://github.com/lim2222/ARMSX2_taiko/releases/tag/TaikoV1.1'
activity:
  lastSynchronized: '2026-12-06T23:22:52.218Z'
automation:
  sync: true
  github:
    repoEtag: W/"604029e8ba690f8794a984bdcf9ee2479b9a9752ebd8047b66d7944cbc90badb"
    releasesEtag: W/"01853b3c9fbda3462a63de01110f10b30f6bf3a59d7d969d2c9da2034338669b"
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
