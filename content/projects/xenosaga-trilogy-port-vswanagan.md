---
name: xenosaga-trilogy-port
slug: xenosaga-trilogy-port-vswanagan
summary: >-
  Native Linux port of the Xenosaga trilogy (PS2), built from the OpokXeno
  decompilations with AI assistance (Claude). One launcher and AppImage; bring
  your own discs. No game data included.
categories:
  - launchers
  - ports
  - games
tags:
  - auto-discovered
  - fork
features: []
authors: []
license: GPL-3.0
homepage: null
source:
  provider: github
  repository: vswanagan/xenosaga-trilogy-port
  repositoryId: '1513360995'
repository:
  archived: false
  defaultBranch: main
  stars: 0
  forks: 0
  lastCommit: '2026-12-27T04:04:27Z'
latestRelease:
  tag: null
  name: null
  publishedAt: null
  url: null
activity:
  lastSynchronized: '2026-12-27T07:18:06.573Z'
automation:
  sync: true
  github:
    repoEtag: W/"7139bc1d9b22146123c1dc0d2bb1697305fe9db74e1c5393e4d610e536027303"
    releasesEtag: '"84b6f34aee79ed4fdda98846b3983e362bab3177422b1cae45242ae1fd629f0c"'
discovery:
  method: 'incremental:ps2 in:name,description'
  confidence: 100
  evidence:
    - repository description explicitly identifies PS2
    - README explicitly mentions PlayStation 2
    - GitHub fork of another repository
    - >-
      fork lineage traces to indexed PS2 project:
      xenosagaport/xenosaga-trilogy-port
  maturity: active-unreleased
verified: false
featured: false
hidden: false
relationships:
  forkOf: xenosagaport/xenosaga-trilogy-port
  source: xenosagaport/xenosaga-trilogy-port
---
Automatically discovered by PS2SP. Relevance evidence is recorded in frontmatter; human curation can expand this entry without disabling automated repository metadata synchronization.
