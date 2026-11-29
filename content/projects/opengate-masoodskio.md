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
  lastSynchronized: '2026-11-29T20:55:22.739Z'
automation:
  sync: true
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
