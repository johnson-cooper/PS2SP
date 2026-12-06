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
  lastCommit: '2026-12-06T08:26:39Z'
latestRelease:
  tag: 3.0.2-mainui
  name: 3.0.2 (MainUI)
  publishedAt: '2026-12-05T08:33:26Z'
  url: 'https://github.com/MainUI-Android/ARMSX2-mainui/releases/tag/3.0.2-mainui'
activity:
  lastSynchronized: '2026-12-06T23:22:53.505Z'
automation:
  sync: true
  github:
    repoEtag: W/"f4476636f63575facfff128cbc7d0297a0a0da0f5ac6efd64b64545383ee577e"
    releasesEtag: W/"24a6c707ae376967e052d2132ac12ed1ab3b2cbf80c53dfa9e5a3414801d78ac"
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
