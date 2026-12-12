---
name: ps2-legend-player
slug: ps2-legend-player-samuelgenio
summary: >-
  PS2 Legend Player — fork GPL-3.0 do ARMSX2 (emulador de PS2 para Android,
  baseado no PCSX2), integrado ao app PS2 Legend.
categories:
  - emulators
tags:
  - auto-discovered
  - fork
features: []
authors: []
license: GPL-3.0
homepage: 'https://armsx2.net/'
source:
  provider: github
  repository: samuelgenio/ps2-legend-player
  repositoryId: '1473817843'
repository:
  archived: false
  defaultBranch: ps2-legend
  stars: 0
  forks: 0
  lastCommit: '2026-12-10T23:01:37Z'
latestRelease:
  tag: null
  name: null
  publishedAt: null
  url: null
activity:
  lastSynchronized: '2026-12-12T11:08:32.115Z'
automation:
  sync: true
  github:
    repoEtag: W/"96a13ea85738811dd7027f7b4a9711cb0022665b407cfafefcb633fc6548324f"
    releasesEtag: '"b32b59c80e66f9ea4cd08d889e754d5593b02d2ffd2a6fc6ae762278c46e3441"'
discovery:
  method: 'incremental:ps2 in:name,description'
  confidence: 100
  evidence:
    - repository name explicitly identifies PS2
    - repository description explicitly identifies PS2
    - GitHub fork of another repository
    - 'fork lineage traces to indexed PS2 project: PCSX2/pcsx2'
  maturity: active-unreleased
verified: false
featured: false
hidden: false
relationships:
  forkOf: ARMSX2/ARMSX2
  source: PCSX2/pcsx2
---
Automatically discovered by PS2SP. Relevance evidence is recorded in frontmatter; human curation can expand this entry without disabling automated repository metadata synchronization.
