---
name: Odyssey
slug: odyssey-juliomlucena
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
  repository: JulioMLucena/Odyssey
  repositoryId: '1424642175'
repository:
  archived: false
  defaultBranch: master
  stars: 0
  forks: 0
  lastCommit: '2026-10-19T23:22:41Z'
latestRelease:
  tag: v0.2.7
  name: 0.2.7
  publishedAt: '2026-10-19T23:22:42Z'
  url: 'https://github.com/JulioMLucena/Odyssey/releases/tag/v0.2.7'
activity:
  lastSynchronized: '2026-12-15T05:09:03.965Z'
automation:
  sync: true
  github:
    repoEtag: W/"3781e0d0e3bd3c8125e767108b22e451b54a31a33d2bf4dd8a45964090a421f0"
    releasesEtag: W/"35e7d4e17c49ba8087568bc23cf85ec813aa58f253771afa9a3ccc1ef842388d"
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
