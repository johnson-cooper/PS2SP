---
name: ARMSX2
slug: armsx2-bettercallshiv
summary: Fork of ARMSX2 for AlphaLemuroid
categories:
  - emulators
tags:
  - auto-discovered
  - fork
features: []
authors: []
license: GPL-3.0
homepage: 'https://github.com/BetterCallShiv/AlphaLemuroid'
source:
  provider: github
  repository: BetterCallShiv/ARMSX2
  repositoryId: '1507064991'
repository:
  archived: false
  defaultBranch: master
  stars: 0
  forks: 0
  lastCommit: '2026-12-26T18:35:06Z'
latestRelease:
  tag: android-latest
  name: PS2 core for AlphaLemuroid
  publishedAt: '2026-12-26T18:31:22Z'
  url: 'https://github.com/BetterCallShiv/ARMSX2/releases/tag/android-latest'
activity:
  lastSynchronized: '2026-12-29T09:36:32.300Z'
automation:
  sync: true
  github:
    repoEtag: W/"5659f1e5137229bfea4f03e3b62d9b36bcc86cc75cd4f778527d36c660aa68cf"
    releasesEtag: W/"f2af7969e8652ec8ecea7e18e1bc98a28bf2da47fd798f509387cf3ccd9f69a8"
discovery:
  method: 'incremental:"PlayStation 2" in:name,description,readme'
  confidence: 100
  evidence:
    - README explicitly mentions PlayStation 2
    - published GitHub release present
    - release metadata identifies PS2
    - GitHub fork of another repository
    - 'fork lineage traces to indexed PS2 project: PCSX2/pcsx2'
  maturity: released-active
verified: false
featured: false
hidden: false
relationships:
  forkOf: ARMSX2/ARMSX2
  source: PCSX2/pcsx2
---
Automatically discovered by PS2SP. Relevance evidence is recorded in frontmatter; human curation can expand this entry without disabling automated repository metadata synchronization.
