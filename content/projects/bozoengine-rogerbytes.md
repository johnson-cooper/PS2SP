---
name: BozoEngine
slug: bozoengine-rogerbytes
summary: >-
  The Bozos' native toolchain for PC ports of PlayStation 2 games: a static
  recompiler and a runtime with native libraries, no emulation
categories:
  - emulators
  - libraries
  - development
  - runtimes
tags:
  - auto-discovered
  - fork
features: []
authors: []
license: MIT
homepage: null
source:
  provider: github
  repository: RogerBytes/BozoEngine
  repositoryId: '1481541033'
repository:
  archived: false
  defaultBranch: master
  stars: 0
  forks: 0
  lastCommit: '2026-12-25T17:31:03Z'
latestRelease:
  tag: null
  name: null
  publishedAt: null
  url: null
activity:
  lastSynchronized: '2026-12-25T17:46:31.241Z'
automation:
  sync: true
  github:
    repoEtag: W/"01e3d6ab3a7c8d9b1e980a4f318aea458addbadf89b8d1c867a5d684bc050c38"
    releasesEtag: '"430e7951a0f5423d20259f1ba50ed48a434daa49cefcabc237dd68bac416c817"'
discovery:
  method: 'incremental:"PlayStation 2" in:name,description,readme'
  confidence: 100
  evidence:
    - repository description explicitly identifies PS2
    - README explicitly mentions PlayStation 2
    - GitHub fork of another repository
    - 'fork lineage traces to indexed PS2 project: TheBozos/BozoEngine'
  maturity: active-unreleased
verified: false
featured: false
hidden: false
relationships:
  forkOf: TheBozos/BozoEngine
  source: TheBozos/BozoEngine
---
Automatically discovered by PS2SP. Relevance evidence is recorded in frontmatter; human curation can expand this entry without disabling automated repository metadata synchronization.
