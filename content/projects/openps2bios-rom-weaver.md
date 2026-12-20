---
name: OpenPS2BIOS
slug: openps2bios-rom-weaver
summary: >-
  Experimental open-source replacement PlayStation 2 BIOS for emulators. MIT
  licensed.
categories:
  - utilities
tags:
  - auto-discovered
  - fork
features: []
authors: []
license: MIT
homepage: null
source:
  provider: github
  repository: rom-weaver/OpenPS2BIOS
  repositoryId: '1497384010'
repository:
  archived: false
  defaultBranch: main
  stars: 0
  forks: 0
  lastCommit: '2026-12-17T23:03:37Z'
latestRelease:
  tag: rom-weaver-memory-cards-b20bb7a
  name: OpenPS2BIOS 0.8 with memory card and controller modules (b20bb7a)
  publishedAt: '2026-12-17T22:01:29Z'
  url: >-
    https://github.com/rom-weaver/OpenPS2BIOS/releases/tag/rom-weaver-memory-cards-b20bb7a
activity:
  lastSynchronized: '2026-12-20T18:24:10.768Z'
automation:
  sync: true
  github:
    repoEtag: W/"43e88f786f517b85fcfd3aad12af6f97a89c09c5d589606d9d94494b1f6f1132"
    releasesEtag: W/"4c163de99fc010a88907235b04ee58ffd85b36449a9605c5eaba156588032968"
discovery:
  method: 'incremental:ps2sdk in:name,description,readme'
  confidence: 100
  evidence:
    - repository description explicitly identifies PS2
    - README explicitly mentions PlayStation 2
    - README contains PS2 development/toolchain evidence
    - published GitHub release present
    - GitHub fork of another repository
    - 'fork lineage traces to indexed PS2 project: TamaribaEmu/OpenPS2BIOS'
  maturity: prerelease-only
verified: false
featured: false
hidden: false
relationships:
  forkOf: TamaribaEmu/OpenPS2BIOS
  source: TamaribaEmu/OpenPS2BIOS
---
Automatically discovered by PS2SP. Relevance evidence is recorded in frontmatter; human curation can expand this entry without disabling automated repository metadata synchronization.
