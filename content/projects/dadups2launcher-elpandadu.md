---
name: DaduPs2Launcher
slug: dadups2launcher-elpandadu
summary: >-
  A modern PlayStation 2 launcher based on Open PS2 Loader with a redesigned
  interface, visual improvements, cover art support, and enhanced browsing
  experience.
categories:
  - launchers
tags:
  - auto-discovered
  - fork
features: []
authors: []
license: AFL-3.0
homepage: null
source:
  provider: github
  repository: ElPanDadu/DaduPs2Launcher
  repositoryId: '1488052794'
repository:
  archived: false
  defaultBranch: main
  stars: 0
  forks: 0
  lastCommit: '2026-12-08T06:32:05Z'
latestRelease:
  tag: v1.0.0
  name: DaduPS2Launcher (DPL) v1.0.0
  publishedAt: '2026-12-08T06:42:03Z'
  url: 'https://github.com/ElPanDadu/DaduPs2Launcher/releases/tag/v1.0.0'
activity:
  lastSynchronized: '2027-01-02T13:48:41.967Z'
automation:
  sync: true
  github:
    repoEtag: W/"442724f3d7d37e249e94624c4c79df010f93f6d08276ba5df8f5d634fcf9c2db"
    releasesEtag: W/"86cb31d2252f2557f74ec146d60a6eca9128cf7d557c7339c8135a41f6d27a31"
discovery:
  method: 'incremental:ps2 in:name,description'
  confidence: 100
  evidence:
    - repository description explicitly identifies PS2
    - README explicitly mentions PlayStation 2
    - README contains PS2 development/toolchain evidence
    - published GitHub release present
    - release contains a PS2-style ELF asset
    - GitHub fork of another repository
    - 'fork lineage traces to indexed PS2 project: Irfanlesnar/PS2-Launcher'
  maturity: released-active
verified: false
featured: false
hidden: false
relationships:
  forkOf: Irfanlesnar/PS2-Launcher
  source: Irfanlesnar/PS2-Launcher
---
Automatically discovered by PS2SP. Relevance evidence is recorded in frontmatter; human curation can expand this entry without disabling automated repository metadata synchronization.
