---
name: PumpkinOS
slug: pumpkinos-andyvand
summary: PumpkinOS is a re-implementation of PalmOS.
categories:
  - ports
tags:
  - fork
  - auto-discovered
features: []
authors: []
license: GPL-3.0
homepage: null
source:
  provider: github
  repository: andyvand/PumpkinOS
  repositoryId: '1134862011'
repository:
  archived: false
  defaultBranch: master
  stars: 2
  forks: 0
  lastCommit: '2026-12-21T09:00:23Z'
latestRelease:
  tag: '1.0'
  name: '1.0'
  publishedAt: '2026-02-02T16:18:52Z'
  url: 'https://github.com/andyvand/PumpkinOS/releases/tag/1.0'
activity:
  lastSynchronized: '2027-01-02T06:19:03.179Z'
automation:
  sync: true
  github:
    repoEtag: W/"5751973e9ca99f0949b99dec9140d67de3fc5d725eab840a9c4d5d9a91340392"
    releasesEtag: W/"20bb1b9d6e5ae7b26515318f04a8ee2f59fc6748edcb09198200258ce11d783e"
discovery:
  method: 'incremental:ps2sdk in:name,description,readme'
  confidence: 100
  evidence:
    - README explicitly mentions PlayStation 2
    - README contains PS2 development/toolchain evidence
    - published GitHub release present
    - release metadata identifies PS2
    - GitHub fork of another repository
  maturity: released-active
verified: false
featured: false
hidden: false
relationships:
  forkOf: migueletto/PumpkinOS
  source: migueletto/PumpkinOS
---
Automatically discovered by PS2SP. Relevance evidence is recorded in frontmatter; human curation can expand this entry without disabling automated repository metadata synchronization.
