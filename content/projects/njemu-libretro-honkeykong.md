---
name: NJEMU-Libretro
slug: njemu-libretro-honkeykong
summary: CPS1 CPS2 NEOGEO(CD) Libretro Core
categories:
  - emulators
tags:
  - fork
  - auto-discovered
features: []
authors: []
license: GPL-3.0
homepage: null
source:
  provider: github
  repository: DeadSignalLabs/NJEMU-Libretro
  repositoryId: '1437024425'
repository:
  archived: false
  defaultBranch: main
  stars: 0
  forks: 0
  lastCommit: '2026-12-08T02:20:52Z'
latestRelease:
  tag: null
  name: null
  publishedAt: null
  url: null
activity:
  lastSynchronized: '2026-12-09T05:47:21.828Z'
automation:
  sync: true
  github:
    repoEtag: W/"b40e05ae0ede3d7abb16e8b69579c10362d81ca929bf5b958306d21464244a92"
    releasesEtag: '"a44a5c2f5517906c5b0e2ae3c8bcb6c2ea4652897121970e32ee501f6f53ad1a"'
discovery:
  method: 'incremental:ps2sdk in:name,description,readme'
  confidence: 100
  evidence:
    - README explicitly mentions PlayStation 2
    - README contains PS2 development/toolchain evidence
    - GitHub fork of another repository
    - 'fork lineage traces to indexed PS2 project: phoe-nix/NJEMU'
  maturity: active-unreleased
verified: false
featured: false
hidden: false
relationships:
  forkOf: SumavisionQ5/NJEMU-PS2
  source: phoe-nix/NJEMU
---
Automatically discovered by PS2SP. Relevance evidence is recorded in frontmatter; human curation can expand this entry without disabling automated repository metadata synchronization.
