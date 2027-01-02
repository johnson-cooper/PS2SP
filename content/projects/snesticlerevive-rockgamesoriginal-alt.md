---
name: SNESticleRevive
slug: snesticlerevive-rockgamesoriginal-alt
summary: >-
  Homebrew Super Nintendo emulator for Playstation 2, originally based on the
  Acer Addis emulator.
categories:
  - emulators
tags:
  - snes
  - nes
  - emulator
  - ps2sdk
  - fork
  - auto-discovered
features:
  - usb
authors: []
license: GPL-3.0
homepage: null
source:
  provider: github
  repository: rockgamesoriginal-alt/SNESticleRevive
  repositoryId: '1521676525'
repository:
  archived: false
  defaultBranch: main
  stars: 0
  forks: 0
  lastCommit: '2027-01-02T13:03:19Z'
latestRelease:
  tag: Teste
  name: Teste
  publishedAt: '2027-01-02T12:19:10Z'
  url: 'https://github.com/rockgamesoriginal-alt/SNESticleRevive/releases/tag/Teste'
activity:
  lastSynchronized: '2027-01-02T14:49:10.224Z'
automation:
  sync: true
discovery:
  method: 'incremental:"ps2 port" in:name,description,readme'
  confidence: 100
  evidence:
    - repository description explicitly identifies PS2
    - README explicitly mentions PlayStation 2
    - README contains PS2 development/toolchain evidence
    - published GitHub release present
    - GitHub fork of another repository
    - 'fork lineage traces to indexed PS2 project: ReyFxck/SNESticleRevive'
  maturity: released-active
verified: false
featured: false
hidden: false
relationships:
  forkOf: ReyFxck/SNESticleRevive
  source: ReyFxck/SNESticleRevive
---

Automatically discovered by PS2SP. Relevance evidence is recorded in frontmatter; human curation can expand this entry without disabling automated repository metadata synchronization.
