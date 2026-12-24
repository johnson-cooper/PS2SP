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
  lastCommit: '2026-12-24T17:30:54Z'
latestRelease:
  tag: null
  name: null
  publishedAt: null
  url: null
activity:
  lastSynchronized: '2026-12-24T17:45:33.682Z'
automation:
  sync: true
  github:
    repoEtag: W/"7bc0f509d82a8b0eafc280ed67f59ca3176ff132944c98aacb5e6077a9edd587"
    releasesEtag: '"dfa46df3adef3cb768667de4fef739be83772cd1479e28a847309631f88c6119"'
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
