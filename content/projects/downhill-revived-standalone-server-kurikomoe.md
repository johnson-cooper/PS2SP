---
name: downhill-revived-standalone-server
slug: downhill-revived-standalone-server-kurikomoe
summary: >-
  「自建服版」A PC port of Downhill Domination (PS2), built on a matching
  decompilation. Bring your own disc.
categories:
  - preservation
  - development
  - ports
tags:
  - auto-discovered
  - fork
features: []
authors: []
license: GPL-3.0
homepage: 'https://downhill-revived.pages.dev'
source:
  provider: github
  repository: kurikomoe/downhill-revived-standalone-server
  repositoryId: '1497741176'
repository:
  archived: false
  defaultBranch: main
  stars: 0
  forks: 0
  lastCommit: '2026-12-15T12:23:56Z'
latestRelease:
  tag: v1.0.0
  name: initial release
  publishedAt: '2026-12-15T12:23:56Z'
  url: >-
    https://github.com/kurikomoe/downhill-revived-standalone-server/releases/tag/v1.0.0
activity:
  lastSynchronized: '2026-12-16T12:53:56.132Z'
automation:
  sync: true
discovery:
  method: 'incremental:ps2sdk in:name,description,readme'
  confidence: 100
  evidence:
    - repository description explicitly identifies PS2
    - README explicitly mentions PlayStation 2
    - README contains PS2 development/toolchain evidence
    - published GitHub release present
    - GitHub fork of another repository
    - 'fork lineage traces to indexed PS2 project: skuza-oss/downhill-revived'
  maturity: released-active
verified: false
featured: false
hidden: false
relationships:
  forkOf: skuza-oss/downhill-revived
  source: skuza-oss/downhill-revived
---

Automatically discovered by PS2SP. Relevance evidence is recorded in frontmatter; human curation can expand this entry without disabling automated repository metadata synchronization.
