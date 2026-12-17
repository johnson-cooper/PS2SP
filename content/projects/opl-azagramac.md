---
name: OPL
slug: opl-azagramac
summary: Game and app loader for Sony PlayStation 2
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
homepage: 'https://ps2homebrew.github.io/Open-PS2-Loader/'
source:
  provider: github
  repository: azagramac/OPL
  repositoryId: '1185455351'
repository:
  archived: false
  defaultBranch: master
  stars: 0
  forks: 0
  lastCommit: '2026-12-04T23:08:30Z'
latestRelease:
  tag: latest
  name: latest
  publishedAt: '2026-12-04T23:08:31Z'
  url: 'https://github.com/azagramac/OPL/releases/tag/latest'
activity:
  lastSynchronized: '2026-12-17T09:52:32.121Z'
automation:
  sync: true
  github:
    repoEtag: W/"6ff2ec3aea2f63c4429c01069cbca66051ab0a4353b62b123e761af5b5856c80"
    releasesEtag: W/"0a476d8c51c8bc5db101e874d982b451835674caa5bf18e7a930f2d92eb48dd0"
discovery:
  method: 'fork-network:ps2homebrew/Open-PS2-Loader'
  confidence: 100
  evidence:
    - repository description explicitly identifies PS2
    - README contains PS2 development/toolchain evidence
    - GitHub fork of another repository
    - 'fork lineage traces to indexed PS2 project: ps2homebrew/Open-PS2-Loader'
  maturity: active-unreleased
verified: false
featured: false
relationships:
  forkOf: ps2homebrew/Open-PS2-Loader
  source: ps2homebrew/Open-PS2-Loader
---
Automatically discovered by PS2SP. Relevance evidence is recorded in frontmatter; human curation can expand this entry without disabling automated repository metadata synchronization.
