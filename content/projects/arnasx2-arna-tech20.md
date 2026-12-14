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
  lastCommit: '2026-12-11T01:31:01Z'
latestRelease:
  tag: v1.0.55
  name: ArnaSX v1.0.55
  publishedAt: '2026-12-11T01:30:42Z'
  url: 'https://github.com/ARNA-Tech20/ArnaSX/releases/tag/v1.0.55'
activity:
  lastSynchronized: '2026-12-14T07:54:08.947Z'
automation:
  sync: true
  github:
    repoEtag: W/"cd70f27ce272a54d284ff4e47035a1bba79945b2e7ebb89f61c1bb7ed8536a64"
    releasesEtag: W/"ac8a56b85b876a618cfcdff85f72410ed6bf8db79bc8f860aba52967f5573606"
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
