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
  lastSynchronized: '2026-12-18T13:55:37.778Z'
automation:
  sync: true
  github:
    repoEtag: W/"5ddfbba3e260da79e7e703f213d9be0b9d30f2e66409e0bd28ab0c38cb5155ad"
    releasesEtag: W/"1c7526fa4893f6276526bc48effd9a4bfb1d884d92c5a8eb445836847dd8d50c"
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
