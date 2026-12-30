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
  lastSynchronized: '2026-12-30T06:30:11.918Z'
automation:
  sync: true
  github:
    repoEtag: W/"c595c93933ef24ad0d20a40990abbaa85e7e0df526b5005335d2b992f15d08e4"
    releasesEtag: W/"91ada6a8a3ec2289e1884a5eb1f65c641b956c9a6f9f7a88f4305ab7833ba7da"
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
