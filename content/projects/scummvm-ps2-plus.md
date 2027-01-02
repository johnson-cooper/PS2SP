---
name: scummvm-ps2-plus
slug: scummvm-ps2-plus
summary: >-
  Unofficial ScummVM 1.7.0 for the PlayStation 2 on the current PS2SDK, with
  Star Wars: Rebel Assault I & II, on-screen keyboard and pad controls.
categories:
  - emulators
  - sdks
  - development
tags:
  - auto-discovered
features: []
authors: []
license: GPL-3.0
homepage: null
source:
  provider: github
  repository: FifthFox/scummvm-ps2-plus
  repositoryId: '1499211867'
repository:
  archived: false
  defaultBranch: main
  stars: 2
  forks: 0
  lastCommit: '2027-01-02T02:38:26Z'
latestRelease:
  tag: v1.7.0-PS2-r5
  name: ScummVMM 1.7.0-PS2-r5
  publishedAt: '2026-12-25T04:38:43Z'
  url: 'https://github.com/FifthFox/scummvm-ps2-plus/releases/tag/v1.7.0-PS2-r5'
activity:
  lastSynchronized: '2027-01-02T13:51:24.213Z'
automation:
  sync: true
  github:
    repoEtag: W/"35c5baf8c32b85e51542ab9dd7cede19691b0f181d4b3b306a8fe78b09debc88"
    releasesEtag: W/"5436bd212f9de066a08138216b7f2dfa39b26ff9e67a680d8ab4c2103c634232"
discovery:
  method: 'incremental:"ps2 port" in:name,description,readme'
  confidence: 100
  evidence:
    - ps2-homebrew topic
    - PS2-specific topic
    - repository name explicitly identifies PS2
    - repository description explicitly identifies PS2
    - published GitHub release present
    - release metadata identifies PS2
    - release contains a PS2-style ELF asset
  maturity: released-active
verified: false
featured: false
hidden: false
---
Automatically discovered by PS2SP. Relevance evidence is recorded in frontmatter; human curation can expand this entry without disabling automated repository metadata synchronization.
