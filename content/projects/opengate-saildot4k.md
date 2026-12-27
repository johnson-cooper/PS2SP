---
name: OpenGate
slug: opengate-saildot4k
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
  repository: saildot4k/OpenGate
  repositoryId: '1458589377'
repository:
  archived: false
  defaultBranch: opengate
  stars: 0
  forks: 0
  lastCommit: '2026-11-15T08:27:44Z'
latestRelease:
  tag: null
  name: null
  publishedAt: null
  url: null
activity:
  lastSynchronized: '2026-12-27T14:39:45.506Z'
automation:
  sync: true
  github:
    repoEtag: W/"4c0042319f8aea2e6f098d49cc8e5492cbc5430d80f6087ade8d8197553f001f"
    releasesEtag: '"aa9e9e2511fa2044fe7621245844360a41393fa0d7de6702d8dd0f0e53820266"'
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
