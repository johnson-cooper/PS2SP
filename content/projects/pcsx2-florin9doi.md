---
name: pcsx2
slug: pcsx2-florin9doi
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
  repository: Florin9doi/pcsx2
  repositoryId: '275317089'
repository:
  archived: false
  defaultBranch: master
  stars: 2
  forks: 1
  lastCommit: '2027-01-01T22:22:59Z'
latestRelease:
  tag: null
  name: null
  publishedAt: null
  url: null
activity:
  lastSynchronized: '2027-01-02T13:50:03.776Z'
automation:
  sync: true
  github:
    repoEtag: W/"b1a6be4f4c24dd147a02525d9fad6ecca1726391e34d33adca998ca88612c871"
    releasesEtag: '"11f6646d41ad1103ec0d94b477079a6c6aa0deff1de01e0af863c5dc4c60ab41"'
discovery:
  method: 'incremental:"PlayStation 2" in:name,description,readme'
  confidence: 100
  evidence:
    - repository description explicitly identifies PS2
    - README explicitly mentions PlayStation 2
    - GitHub fork of another repository
    - 'fork lineage traces to indexed PS2 project: PCSX2/pcsx2'
  maturity: active-wip
verified: false
featured: false
hidden: false
relationships:
  forkOf: PCSX2/pcsx2
  source: PCSX2/pcsx2
---
Automatically discovered by PS2SP. Relevance evidence is recorded in frontmatter; human curation can expand this entry without disabling automated repository metadata synchronization.
