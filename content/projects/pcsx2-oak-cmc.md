---
name: pcsx2
slug: pcsx2-oak-cmc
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
  repository: Oak-CMC/pcsx2
  repositoryId: '1506023708'
repository:
  archived: false
  defaultBranch: master
  stars: 0
  forks: 0
  lastCommit: '2026-12-21T17:35:16Z'
latestRelease:
  tag: null
  name: null
  publishedAt: null
  url: null
activity:
  lastSynchronized: '2026-12-26T10:01:03.998Z'
automation:
  sync: true
  github:
    repoEtag: W/"1c7d8ebe0c7228fb1de37803f9d27cd5826ee4cc5a5913853c1b9c5b1ac6ed4e"
    releasesEtag: '"116367b74aea73603ccb24cf361848baa18f4ad89c60a9c1008263f10c4e5ec3"'
discovery:
  method: 'incremental:"PlayStation 2" in:name,description,readme'
  confidence: 100
  evidence:
    - repository description explicitly identifies PS2
    - README explicitly mentions PlayStation 2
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
