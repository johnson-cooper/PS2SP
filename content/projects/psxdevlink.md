---
name: PSXDevLink
slug: psxdevlink
summary: 'DevLink: USB development link for PS1/PS2 over sd2psXtd memory cards'
categories:
  - development
tags:
  - auto-discovered
features: []
authors: []
license: null
homepage: null
source:
  provider: github
  repository: sd2psXtd/PSXDevLink
  repositoryId: '1490899419'
repository:
  archived: false
  defaultBranch: main
  stars: 0
  forks: 0
  lastCommit: '2026-12-16T11:12:50Z'
latestRelease:
  tag: v0.1.0
  name: DevLink v0.1.0
  publishedAt: '2026-12-16T11:12:56Z'
  url: 'https://github.com/sd2psXtd/PSXDevLink/releases/tag/v0.1.0'
activity:
  lastSynchronized: '2026-12-20T13:22:49.130Z'
automation:
  sync: true
  github:
    repoEtag: W/"a81d1cbe3c0c01afd9b9d5d5871fcd60e3af37bfd7e22736a1be17fc3f21b8e5"
    releasesEtag: W/"30b4173e4c191e6f6934c995037120e21aecb399873db024d6bebaa532938b9b"
discovery:
  method: 'incremental:ps2 in:name,description'
  confidence: 100
  evidence:
    - repository description explicitly identifies PS2
    - README explicitly mentions PlayStation 2
    - published GitHub release present
    - release contains a PS2-style ELF asset
  maturity: prerelease-only
verified: false
featured: false
hidden: false
---
Automatically discovered by PS2SP. Relevance evidence is recorded in frontmatter; human curation can expand this entry without disabling automated repository metadata synchronization.
