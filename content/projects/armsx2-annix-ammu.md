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
  stars: 2
  forks: 0
  lastCommit: '2026-11-30T12:54:13Z'
latestRelease:
  tag: iOS_release
  name: IOS_Release (test)
  publishedAt: '2026-11-30T11:20:04Z'
  url: 'https://github.com/ANNIX-AMMU/ANNUMSX2/releases/tag/iOS_release'
activity:
  lastSynchronized: '2026-11-30T22:36:00.430Z'
automation:
  sync: true
  github:
    repoEtag: W/"b6f070ae87588bd65ea09b2188c6211e6ab6790c1f8832b2d52ce93cc08c3370"
    releasesEtag: W/"26b0bb60d276e72edc75798d5ae0276f7837bd21235b481e4802d82da2a37a3e"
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
