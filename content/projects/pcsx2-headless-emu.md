---
name: pcsx2
slug: pcsx2-headless-emu
summary: >-
  PCSX2 with windowless PS2 gameplay, frame-by-frame controller input,
  screenshots and stereo audio capture for AI agents.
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
  repository: headless-emu/pcsx2
  repositoryId: '1512329448'
repository:
  archived: false
  defaultBranch: headless
  stars: 0
  forks: 0
  lastCommit: '2026-12-26T09:31:36Z'
latestRelease:
  tag: null
  name: null
  publishedAt: null
  url: null
activity:
  lastSynchronized: '2026-12-26T20:55:48.372Z'
automation:
  sync: true
  github:
    repoEtag: W/"8012899d1b1a032d16660ee27a9cc9c02bdea6c81c9633623bfc40497a6897b4"
    releasesEtag: '"5b35138a4086c3a0c1957786bcee689b2960fd5983c458ed81ac4964f4ecd895"'
discovery:
  method: 'incremental:ps2 in:name,description'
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
