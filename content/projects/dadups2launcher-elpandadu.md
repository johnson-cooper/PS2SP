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
  lastSynchronized: '2026-12-08T08:36:21.177Z'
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
