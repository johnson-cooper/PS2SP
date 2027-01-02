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
  lastSynchronized: '2027-01-02T13:50:05.636Z'
automation:
  sync: true
  github:
    repoEtag: W/"e4d8fd53c7e4d095be97595090e5d83008a7616242acda47136e39d173b636aa"
    releasesEtag: W/"dd7f22ff74849d9086f7c77a06d53a8af764635cf52ca6fe71295db28a78f0e4"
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
