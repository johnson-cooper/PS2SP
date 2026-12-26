---
name: mmceman
slug: mmceman-fjtrujy
summary: >-
  IOP kernel modules and manager for MMCE hardware devices on PlayStation 2,
  enabling memory card switching and Game ID integration.
categories:
  - hardware
  - drivers
tags:
  - auto-discovered
  - fork
features: []
authors: []
license: MIT
homepage: null
source:
  provider: github
  repository: fjtrujy/mmceman
  repositoryId: '1174850255'
repository:
  archived: false
  defaultBranch: main
  stars: 0
  forks: 0
  lastCommit: '2026-03-06T23:44:29Z'
latestRelease:
  tag: latest
  name: Latest mmceman IRX driver
  publishedAt: '2026-03-06T23:44:30Z'
  url: 'https://github.com/fjtrujy/mmceman/releases/tag/latest'
activity:
  lastSynchronized: '2026-12-26T03:01:27.192Z'
automation:
  sync: true
  github:
    repoEtag: W/"a2f09d1cfa04475910c0eaab325043f26345c376c88c77b1bec250edda95bffe"
    releasesEtag: W/"4277f52a468021e9bc6379d8d297d9ba20697c615d250a9621451a42812adb35"
discovery:
  method: 'fork-network:ps2-mmce/mmceman'
  confidence: 100
  evidence:
    - README explicitly mentions PlayStation 2
    - README contains PS2 development/toolchain evidence
    - published GitHub release present
    - GitHub fork of another repository
    - 'fork lineage traces to indexed PS2 project: ps2-mmce/mmceman'
  maturity: prerelease-only
verified: false
featured: false
relationships:
  forkOf: ps2-mmce/mmceman
  source: ps2-mmce/mmceman
---
Automatically discovered by PS2SP. Relevance evidence is recorded in frontmatter; human curation can expand this entry without disabling automated repository metadata synchronization.
