---
name: ARMSX2-mainui
slug: armsx2-mainui-mainui-android
summary: ARMSX2 - The Playstation 2 Emulator for ARM64 Platforms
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
  repository: MainUI-Android/ARMSX2-mainui
  repositoryId: '1454347712'
repository:
  archived: false
  defaultBranch: master
  stars: 0
  forks: 0
  lastCommit: '2026-12-27T17:10:18Z'
latestRelease:
  tag: 3.0.6-mainui
  name: 3.0.6 (MainUI)
  publishedAt: '2026-12-25T17:30:33Z'
  url: 'https://github.com/MainUI-Android/ARMSX2-mainui/releases/tag/3.0.6-mainui'
activity:
  lastSynchronized: '2027-01-01T23:38:45.020Z'
automation:
  sync: true
  github:
    repoEtag: W/"e896da60094e8d6e0d5af6884f51b720466d3769ff5c2274f00f4d32afe80db8"
    releasesEtag: W/"1dd6494914020b8150728450c12e91d5f11d7f8457b16b127cc4071744065cfb"
discovery:
  method: 'incremental:"PlayStation 2" in:name,description,readme'
  confidence: 100
  evidence:
    - repository description explicitly identifies PS2
    - README explicitly mentions PlayStation 2
    - published GitHub release present
    - GitHub fork of another repository
    - 'fork lineage traces to indexed PS2 project: PCSX2/pcsx2'
  maturity: released-active
verified: false
featured: false
hidden: false
relationships:
  forkOf: ARMSX2/ARMSX2
  source: PCSX2/pcsx2
---
Automatically discovered by PS2SP. Relevance evidence is recorded in frontmatter; human curation can expand this entry without disabling automated repository metadata synchronization.
