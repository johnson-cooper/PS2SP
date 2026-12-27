---
name: ArnaSX2
slug: arnasx2-arna-tech20
summary: PCSX2 - The Playstation 2 Emulator
categories:
  - emulators
tags:
  - auto-discovered
  - fork
features: []
authors: []
license: GPL-3.0
homepage: 'https://pcsx2.net'
source:
  provider: github
  repository: ARNA-Tech20/ArnaSX
  repositoryId: '1478920052'
repository:
  archived: false
  defaultBranch: master
  stars: 0
  forks: 0
  lastCommit: '2026-12-27T04:09:54Z'
latestRelease:
  tag: v1.0.57
  name: ArnaSX v1.0.57
  publishedAt: '2026-12-27T04:09:29Z'
  url: 'https://github.com/ARNA-Tech20/ArnaSX/releases/tag/v1.0.57'
activity:
  lastSynchronized: '2026-12-27T07:15:33.854Z'
automation:
  sync: true
  github:
    repoEtag: W/"c743afebc56797a13165194d6d5beead9fc212fc5389c590f3de04cfd3d9e48a"
    releasesEtag: W/"6ef5fe79000aea02cdc174f4589ef3ed01841d0335025453bb9eaf6a7ce6aa29"
discovery:
  method: 'incremental:"PlayStation 2" in:name,description,readme'
  confidence: 100
  evidence:
    - repository description explicitly identifies PS2
    - README explicitly mentions PlayStation 2
    - published GitHub release present
    - GitHub fork of another repository
    - 'fork lineage traces to indexed PS2 project: PCSX2/pcsx2'
  maturity: released-active
verified: false
featured: false
hidden: false
relationships:
  forkOf: PCSX2/pcsx2
  source: PCSX2/pcsx2
---
Automatically discovered by PS2SP. Relevance evidence is recorded in frontmatter; human curation can expand this entry without disabling automated repository metadata synchronization.
