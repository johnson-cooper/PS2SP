---
name: malisx-pc
slug: malisx-pc-rdu800
summary: >-
  Vulkan driver on and for Mali v7, on the stock kbase kernel driver, built for
  the Pc winaltor mali plus emulator. This may work on other devices. they are
  not tested, only bifrost architecture is tested. 
categories:
  - drivers
  - emulators
tags:
  - auto-discovered
  - pending-promoted
  - prerelease-only
  - fork
features: []
authors: []
license: null
homepage: null
source:
  provider: github
  repository: RDU800/Ani-driver
  repositoryId: '1457406040'
repository:
  archived: false
  defaultBranch: main
  stars: 1
  forks: 0
  lastCommit: '2026-11-20T01:47:33Z'
latestRelease:
  tag: ani-driver-build-8-run66
  name: ani-driver build 8
  publishedAt: '2026-11-20T01:47:34Z'
  url: 'https://github.com/RDU800/Ani-driver/releases/tag/ani-driver-build-8-run66'
activity:
  lastSynchronized: '2026-12-19T22:10:33.114Z'
automation:
  sync: true
  github:
    repoEtag: W/"51ba1c0b872ce241c7823527d1d362d2b50e00c07cd981aef5a1d24964ebcfe5"
    releasesEtag: W/"62cd777d7b6221c1c977a792d2faabc4d5a2627de03da35a6a5a2772c7d5e353"
discovery:
  method: 'incremental:"PlayStation 2" in:name,description,readme'
  confidence: 95
  evidence:
    - README explicitly mentions PlayStation 2
    - published GitHub release present
    - GitHub fork of another repository
    - 'fork lineage traces to indexed PS2 project: bmdhacks/malisx2'
  maturity: prerelease-only
verified: false
featured: false
hidden: false
relationships:
  forkOf: bmdhacks/malisx2
  source: bmdhacks/malisx2
---
Automatically discovered by PS2SP. Relevance evidence is recorded in frontmatter; human curation can expand this entry without disabling automated repository metadata synchronization.
