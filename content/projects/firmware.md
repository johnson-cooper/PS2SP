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
  stars: 248
  forks: 26
  lastCommit: '2026-12-18T14:10:48Z'
latestRelease:
  tag: 2.0.0-rc5
  name: 2.0.0-rc5
  publishedAt: '2026-12-18T13:50:17Z'
  url: 'https://github.com/sd2psXtd/firmware/releases/tag/2.0.0-rc5'
activity:
  lastChecked: '2026-10-01T03:27:44.437Z'
  lastSynchronized: '2026-12-22T08:54:51.197Z'
automation:
  sync: true
  github:
    repoEtag: W/"8223c1fef57f005b9b077c2aa9de8c6e31ea3eeb96e74cca93a970cc90a527b4"
    releasesEtag: W/"4c6b764db52988225231b9b6af65c640471527be54bb9ceaff400882b24745dd"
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
