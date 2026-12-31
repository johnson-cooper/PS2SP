---
name: gh2-android
slug: gh2-android
summary: >-
  Native Android port of Guitar Hero II (PS2) powered by static recompilation,
  SDL3, and Vulkan.
categories:
  - preservation
  - development
  - ports
tags:
  - auto-discovered
features: []
authors: []
license: GPL-3.0
homepage: null
source:
  provider: github
  repository: p4z8n1vr/gh2-android
  repositoryId: '1508475054'
repository:
  archived: false
  defaultBranch: main
  stars: 1
  forks: 0
  lastCommit: '2026-12-31T01:28:50Z'
latestRelease:
  tag: v0.3.0
  name: Guitar Hero 2 v0.3.0
  publishedAt: '2026-12-30T00:49:40Z'
  url: 'https://github.com/p4z8n1vr/gh2-android/releases/tag/v0.3.0'
activity:
  lastSynchronized: '2026-12-31T10:56:28.007Z'
automation:
  sync: true
  github:
    repoEtag: W/"17829bb343c0a8acfadd3ebb42c9519085596490d9fce45048b360cf614bde24"
    releasesEtag: W/"0a70ba15dd4d9896437d386bafc98dfea45f0cbda8db3764984026a29f170a6f"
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
