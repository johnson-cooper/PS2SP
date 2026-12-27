---
name: Arara
slug: arara-uaibrain-lab
summary: >-
  One library, multiple systems: a controller-first gaming hub for Xbox Series
  X|S in Developer Mode. Switch (Eden/Jadyx), PS2 (XBSX2), Xbox 360 (Xenia
  Canary), God of War III (SpartanPort) and classic consoles from NES to
  PlayStation, Dreamcast, PSP, GameCube and Wii (libretro cores). 
categories:
  - emulators
  - libraries
  - development
tags:
  - fork
  - auto-discovered
features: []
authors: []
license: GPL-3.0
homepage: null
source:
  provider: github
  repository: uaibrain-lab/Arara
  repositoryId: '1467963952'
repository:
  archived: false
  defaultBranch: main
  stars: 0
  forks: 0
  lastCommit: '2026-12-27T16:33:51Z'
latestRelease:
  tag: v0.5.0.2
  name: Arara 0.5.0.2
  publishedAt: '2026-12-21T13:23:32Z'
  url: 'https://github.com/uaibrain-lab/Arara/releases/tag/v0.5.0.2'
activity:
  lastSynchronized: '2026-12-27T19:47:50.870Z'
automation:
  sync: true
  github:
    repoEtag: W/"c289b7338d607e168d3bd95c1231a4fdfcd470fb55a391621f140bc07a37242a"
    releasesEtag: W/"37f7b1aab5b080d0b55571a0b77200769a60503c2f0d5d7bdd1495330032c86f"
discovery:
  method: 'incremental:ps2 in:name,description'
  confidence: 95
  evidence:
    - repository description explicitly identifies PS2
    - README explicitly mentions PlayStation 2
    - published GitHub release present
    - GitHub fork of another repository
  maturity: released-active
verified: false
featured: false
hidden: false
relationships:
  forkOf: JulianDr14/jadyx
  source: eden-emulator/mirror
---
Automatically discovered by PS2SP. Relevance evidence is recorded in frontmatter; human curation can expand this entry without disabling automated repository metadata synchronization.
