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
  lastSynchronized: '2026-12-29T18:02:37.435Z'
automation:
  sync: true
  github:
    repoEtag: W/"6caf7cfea8f70f825af92e910eedd8149c2b9f5bcc3da16b5274e6b3f057326c"
    releasesEtag: W/"d47b4aba52fa0089b06fdbfdc59406cbf5fc61bc0b06a4f41f9dde395f48939f"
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
