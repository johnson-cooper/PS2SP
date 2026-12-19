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
  lastCommit: '2026-12-19T13:27:29Z'
latestRelease:
  tag: v0.12
  name: PS2Native 0.12
  publishedAt: '2026-12-18T14:25:10Z'
  url: 'https://github.com/luisbraganca/ps2n/releases/tag/v0.12'
activity:
  lastSynchronized: '2026-12-19T14:13:20.160Z'
automation:
  sync: true
  github:
    repoEtag: W/"a33d368e0dd42253b5dbaa036dd50462c5e020a2e9de2b322ea30360b8dea3c1"
    releasesEtag: W/"1a98e107c8391818e921265568caa0abd9648da34899752bbb294939a9325bbc"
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
