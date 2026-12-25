---
name: HIKARI-OPENPS2bios
slug: hikari-openps2bios
summary: 'A open source PS2 bios file for emulation purposes. '
categories:
  - emulators
tags:
  - auto-discovered
features: []
authors: []
license: GPL-3.0
homepage: null
source:
  provider: github
  repository: hikari1965/HIKARI-OPENPS2bios
  repositoryId: '1493355981'
repository:
  archived: false
  defaultBranch: main
  stars: 0
  forks: 0
  lastCommit: '2026-12-18T02:40:47Z'
latestRelease:
  tag: v0.10
  name: HIKARI BIOS 0.10
  publishedAt: '2026-12-18T02:40:48Z'
  url: 'https://github.com/hikari1965/HIKARI-OPENPS2bios/releases/tag/v0.10'
activity:
  lastSynchronized: '2026-12-25T17:47:01.199Z'
automation:
  sync: true
  github:
    repoEtag: W/"d14bc7bb301c285dc4ac04166ea7739b87f6e45b08e8984851409a631e5519df"
    releasesEtag: W/"9f323237f0e3c8fe8909f540b7357a4050e240f93ae9d8bc7df879d7009e3ea4"
discovery:
  method: 'incremental:ps2 in:name,description'
  confidence: 100
  evidence:
    - repository description explicitly identifies PS2
    - README explicitly mentions PlayStation 2
    - README contains PS2 development/toolchain evidence
    - published GitHub release present
  maturity: released-active
verified: false
featured: false
hidden: false
---
Automatically discovered by PS2SP. Relevance evidence is recorded in frontmatter; human curation can expand this entry without disabling automated repository metadata synchronization.
