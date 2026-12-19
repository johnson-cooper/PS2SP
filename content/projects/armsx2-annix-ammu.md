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
  lastSynchronized: '2026-12-19T22:09:30.577Z'
automation:
  sync: true
  github:
    repoEtag: W/"1fd4e0cdbdc75d14d92dfc8eaef282b6156371ff2d9f0a9af8fc414b48dad17c"
    releasesEtag: W/"d33d305d23344f0b68b6715464dc4ae1817ccc425f8ceaaa5383dd7714752139"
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
