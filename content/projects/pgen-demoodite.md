---
name: pgen
slug: pgen-demoodite
summary: >-
  PGEN is an old Sega Genesis/Megadrive emulator for the PS2 based on Generator
  source code.
categories:
  - emulators
tags:
  - genesis
  - megadrive
  - emulator
  - fork
  - auto-discovered
features: []
authors: []
license: null
homepage: null
source:
  provider: github
  repository: Demoodite/pgen
  repositoryId: '1496751672'
repository:
  archived: false
  defaultBranch: master
  stars: 0
  forks: 0
  lastCommit: '2026-12-20T07:54:35Z'
latestRelease:
  tag: null
  name: null
  publishedAt: null
  url: null
activity:
  lastSynchronized: '2026-12-23T10:01:50.356Z'
automation:
  sync: true
  github:
    repoEtag: W/"dad1410683198754b6ce9101d15fbda8d6853e99e2a7595c4e00a9d6fc7d74f4"
    releasesEtag: '"ea77e4b4d226e4f3936abfa77f1129368a05cbbf7686263e528ad1702efc4133"'
discovery:
  method: 'incremental:"PS2 homebrew" in:name,description,readme'
  confidence: 100
  evidence:
    - repository description explicitly identifies PS2
    - README explicitly mentions PlayStation 2
    - README contains PS2 development/toolchain evidence
    - README identifies PS2 homebrew
    - GitHub fork of another repository
    - 'fork lineage traces to indexed PS2 project: ps2homebrew/pgen'
  maturity: active-unreleased
verified: false
featured: false
hidden: false
relationships:
  forkOf: ps2homebrew/pgen
  source: ps2homebrew/pgen
---
Automatically discovered by PS2SP. Relevance evidence is recorded in frontmatter; human curation can expand this entry without disabling automated repository metadata synchronization.
