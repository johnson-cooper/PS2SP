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
  stars: 331
  forks: 32
  lastCommit: '2026-12-17T19:15:04Z'
latestRelease:
  tag: v0.7.2
  name: malisx2 0.7.2
  publishedAt: '2026-12-17T18:07:10Z'
  url: 'https://github.com/bmdhacks/malisx2/releases/tag/v0.7.2'
activity:
  lastChecked: '2026-09-30T16:31:42.278Z'
  lastSynchronized: '2026-12-19T14:10:49.399Z'
automation:
  sync: true
  github:
    repoEtag: W/"fb9d090f0ad2f9b4d85191742619bfb94b1dd88c5dcb08608b7eb6e87670343c"
    releasesEtag: W/"7945ca09586ae595effaf5c83d6596d8caae103d22a74933346c0dc01e2f63ca"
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
