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
  stars: 332
  forks: 14
  lastCommit: '2026-12-14T22:53:54Z'
latestRelease:
  tag: v0.8
  name: OpenPS2BIOS 0.8
  publishedAt: '2026-12-14T22:53:54Z'
  url: 'https://github.com/TamaribaEmu/OpenPS2BIOS/releases/tag/v0.8'
activity:
  lastSynchronized: '2026-12-31T10:57:18.233Z'
automation:
  sync: true
  github:
    repoEtag: W/"36b9b18daf05c597172b8b3b23cea925fdbfcca7f76bc056640f4cfaadef81e2"
    releasesEtag: W/"f921523722cd2a24873f1506f710a5e94484c1637ec0cfb1d78f9be6318f00d3"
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
