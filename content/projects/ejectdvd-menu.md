---
name: ejectdvd_menu
slug: ejectdvd-menu
summary: >-
  Application to eject and close the DVD drive in the case of a stuck eject
  button on a PS2.
categories:
  - launchers
tags:
  - auto-discovered
features: []
authors: []
license: MIT
homepage: null
source:
  provider: github
  repository: BarkhelicTriangle/ejectdvd_menu
  repositoryId: '1459251863'
repository:
  archived: false
  defaultBranch: main
  stars: 0
  forks: 0
  lastCommit: '2026-11-23T18:19:39Z'
latestRelease:
  tag: v1.0
  name: v1.0
  publishedAt: '2026-11-16T05:49:55Z'
  url: 'https://github.com/BarkhelicTriangle/ejectdvd_menu/releases/tag/v1.0'
activity:
  lastSynchronized: '2026-12-26T09:59:43.657Z'
automation:
  sync: true
  github:
    repoEtag: W/"3ec8b13b29689a5ef7eb1bc33b46dca76aa339e400d2ed5be3c687f48d9449b1"
    releasesEtag: W/"3ff1ad3627e82372c7f616c19e3fba413ead3386c4950127b72132f03d74b4f0"
discovery:
  method: 'incremental:ps2 in:name,description'
  confidence: 100
  evidence:
    - ps2-homebrew topic
    - PS2-specific topic
    - repository description explicitly identifies PS2
    - published GitHub release present
    - release contains a PS2-style ELF asset
  maturity: released-active
verified: false
featured: false
hidden: false
---
Automatically discovered by PS2SP. Relevance evidence is recorded in frontmatter; human curation can expand this entry without disabling automated repository metadata synchronization.
