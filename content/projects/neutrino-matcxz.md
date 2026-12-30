---
name: neutrino
slug: neutrino-matcxz
summary: 'Small, Fast and Modular PS2 Device Emulator'
categories:
  - loaders
tags:
  - neutrino
  - loader
  - device-emulation
  - fork
  - auto-discovered
features:
  - usb
  - hdd
  - network
  - mx4sio
authors: []
license: AFL-3.0
homepage: null
source:
  provider: github
  repository: matcxz/neutrino
  repositoryId: '1507113826'
repository:
  archived: false
  defaultBranch: master
  stars: 0
  forks: 0
  lastCommit: '2026-12-30T13:05:24Z'
latestRelease:
  tag: null
  name: null
  publishedAt: null
  url: null
activity:
  lastSynchronized: '2026-12-30T15:12:19.286Z'
automation:
  sync: true
  github:
    repoEtag: W/"4ff679683da2f8f837e1b7c64114b33d20d8f0a2e23ce8aa3d6892062158906d"
    releasesEtag: '"2bd6d2fba916d704e3628c4c7d378356d6040c8505922d707c211a3c7e608715"'
discovery:
  method: 'incremental:ps2 in:name,description'
  confidence: 100
  evidence:
    - repository description explicitly identifies PS2
    - README contains PS2 development/toolchain evidence
    - GitHub fork of another repository
    - 'fork lineage traces to indexed PS2 project: ps2max32/neutrino'
  maturity: active-unreleased
verified: false
featured: false
hidden: false
relationships:
  forkOf: ps2max32/neutrino
  source: ps2max32/neutrino
---
Automatically discovered by PS2SP. Relevance evidence is recorded in frontmatter; human curation can expand this entry without disabling automated repository metadata synchronization.
