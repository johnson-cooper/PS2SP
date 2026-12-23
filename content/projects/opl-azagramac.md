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
  lastSynchronized: '2026-12-23T10:01:21.882Z'
automation:
  sync: true
  github:
    repoEtag: W/"b9d6e2e1d06e9e2556ad87590aee903092357f69cb7a7479f9db5ec56172df3f"
    releasesEtag: W/"2f35ad465b0ab2bc6357a4419414db835740fa1ff73abaafcac516e9037d5055"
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
