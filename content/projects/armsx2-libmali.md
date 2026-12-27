---
name: armsx2-libmali
slug: armsx2-libmali
summary: >-
  Vulkan driver for Arm Mali (G615) on the stock kbase kernel driver, built for
  the ARMSX2 PS2 emulator
categories:
  - drivers
  - emulators
tags:
  - auto-discovered
  - pending-promoted
  - prerelease-only
features: []
authors: []
license: null
homepage: null
source:
  provider: github
  repository: bmdhacks/malisx2
  repositoryId: '1396628888'
  url: 'https://github.com/bmdhacks/armsx2-libmali'
repository:
  archived: false
  defaultBranch: main
  stars: 372
  forks: 33
  lastCommit: '2026-12-24T23:32:15Z'
latestRelease:
  tag: v0.8.1
  name: malisx2 0.8.1
  publishedAt: '2026-12-24T23:32:15Z'
  url: 'https://github.com/bmdhacks/malisx2/releases/tag/v0.8.1'
activity:
  lastChecked: '2026-09-30T16:31:42.278Z'
  lastSynchronized: '2026-12-27T14:38:15.503Z'
automation:
  sync: true
  github:
    repoEtag: W/"b8dbe46a65ca6aa8695aa496e8af13a65e94639165985c9209f747dc742a5a60"
    releasesEtag: W/"5a76c5c5616f735bf19f7527e43424ca7a6b96febf3c2c2f0034bbd72371be1e"
discovery:
  method: 'pending-promotion:incremental:ps2 in:name,description'
  confidence: 85
  evidence:
    - repository description explicitly identifies PS2
    - README explicitly mentions PlayStation 2
    - published GitHub release present
  maturity: prerelease-only
verified: false
featured: false
hidden: false
---
Automatically promoted from PS2SP's discovery review queue because it met the public catalog threshold. This entry is not yet human-verified; upstream repository and release metadata will continue to synchronize automatically.
