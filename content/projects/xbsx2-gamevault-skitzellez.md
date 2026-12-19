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
  lastCommit: '2026-12-10T03:00:37Z'
latestRelease:
  tag: gv-top-2.0.9.41
  name: XBSX2 for Game Vault 2.0.9.41 (self-update)
  publishedAt: '2026-12-10T03:00:37Z'
  url: 'https://github.com/skitzellez/XBSX2-GameVault/releases/tag/gv-top-2.0.9.41'
activity:
  lastSynchronized: '2026-12-19T18:29:08.856Z'
automation:
  sync: true
  github:
    repoEtag: W/"9916b4ab110ebb10f8017577385f33d5b7f01e4c8738e9d31e00ae6d1089cccd"
    releasesEtag: W/"fa46d478009e52bab419c2dcf6633c6dbb301471659bfd742a0d0cb7d4d4c25d"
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
