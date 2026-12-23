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
  lastSynchronized: '2026-12-23T17:18:14.898Z'
automation:
  sync: true
  github:
    repoEtag: W/"162f0b2e4d01e906791dcefbaf4ea23dd6262376a6dd801cc6c6d8aaa42b673a"
    releasesEtag: W/"f0e32eb622caf6b2f4b9743981a76bca1d2d3e3314785b82a247781e97e895e0"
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
