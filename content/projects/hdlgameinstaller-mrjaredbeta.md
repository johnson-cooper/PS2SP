---
name: HDLGameInstaller
slug: hdlgameinstaller-mrjaredbeta
summary: The HDLoader game installer
categories:
  - installers
  - loaders
tags:
  - hdd
  - hdloader
  - installer
  - fork
  - auto-discovered
features:
  - hdd
authors: []
license: null
homepage: null
source:
  provider: github
  repository: mrjaredbeta/HDLGameInstaller
  repositoryId: '708559552'
repository:
  archived: false
  defaultBranch: main
  stars: 0
  forks: 0
  lastCommit: '2023-10-24T00:36:11Z'
latestRelease:
  tag: latest
  name: Development build
  publishedAt: '2023-10-24T00:36:12Z'
  url: 'https://github.com/mrjaredbeta/HDLGameInstaller/releases/tag/latest'
activity:
  lastSynchronized: '2026-12-13T17:43:32.553Z'
automation:
  sync: true
  github:
    repoEtag: W/"84da4abe1582ef5134faf61f7a323fe86467f739fe2ffd3a5723345a040b3d8f"
    releasesEtag: W/"539c06381ff31fcf25d5f445c81f34aecd04d25305f447e90b1ca0ffc7a010ce"
discovery:
  method: 'fork-network:ps2homebrew/HDLGameInstaller'
  confidence: 100
  evidence:
    - README explicitly mentions PlayStation 2
    - README contains PS2 development/toolchain evidence
    - published GitHub release present
    - GitHub fork of another repository
    - 'fork lineage traces to indexed PS2 project: ps2homebrew/HDLGameInstaller'
  maturity: prerelease-only
verified: false
featured: false
relationships:
  forkOf: ps2homebrew/HDLGameInstaller
  source: ps2homebrew/HDLGameInstaller
---
Automatically discovered by PS2SP. Relevance evidence is recorded in frontmatter; human curation can expand this entry without disabling automated repository metadata synchronization.
