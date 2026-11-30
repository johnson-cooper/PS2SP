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
  repository: RDU800/Ani-driver-fork-of-malisx-
  repositoryId: '1457406040'
repository:
  archived: false
  defaultBranch: main
  stars: 1
  forks: 0
  lastCommit: '2026-11-20T01:47:33Z'
latestRelease:
  tag: ani-driver-build-5-run32
  name: ani-driver build 5
  publishedAt: '2026-11-18T06:48:04Z'
  url: >-
    https://github.com/RDU800/Ani-driver-fork-of-malisx-/releases/tag/ani-driver-build-5-run32
activity:
  lastSynchronized: '2026-11-30T22:36:57.331Z'
automation:
  sync: true
  github:
    repoEtag: W/"6ad2a7ffc24d53393ea693788150d02883ff5146fb12b00f15fae8e5939720a7"
    releasesEtag: W/"445b3e36ea224bd3c751e741378e7c696746d3695509487e2773f4b3f69b46a2"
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
