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
  repository: ARNA-Tech20/ArnaSX2
  repositoryId: '1478920052'
repository:
  archived: false
  defaultBranch: master
  stars: 0
  forks: 0
  lastCommit: '2026-12-06T07:15:27Z'
latestRelease:
  tag: v1.0.41
  name: ArnaSX2 v1.0.41
  publishedAt: '2026-12-06T07:15:17Z'
  url: 'https://github.com/ARNA-Tech20/ArnaSX2/releases/tag/v1.0.41'
activity:
  lastSynchronized: '2026-12-06T07:33:01.229Z'
automation:
  sync: true
  github:
    repoEtag: W/"25bc7b9f1cfe1ecd206a85e1f425ec5677d848cfb46e24637f327fa66339836d"
    releasesEtag: W/"f1c0fe4d63961a6be4c67f6f528a36c44966483f0cb2f25b6f3330aa4eb91927"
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
