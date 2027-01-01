---
name: Open-PS2-Loader
slug: open-ps2-loader-savantenvs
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
  repository: SavantEnvs/Open-PS2-Loader
  repositoryId: '1487409974'
repository:
  archived: false
  defaultBranch: mayhem
  stars: 0
  forks: 0
  lastCommit: '2026-12-07T21:21:29Z'
latestRelease:
  tag: null
  name: null
  publishedAt: null
  url: null
activity:
  lastSynchronized: '2027-01-01T00:37:48.432Z'
automation:
  sync: true
  github:
    repoEtag: W/"1f6471ebcebaa62fe17691a6d44ca86b0fd8062eccec3d6ae784c750dfc0d344"
    releasesEtag: '"012fc428d44a0f39fdb1931ce7d4f3887c35455781d9fcaf3f56bfed616a413a"'
discovery:
  method: 'incremental:ps2 in:name,description'
  confidence: 100
  evidence:
    - repository name explicitly identifies PS2
    - repository description explicitly identifies PS2
    - GitHub fork of another repository
    - 'fork lineage traces to indexed PS2 project: ps2homebrew/Open-PS2-Loader'
  maturity: active-unreleased
verified: false
featured: false
hidden: false
relationships:
  forkOf: ps2homebrew/Open-PS2-Loader
  source: ps2homebrew/Open-PS2-Loader
---
Automatically discovered by PS2SP. Relevance evidence is recorded in frontmatter; human curation can expand this entry without disabling automated repository metadata synchronization.
