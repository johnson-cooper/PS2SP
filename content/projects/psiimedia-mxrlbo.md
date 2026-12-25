---
name: psiimedia
slug: psiimedia-mxrlbo
summary: Multimedia player for Sony PlayStation 2
categories:
  - media
tags:
  - media-player
  - video
  - audio
  - fork
  - auto-discovered
features:
  - usb
  - hdd
  - network
authors: []
license: null
homepage: null
source:
  provider: github
  repository: mxrlbo/psiimedia
  repositoryId: '1360675420'
repository:
  archived: false
  defaultBranch: master
  stars: 0
  forks: 0
  lastCommit: '2023-08-05T07:09:16Z'
latestRelease:
  tag: null
  name: null
  publishedAt: null
  url: null
activity:
  lastSynchronized: '2026-12-25T03:10:06.320Z'
automation:
  sync: true
  github:
    repoEtag: W/"93466b8bf2b2304e861035e8229d68db2ce6dbbdf8a6b40383fc2f183cb05d72"
    releasesEtag: '"e7a3a7e6f135f69ee4dcc1e6ada34f1c8cd92cf9b3165d8c43f0028d900e19f2"'
discovery:
  method: 'fork-network:ps2homebrew/SMS'
  confidence: 100
  evidence:
    - repository description explicitly identifies PS2
    - README explicitly mentions PlayStation 2
    - README contains PS2 development/toolchain evidence
    - GitHub fork of another repository
    - 'fork lineage traces to indexed PS2 project: ps2homebrew/SMS'
  maturity: dormant-unreleased
verified: false
featured: false
relationships:
  forkOf: ps2homebrew/SMS
  source: ps2homebrew/SMS
---
Automatically discovered by PS2SP. Relevance evidence is recorded in frontmatter; human curation can expand this entry without disabling automated repository metadata synchronization.
