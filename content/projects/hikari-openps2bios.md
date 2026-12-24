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
  lastSynchronized: '2026-12-24T17:46:07.856Z'
automation:
  sync: true
  github:
    repoEtag: W/"aaeef9783d59f8d8f87260dec779fa2b8911c87c1bc754e9adff3d330196294e"
    releasesEtag: W/"df5f06800c5e4dbc02ea3dea43cff75d090f14188ae0ec7cc556e32368aae15d"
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
