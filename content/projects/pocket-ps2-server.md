---
name: pocket-ps2-server
slug: pocket-ps2-server
summary: >-
  Android app that serves PS2 games over an Ethernet cable (SMB1 for OPL, UDPFS,
  UDPBD). No PC needed.
categories:
  - loaders
  - networking
tags:
  - auto-discovered
features: []
authors: []
license: GPL-3.0
homepage: null
source:
  provider: github
  repository: wraphs/pocket-ps2-server
  repositoryId: '1440899726'
repository:
  archived: false
  defaultBranch: main
  stars: 3
  forks: 0
  lastCommit: '2026-11-28T14:17:51Z'
latestRelease:
  tag: v1.3.0
  name: Pocket PS2 Server 1.3.0 — um VMC por jogo
  publishedAt: '2026-11-28T14:17:51Z'
  url: 'https://github.com/wraphs/pocket-ps2-server/releases/tag/v1.3.0'
activity:
  lastSynchronized: '2026-12-12T11:08:23.515Z'
automation:
  sync: true
  github:
    repoEtag: W/"6792bb78d0e9f505394267bc430ccfe748f308420feca1a8e29ca19a26c69c08"
    releasesEtag: W/"e821eca0aed746d9168f6ec87eb6f62d00acab8f995de3f949541fd6f56f9260"
discovery:
  method: 'incremental:ps2 in:name,description'
  confidence: 100
  evidence:
    - PS2-specific topic
    - repository name explicitly identifies PS2
    - repository description explicitly identifies PS2
    - published GitHub release present
    - release metadata identifies PS2
  maturity: prerelease-only
verified: false
featured: false
hidden: false
---
Automatically discovered by PS2SP. Relevance evidence is recorded in frontmatter; human curation can expand this entry without disabling automated repository metadata synchronization.
