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
  stars: 303
  forks: 10
  lastCommit: '2026-11-22T19:42:22Z'
latestRelease:
  tag: v0.7
  name: OpenPS2BIOS 0.7
  publishedAt: '2026-11-22T19:42:22Z'
  url: 'https://github.com/TamaribaEmu/OpenPS2BIOS/releases/tag/v0.7'
activity:
  lastSynchronized: '2026-12-02T10:55:19.338Z'
automation:
  sync: true
  github:
    repoEtag: W/"be3eedb723a43773497726fc0cc2343830320695d2b2faf27d61271f21dc3d31"
    releasesEtag: W/"f19d1cc185df2b7024928ac63e9fe3e8c5f8c2e5a3735ca48ad56ff1c434d14d"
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
