---
name: OpenGate
slug: opengate-masoodskio
summary: >-
  OpenGate: sd2psXtd 1.5.0 firmware with a built-in boot card that exploits PS2
  BIOS 2.30
categories:
  - hardware
tags:
  - auto-discovered
  - pending-promoted
  - released-active
  - fork
features: []
authors: []
license: GPL-3.0
homepage: 'https://sd2psxtd.github.io'
source:
  provider: github
  repository: masoodskio/OpenGate
  repositoryId: '1476506724'
repository:
  archived: false
  defaultBranch: opengate
  stars: 0
  forks: 0
  lastCommit: '2026-11-28T00:03:54Z'
latestRelease:
  tag: null
  name: null
  publishedAt: null
  url: null
activity:
  lastSynchronized: '2027-01-02T13:49:51.572Z'
automation:
  sync: true
  github:
    repoEtag: W/"f3d8e66c07b572d67dff5b4460efe3f7e1239eab5a8c868a6154e9ce38fa6959"
    releasesEtag: '"11f6646d41ad1103ec0d94b477079a6c6aa0deff1de01e0af863c5dc4c60ab41"'
discovery:
  method: 'fork-network:amxcs/OpenGate'
  confidence: 100
  evidence:
    - repository description explicitly identifies PS2
    - README explicitly mentions PlayStation 2
    - GitHub fork of another repository
    - 'fork lineage traces to indexed PS2 project: sd2psx/firmware'
  maturity: active-unreleased
verified: false
featured: false
hidden: false
relationships:
  forkOf: amxcs/OpenGate
  source: sd2psx/firmware
---
Automatically discovered by PS2SP. Relevance evidence is recorded in frontmatter; human curation can expand this entry without disabling automated repository metadata synchronization.
