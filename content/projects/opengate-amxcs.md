---
name: OpenGate
slug: opengate-amxcs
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
  repository: amxcs/OpenGate
  repositoryId: '1457727480'
repository:
  archived: false
  defaultBranch: opengate
  stars: 15
  forks: 2
  lastCommit: '2026-12-10T11:07:56Z'
latestRelease:
  tag: v2.0
  name: OpenGate v2
  publishedAt: '2026-11-28T00:01:04Z'
  url: 'https://github.com/amxcs/OpenGate/releases/tag/v2.0'
activity:
  lastSynchronized: '2026-12-20T06:21:22.016Z'
automation:
  sync: true
  github:
    repoEtag: W/"1ea13a03572ee1e01b9f3fae0dbd4c8a72b822ea81c0b5a43216d4f39477cbe6"
    releasesEtag: W/"36b6ffcae2ab7b52e9d82f05b805babbb30d7aa913dad08dfd0a9a2486360ee4"
discovery:
  method: 'incremental:ps2 in:name,description'
  confidence: 100
  evidence:
    - repository description explicitly identifies PS2
    - README explicitly mentions PlayStation 2
    - published GitHub release present
    - release contains a PS2-style ELF asset
    - GitHub fork of another repository
    - 'fork lineage traces to indexed PS2 project: sd2psx/firmware'
  maturity: released-active
verified: false
featured: false
hidden: false
relationships:
  forkOf: sd2psXtd/firmware
  source: sd2psx/firmware
---
Automatically discovered by PS2SP. Relevance evidence is recorded in frontmatter; human curation can expand this entry without disabling automated repository metadata synchronization.
