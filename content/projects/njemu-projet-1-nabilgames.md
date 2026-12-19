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
  lastCommit: '2026-12-19T13:24:13Z'
latestRelease:
  tag: development
  name: NJEMU Development · 3.0.0-pre.1200+g90f3a388 (90f3a388)
  publishedAt: '2026-12-19T12:27:22Z'
  url: 'https://github.com/nabilgames/njemu-projet-1/releases/tag/development'
activity:
  lastSynchronized: '2026-12-19T14:40:51.278Z'
automation:
  sync: true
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
