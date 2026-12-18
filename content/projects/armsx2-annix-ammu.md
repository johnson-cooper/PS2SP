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
  lastSynchronized: '2026-12-18T22:48:39.170Z'
automation:
  sync: true
  github:
    repoEtag: W/"fd8b8bc4e5a8b65da371d5415560ab951a4bc16c823fabcbe8af14c895852a67"
    releasesEtag: W/"445d6b3f578b765a10caff0631b94e04e1bced7f748796dc63804f745a05c714"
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
