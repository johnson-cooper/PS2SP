---
name: OPL-Daily-Builds
slug: opl-daily-builds-leileiwe
summary: OPL "Daily" Builds (Releases)
categories:
  - loaders
tags:
  - opl
  - hdloader
  - homebrew
  - fork
  - auto-discovered
features:
  - usb
  - hdd
  - network
  - mx4sio
authors: []
license: AFL-3.0
homepage: 'http://www.ps2-home.com/forum/viewtopic.php?f=13&t=3'
source:
  provider: github
  repository: leileiwe/OPL-Daily-Builds
  repositoryId: '315868587'
repository:
  archived: false
  defaultBranch: master
  stars: 0
  forks: 0
  lastCommit: '2020-11-25T08:14:02Z'
latestRelease:
  tag: latest
  name: Latest development builds
  publishedAt: '2020-11-25T08:14:03Z'
  url: 'https://github.com/leileiwe/OPL-Daily-Builds/releases/tag/latest'
activity:
  lastSynchronized: '2026-11-29T08:48:48.444Z'
automation:
  sync: true
  github:
    repoEtag: W/"28405f4a2fe7a11ded512d95e5ffed4f157646eab644fd218347b8e5bedd187c"
    releasesEtag: W/"0a4ceea87d9cfcb081893d222e04c0c5b587d9d473c79d8658280055aecc0194"
discovery:
  method: 'fork-network:Jay-Jay-OPL/OPL-Daily-Builds'
  confidence: 100
  evidence:
    - README explicitly mentions PlayStation 2
    - README contains PS2 development/toolchain evidence
    - published GitHub release present
    - GitHub fork of another repository
    - 'fork lineage traces to indexed PS2 project: ps2homebrew/Open-PS2-Loader'
  maturity: prerelease-only
verified: false
featured: false
hidden: false
relationships:
  forkOf: Jay-Jay-OPL/OPL-Daily-Builds
  source: ps2homebrew/Open-PS2-Loader
---
Automatically discovered by PS2SP. Relevance evidence is recorded in frontmatter; human curation can expand this entry without disabling automated repository metadata synchronization.
