---
name: pcsx2-winusb
slug: pcsx2-winusb-chhaugen
summary: PCSX2 - The Playstation 2 Emulator with vibe-coded winusb support
categories:
  - emulators
tags:
  - auto-discovered
  - fork
features: []
authors: []
license: GPL-3.0
homepage: 'https://pcsx2.net'
source:
  provider: github
  repository: chhaugen/pcsx2-winusb
  repositoryId: '1511935612'
repository:
  archived: false
  defaultBranch: master
  stars: 0
  forks: 0
  lastCommit: '2026-12-26T02:00:32Z'
latestRelease:
  tag: v2.9.265
  name: PCSX2 WinUSB v2.9.265
  publishedAt: '2026-12-26T02:09:59Z'
  url: 'https://github.com/chhaugen/pcsx2-winusb/releases/tag/v2.9.265'
activity:
  lastSynchronized: '2026-12-29T01:56:21.405Z'
automation:
  sync: true
  github:
    repoEtag: W/"9cb9f992136de82324a6e9cf9cdc293771b4e8ef6cafa5eb886a2860a59da060"
    releasesEtag: W/"6a187f6fb800bd3f4aa5285df467259d1905bb8dd026d405f226877b1962535e"
discovery:
  method: 'incremental:"PlayStation 2" in:name,description,readme'
  confidence: 100
  evidence:
    - repository description explicitly identifies PS2
    - README explicitly mentions PlayStation 2
    - published GitHub release present
    - GitHub fork of another repository
    - 'fork lineage traces to indexed PS2 project: PCSX2/pcsx2'
  maturity: released-active
verified: false
featured: false
hidden: false
relationships:
  forkOf: PCSX2/pcsx2
  source: PCSX2/pcsx2
---
Automatically discovered by PS2SP. Relevance evidence is recorded in frontmatter; human curation can expand this entry without disabling automated repository metadata synchronization.
