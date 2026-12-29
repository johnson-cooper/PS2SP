---
name: XBSX2-GameVault
slug: xbsx2-gamevault-skitzellez
summary: >-
  XBSX2 (PlayStation 2) built for Game Vault: plays from any USB drive and keeps
  saves on it. Xbox Dev Mode.
categories:
  - emulators
tags:
  - auto-discovered
  - fork
features: []
authors: []
license: GPL-3.0
homepage: 'https://wiki.sternserv.xyz/docs/emulation/xbsx2-guide'
source:
  provider: github
  repository: skitzellez/XBSX2-GameVault
  repositoryId: '1419907859'
repository:
  archived: false
  defaultBranch: gamevault
  stars: 2
  forks: 1
  lastCommit: '2026-12-26T05:43:45Z'
latestRelease:
  tag: gv-top-2.0.9.43
  name: XBSX2 for Game Vault 2.0.9.43 (self-update)
  publishedAt: '2026-12-24T14:47:48Z'
  url: 'https://github.com/skitzellez/XBSX2-GameVault/releases/tag/gv-top-2.0.9.43'
activity:
  lastSynchronized: '2026-12-29T18:04:32.788Z'
automation:
  sync: true
  github:
    repoEtag: W/"838db701e15ccac2ca898d30d8a12a9f799cfccf7f597e25faa8d33e6bd96697"
    releasesEtag: W/"571f75c0570ac3913586f1fb403c5a0157bfc390df4dd8d9fc13924a308aecde"
discovery:
  method: 'incremental:"PlayStation 2" in:name,description,readme'
  confidence: 100
  evidence:
    - repository description explicitly identifies PS2
    - README explicitly mentions PlayStation 2
    - published GitHub release present
    - GitHub fork of another repository
    - 'fork lineage traces to indexed PS2 project: PCSX2/pcsx2'
  maturity: prerelease-only
verified: false
featured: false
hidden: false
relationships:
  forkOf: XboxEmulationHub/XBSX2
  source: PCSX2/pcsx2
---
Automatically discovered by PS2SP. Relevance evidence is recorded in frontmatter; human curation can expand this entry without disabling automated repository metadata synchronization.
