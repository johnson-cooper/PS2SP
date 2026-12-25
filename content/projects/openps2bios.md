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
  forks: 14
  lastCommit: '2026-12-14T22:53:54Z'
latestRelease:
  tag: v0.8
  name: OpenPS2BIOS 0.8
  publishedAt: '2026-12-14T22:53:54Z'
  url: 'https://github.com/TamaribaEmu/OpenPS2BIOS/releases/tag/v0.8'
activity:
  lastSynchronized: '2026-12-25T10:34:02.354Z'
automation:
  sync: true
  github:
    repoEtag: W/"1f5c13f02d2c1be21d3a0f29815aaaf0a7de1cc635698970c92e4065a30e2fd5"
    releasesEtag: W/"97ec266bacb194d3150dd3f06fc92e077e01ec9d2eca4d537e1b4580be2f9f48"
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
