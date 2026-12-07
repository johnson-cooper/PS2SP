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
  forks: 24
  lastCommit: '2026-12-06T20:24:54Z'
latestRelease:
  tag: 1.5.2
  name: 1.5.2
  publishedAt: '2026-11-25T07:12:08Z'
  url: 'https://github.com/sd2psXtd/firmware/releases/tag/1.5.2'
activity:
  lastChecked: '2026-10-01T03:27:44.437Z'
  lastSynchronized: '2026-12-07T08:12:08.201Z'
automation:
  sync: true
  github:
    repoEtag: W/"37139630bb1cc026cc8a08171d96936123a272b2358c55838c464fc4fd7e6346"
    releasesEtag: W/"d89c6db0de2a1a2d833c50fd48444271985263002af6400479f180c0a2d834fb"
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
