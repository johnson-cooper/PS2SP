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
  lastSynchronized: '2026-12-24T22:56:07.277Z'
automation:
  sync: true
  github:
    repoEtag: W/"9bc78c2085dc0983ef39985584cbfefdea84fae8a3631eee95bca46ba7509a97"
    releasesEtag: W/"48c777fc53a430f65d0132373515ec7daff71a4007ce4e18a65585b5c5e0f606"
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
