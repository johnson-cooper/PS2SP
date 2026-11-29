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
  stars: 246
  forks: 24
  lastCommit: '2026-11-25T07:08:06Z'
latestRelease:
  tag: 1.5.2
  name: 1.5.2
  publishedAt: '2026-11-25T07:12:08Z'
  url: 'https://github.com/sd2psXtd/firmware/releases/tag/1.5.2'
activity:
  lastChecked: '2026-10-01T03:27:44.437Z'
  lastSynchronized: '2026-11-29T08:48:06.380Z'
automation:
  sync: true
  github:
    repoEtag: W/"cebe90283f5da3f5749132e198cd9d1d20a9bedc78aaa05055419223da8fe1ec"
    releasesEtag: W/"a614262d1a9ef13f9eedbb4184f8913b21f03f68b2377bb0333ccb69bfdd229f"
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
