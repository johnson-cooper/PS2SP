---
name: pcsx2
slug: pcsx2-inada-s
summary: PCSX2 - The Playstation 2 Emulator
categories:
  - emulators
tags:
  - auto-discovered
  - fork
features: []
authors: []
license: GPL-3.0
homepage: 'http://pcsx2.net/'
source:
  provider: github
  repository: inada-s/pcsx2
  repositoryId: '249261147'
repository:
  archived: false
  defaultBranch: zdxsv-master
  stars: 2
  forks: 0
  lastCommit: '2026-12-02T08:00:57Z'
latestRelease:
  tag: zdxsv-1.1.7
  name: zdxsv-1.1.7
  publishedAt: '2026-11-29T11:52:54Z'
  url: 'https://github.com/inada-s/pcsx2/releases/tag/zdxsv-1.1.7'
activity:
  lastSynchronized: '2026-12-20T13:21:45.940Z'
automation:
  sync: true
  github:
    repoEtag: W/"840aa3fd702fb55f9c662fcd7fa0b6a33c1efc607a8319da9fd1f3a8f82d7bf1"
    releasesEtag: W/"7003cf5c0b8665ba0d7765c119d748133a6c4844de6774a6869aa11b3bbecda7"
discovery:
  method: 'incremental:"PlayStation 2" in:name,description,readme'
  confidence: 95
  evidence:
    - repository description explicitly identifies PS2
    - GitHub fork of another repository
    - 'fork lineage traces to indexed PS2 project: PCSX2/pcsx2'
  maturity: active-unreleased
verified: false
featured: false
hidden: false
relationships:
  forkOf: PCSX2/pcsx2
  source: PCSX2/pcsx2
---
Automatically discovered by PS2SP. Relevance evidence is recorded in frontmatter; human curation can expand this entry without disabling automated repository metadata synchronization.
