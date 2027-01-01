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
  lastSynchronized: '2027-01-01T08:21:29.684Z'
automation:
  sync: true
  github:
    repoEtag: W/"79c6fd6bc7cc9923f39c0af68e25261eea34cc5d83f76827ef0a19f3abceb31f"
    releasesEtag: W/"7a03ca31f074483bb56219414f1876ab18dbebfd5142bada2647220b098c0510"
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
