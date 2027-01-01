---
name: firmware
slug: firmware
summary: Firmware implementation for the sd2psx memory card hardware interface.
categories:
  - hardware
tags:
  - auto-discovered
  - pending-promoted
  - released-active
  - fork
features: []
authors: []
license: GPL-3.0
homepage: 'https://sd2psxtd.github.io'
source:
  provider: github
  repository: sd2psXtd/firmware
  repositoryId: '821342940'
  url: 'https://github.com/sd2psXtd/firmware'
repository:
  archived: false
  defaultBranch: main
  stars: 253
  forks: 30
  lastCommit: '2026-12-31T06:48:47Z'
latestRelease:
  tag: nightly-c073554
  name: nightly-c073554
  publishedAt: '2026-12-31T06:48:48Z'
  url: 'https://github.com/sd2psXtd/firmware/releases/tag/nightly-c073554'
activity:
  lastChecked: '2026-10-01T03:27:44.437Z'
  lastSynchronized: '2027-01-01T08:20:29.314Z'
automation:
  sync: true
  github:
    repoEtag: W/"288957c7c9d73137108c409ed95f4359608bfcb25ef4450c78d7341ec97acb2d"
    releasesEtag: W/"2104156e7cdd85455d68a56c3e0749aed64fcd0ac1f4a74db616cf0d12200e9b"
discovery:
  method: 'pending-promotion:incremental:"PlayStation 2" in:name,description,readme'
  confidence: 80
  evidence:
    - PS2-specific topic
    - README explicitly mentions PlayStation 2
    - published GitHub release present
    - GitHub fork of another repository
  maturity: released-active
verified: false
featured: false
hidden: false
relationships:
  forkOf: bbsan2k/sd2psx_firmware
  source: sd2psx/firmware
---
Automatically promoted from PS2SP's discovery review queue because it met the public catalog threshold. This entry is not yet human-verified; upstream repository and release metadata will continue to synchronize automatically.
