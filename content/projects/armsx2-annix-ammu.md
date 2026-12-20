---
name: ARMSX2
slug: armsx2-annix-ammu
summary: ARMSX2 An Emulator for ARM64 Platforms (fork project)
categories:
  - emulators
tags:
  - auto-discovered
  - fork
features: []
authors: []
license: GPL-3.0
homepage: 'https://armsx2.net/'
source:
  provider: github
  repository: ANNIX-AMMU/ANNUMSX2
  repositoryId: '1473940890'
repository:
  archived: false
  defaultBranch: master
  stars: 3
  forks: 0
  lastCommit: '2026-12-18T06:49:56Z'
latestRelease:
  tag: v0.1.2beta6
  name: Repair update
  publishedAt: '2026-12-09T14:41:56Z'
  url: 'https://github.com/ANNIX-AMMU/ANNUMSX2/releases/tag/v0.1.2beta6'
activity:
  lastSynchronized: '2026-12-20T22:24:39.284Z'
automation:
  sync: true
  github:
    repoEtag: W/"b2b63a34144196cc002e02e1adf47f4a2e01b6819d08745a0211ce551eb28c2e"
    releasesEtag: W/"8d7b5d9222dd5ec4a6f5b31e64f8fe5f51e514cb76c1e56661896a6246f3badd"
discovery:
  method: 'incremental:"PlayStation 2" in:name,description,readme'
  confidence: 95
  evidence:
    - README explicitly mentions PlayStation 2
    - GitHub fork of another repository
    - 'fork lineage traces to indexed PS2 project: PCSX2/pcsx2'
  maturity: active-unreleased
verified: false
featured: false
hidden: false
relationships:
  forkOf: ARMSX2/ARMSX2
  source: PCSX2/pcsx2
---
Automatically discovered by PS2SP. Relevance evidence is recorded in frontmatter; human curation can expand this entry without disabling automated repository metadata synchronization.
