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
  lastCommit: '2026-12-15T12:20:07Z'
latestRelease:
  tag: null
  name: null
  publishedAt: null
  url: null
activity:
  lastSynchronized: '2026-12-17T09:53:00.476Z'
automation:
  sync: true
  github:
    repoEtag: W/"aa1e0f56716e1834aa13dc51ec983aa04bd8c66b17ff9b981887a8ef33da8016"
    releasesEtag: '"7f872130bde1113eb325a7719dc88224dfa858a44540c96cd2600de0a313a4b3"'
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
