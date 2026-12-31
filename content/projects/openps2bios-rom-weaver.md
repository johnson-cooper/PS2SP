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
  lastCommit: '2026-12-26T02:15:49Z'
latestRelease:
  tag: rom-weaver-memory-cards-5e6493f
  name: >-
    OpenPS2BIOS 0.8 with memory card, controller, multitap and sound modules
    (5e6493f)
  publishedAt: '2026-12-25T22:34:05Z'
  url: >-
    https://github.com/rom-weaver/OpenPS2BIOS/releases/tag/rom-weaver-memory-cards-5e6493f
activity:
  lastSynchronized: '2026-12-31T18:47:46.125Z'
automation:
  sync: true
  github:
    repoEtag: W/"4d49bf827f55185562e36321149da422cf8bb7e4db861d18c651156f820beaa9"
    releasesEtag: W/"02595bc5cb41d59ae11c0bb34c4dd370be35bbbe7005860eeefaf342423161d7"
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
