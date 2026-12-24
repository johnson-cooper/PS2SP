---
name: OpenPS2BIOS
slug: openps2bios
summary: >-
  Experimental open-source replacement PlayStation 2 BIOS for emulators. MIT
  licensed, no Sony firmware.
categories:
  - utilities
tags:
  - auto-discovered
features: []
authors: []
license: MIT
homepage: null
source:
  provider: github
  repository: TamaribaEmu/OpenPS2BIOS
  repositoryId: '1422380564'
repository:
  archived: false
  defaultBranch: main
  stars: 314
  forks: 12
  lastCommit: '2026-12-14T22:53:54Z'
latestRelease:
  tag: v0.8
  name: OpenPS2BIOS 0.8
  publishedAt: '2026-12-14T22:53:54Z'
  url: 'https://github.com/TamaribaEmu/OpenPS2BIOS/releases/tag/v0.8'
activity:
  lastSynchronized: '2026-12-24T10:25:25.138Z'
automation:
  sync: true
  github:
    repoEtag: W/"76cf06a0e6b4f83d65f30f4c6106198f39c05939b563fc278d729739ccfaabf9"
    releasesEtag: W/"aff924c64fdba188d0baf69acc327eb7b64dc6f8000adda7d0d1fcbe04068b34"
discovery:
  method: 'incremental:ps2sdk in:name,description,readme'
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
