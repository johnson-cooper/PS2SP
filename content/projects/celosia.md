---
name: celosia
slug: celosia
summary: >-
  Shadow of the Colossus (PS2) native port for the R36S handheld (aarch64) —
  static recompilation, SDL2+KMSDRM+GLES. Contributions go to 'main'; 'r36s' is
  the port's working branch.
categories:
  - preservation
  - development
  - ports
tags:
  - auto-discovered
  - pending-promoted
  - active-unreleased
  - fork
features: []
authors: []
license: GPL-3.0
homepage: 'https://github.com/amarqs182/celosia/blob/main/docs/R36S_PORT.md'
source:
  provider: github
  repository: amarqs182/celosia
  repositoryId: '1451443527'
  url: 'https://github.com/amarqs182/celosia'
repository:
  archived: false
  defaultBranch: main
  stars: 0
  forks: 0
  lastCommit: '2026-11-27T17:21:23Z'
latestRelease:
  tag: null
  name: null
  publishedAt: null
  url: null
activity:
  lastChecked: '2026-11-10T01:45:54.437Z'
  lastSynchronized: '2026-12-03T13:25:48.697Z'
automation:
  sync: true
  github:
    repoEtag: W/"a0b7287e910cf6391b4c0b3e0841b770bf95154b8806dd0ac187610211c125f7"
    releasesEtag: '"9785a8f6b543d9b235d293c2aca9ea3f68f7fc55f8d43b10430c3ca403ace79e"'
discovery:
  method: 'pending-promotion:incremental:ps2 in:name,description'
  confidence: 80
  evidence:
    - PS2-specific topic
    - repository description explicitly identifies PS2
    - GitHub fork of another repository
  maturity: active-unreleased
verified: false
featured: false
hidden: false
relationships:
  forkOf: HenryKun55/celosia
  source: HenryKun55/celosia
---
Automatically promoted from PS2SP's discovery review queue because it met the public catalog threshold. This entry is not yet human-verified; upstream repository and release metadata will continue to synchronize automatically.
