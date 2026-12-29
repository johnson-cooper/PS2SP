---
name: njemu-projet-1
slug: njemu-projet-1-nabilgames
summary: CPS1 CPS2 NEOGEO(CD)Emulators for PS2/PSP/PSVita and Desktop
categories:
  - utilities
tags:
  - auto-discovered
  - pending-promoted
  - active-unreleased
  - fork
features: []
authors: []
license: GPL-3.0
homepage: 'https://fjtrujy.github.io/NJEMU/'
source:
  provider: github
  repository: nabilgames/njemu-projet-1
  repositoryId: '1501239519'
repository:
  archived: false
  defaultBranch: master
  stars: 0
  forks: 0
  lastCommit: '2026-12-20T12:26:36Z'
latestRelease:
  tag: development
  name: NJEMU Development · 3.0.0-pre.1232+gd07c8be7 (d07c8be7)
  publishedAt: '2026-12-19T12:27:22Z'
  url: 'https://github.com/nabilgames/njemu-projet-1/releases/tag/development'
activity:
  lastSynchronized: '2026-12-29T23:40:36.796Z'
automation:
  sync: true
  github:
    repoEtag: W/"63d052c9c016ee4bb25686185c91d5e26a4e28e26c402a3e3001e37b982a0aa9"
    releasesEtag: W/"fd2bcd555a4fc59c017f1f2484e4407d7f749fc4e1a17e5c70705b8e141d828d"
discovery:
  method: 'incremental:ps2 in:name,description'
  confidence: 100
  evidence:
    - repository description explicitly identifies PS2
    - README explicitly mentions PlayStation 2
    - README contains PS2 development/toolchain evidence
    - published GitHub release present
    - release metadata identifies PS2
    - GitHub fork of another repository
    - 'fork lineage traces to indexed PS2 project: phoe-nix/NJEMU'
  maturity: prerelease-only
verified: false
featured: false
hidden: false
relationships:
  forkOf: fjtrujy/NJEMU
  source: phoe-nix/NJEMU
---
Automatically discovered by PS2SP. Relevance evidence is recorded in frontmatter; human curation can expand this entry without disabling automated repository metadata synchronization.
