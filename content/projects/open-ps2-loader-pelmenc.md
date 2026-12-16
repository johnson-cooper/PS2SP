---
name: Open-PS2-Loader
slug: open-ps2-loader-pelmenc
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
  repository: Pelmenc/Open-PS2-Loader
  repositoryId: '399725182'
repository:
  archived: false
  defaultBranch: master
  stars: 0
  forks: 0
  lastCommit: '2026-06-26T08:38:06Z'
latestRelease:
  tag: latest
  name: latest
  publishedAt: '2026-06-26T08:38:07Z'
  url: 'https://github.com/Pelmenc/Open-PS2-Loader/releases/tag/latest'
activity:
  lastSynchronized: '2026-12-16T01:12:54.479Z'
automation:
  sync: true
  github:
    repoEtag: W/"7e41b6e27e2682062900b9277d746c539173f4a53c6e9d8bf97e99a7f93f58fe"
    releasesEtag: W/"1808cc7cf6f594a2904b8988817d8ec59d7192801750d028881a4a5b2a8f04bf"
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
