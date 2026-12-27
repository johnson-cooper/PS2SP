---
name: downhill-revived
slug: downhill-revived
summary: >-
  A PC port of Downhill Domination (PS2), built on a matching decompilation.
  Bring your own disc.
categories:
  - preservation
  - development
  - ports
tags:
  - auto-discovered
features: []
authors: []
license: GPL-3.0
homepage: 'https://downhill-revived.pages.dev'
source:
  provider: github
  repository: skuza-oss/downhill-revived
  repositoryId: '1423433613'
repository:
  archived: false
  defaultBranch: main
  stars: 358
  forks: 49
  lastCommit: '2026-12-22T00:59:19Z'
latestRelease:
  tag: v0.9.0
  name: Downhill Revived 0.9.0
  publishedAt: '2026-12-22T00:59:49Z'
  url: 'https://github.com/skuza-oss/downhill-revived/releases/tag/v0.9.0'
activity:
  lastSynchronized: '2026-12-27T23:54:21.691Z'
automation:
  sync: true
  github:
    repoEtag: W/"121735a5dc54678387a4da41fef0059ee844d40bad5dc9de1a649592e0bbb486"
    releasesEtag: W/"62385eefd638c7fac99686cc2cd3770b3144c2eaec8dda6f255b59de7c5b3d10"
discovery:
  method: 'incremental:ps2 in:name,description'
  confidence: 100
  evidence:
    - repository description explicitly identifies PS2
    - README explicitly mentions PlayStation 2
    - README contains PS2 development/toolchain evidence
    - published GitHub release present
  maturity: released-active
verified: false
featured: false
hidden: false
---
Automatically discovered by PS2SP. Relevance evidence is recorded in frontmatter; human curation can expand this entry without disabling automated repository metadata synchronization.
