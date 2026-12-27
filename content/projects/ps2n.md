---
name: ps2n
slug: ps2n
summary: >-
  Static recompiler for PlayStation 2 executables. It reads an Emotion Engine
  (R5900) ELF, finds its functions, translates every instruction into plain C++,
  and links the result against a runtime that stands in for the rest of the
  console: the EE kernel, the hardware registers, the GS, and the IOP. The
  output is an ordinary buildable native program.
categories:
  - runtimes
  - development
tags:
  - auto-discovered
features: []
authors: []
license: GPL-3.0
homepage: 'https://luisbraganca.github.io/ps2n/'
source:
  provider: github
  repository: luisbraganca/ps2n
  repositoryId: '1453786236'
repository:
  archived: false
  defaultBranch: main
  stars: 2
  forks: 0
  lastCommit: '2026-12-26T15:01:35Z'
latestRelease:
  tag: v0.15
  name: PS2Native 0.15
  publishedAt: '2026-12-24T00:35:47Z'
  url: 'https://github.com/luisbraganca/ps2n/releases/tag/v0.15'
activity:
  lastSynchronized: '2026-12-27T14:40:45.393Z'
automation:
  sync: true
  github:
    repoEtag: W/"24cc3b54408349b1e166847570dba84e64e6a786c9c2f8d3649271ab9438e013"
    releasesEtag: W/"de55927c07d8548b7b98a22477d598129875fae03baedbb4c5828edb43c1c578"
discovery:
  method: 'incremental:ps2 in:name,description'
  confidence: 100
  evidence:
    - PS2-specific topic
    - repository description explicitly identifies PS2
  maturity: active-unreleased
verified: false
featured: false
hidden: false
---
Automatically discovered by PS2SP. Relevance evidence is recorded in frontmatter; human curation can expand this entry without disabling automated repository metadata synchronization.
