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
  stars: 366
  forks: 49
  lastCommit: '2026-12-22T00:59:19Z'
latestRelease:
  tag: v0.9.0
  name: Downhill Revived 0.9.0
  publishedAt: '2026-12-22T00:59:49Z'
  url: 'https://github.com/skuza-oss/downhill-revived/releases/tag/v0.9.0'
activity:
  lastSynchronized: '2027-01-01T23:39:06.000Z'
automation:
  sync: true
  github:
    repoEtag: W/"b4ff8e627ddb9a6448ed0734aa9d3e4b427d7ffa4383fb40753b114ba45d711d"
    releasesEtag: W/"74c1816a211d2a5acc3d669cb02d5104cf82b3901cf3b02dfd1ba6b1f2a23d3c"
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
