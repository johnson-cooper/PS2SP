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
  lastSynchronized: '2026-12-18T22:49:42.079Z'
automation:
  sync: true
  github:
    repoEtag: W/"7dd54c3bdb85753506f7e628177ce167649e2fb03f0ad81394f67de7553bcb8d"
    releasesEtag: W/"e4dbf541ee5192a47918d76afd8472a57c4202fa5ae95c5dee3efc4773a4c1c1"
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
