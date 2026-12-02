---
name: Open-PS2-Loader
slug: open-ps2-loader-calos9999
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
  repository: calos9999/Open-PS2-Loader
  repositoryId: '938142402'
repository:
  archived: false
  defaultBranch: master
  stars: 0
  forks: 0
  lastCommit: '2026-06-19T11:05:54Z'
latestRelease:
  tag: latest
  name: latest
  publishedAt: '2026-06-19T11:05:55Z'
  url: 'https://github.com/calos9999/Open-PS2-Loader/releases/tag/latest'
activity:
  lastSynchronized: '2026-12-02T10:55:07.368Z'
automation:
  sync: true
  github:
    repoEtag: W/"8928ad163b4ed16646785edccca01a9df0937f11616b8c2a31531bd3e878cb73"
    releasesEtag: W/"3500536e2217ddad9d70ae230123f16c2ca38e033421a6f0cc916650598bbf75"
discovery:
  method: 'fork-network:ps2homebrew/Open-PS2-Loader'
  confidence: 100
  evidence:
    - repository name explicitly identifies PS2
    - repository description explicitly identifies PS2
    - published GitHub release present
    - release contains a PS2-style ELF asset
    - GitHub fork of another repository
    - 'fork lineage traces to indexed PS2 project: ps2homebrew/Open-PS2-Loader'
  maturity: prerelease-only
verified: false
featured: false
hidden: false
relationships:
  forkOf: ps2homebrew/Open-PS2-Loader
  source: ps2homebrew/Open-PS2-Loader
---
Automatically discovered by PS2SP. Relevance evidence is recorded in frontmatter; human curation can expand this entry without disabling automated repository metadata synchronization.
