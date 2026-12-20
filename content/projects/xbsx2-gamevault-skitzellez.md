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
  lastSynchronized: '2026-12-20T18:25:44.037Z'
automation:
  sync: true
  github:
    repoEtag: W/"a4c89f98c86830d29b3cc48b1a42b5c27266016a8bdeadae29cdf29dd44b453d"
    releasesEtag: W/"32242afb6389594e183625e9348293ebb07c0d56c535c2d4f2ae2977c5481aa8"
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
