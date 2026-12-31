---
name: skill-ps2-remote
slug: skill-ps2-remote
summary: >-
  Drive a PC's keyboard and mouse through an ESP8266 PS/2 emulator: layout-aware
  typing, guarded clicks, pixel-accurate pointer positioning from a picture of
  the screen. Includes the emulator's firmware and client.
categories:
  - emulators
tags:
  - auto-discovered
features: []
authors: []
license: GPL-3.0
homepage: null
source:
  provider: github
  repository: klubalo/skill-ps2-remote
  repositoryId: '1519891659'
repository:
  archived: false
  defaultBranch: main
  stars: 0
  forks: 0
  lastCommit: '2026-12-31T20:24:45Z'
latestRelease:
  tag: v2.3.6
  name: ps2-remote 2.3.6
  publishedAt: '2026-12-31T20:47:40Z'
  url: 'https://github.com/klubalo/skill-ps2-remote/releases/tag/v2.3.6'
activity:
  lastSynchronized: '2026-12-31T21:34:20.952Z'
automation:
  sync: true
discovery:
  method: 'incremental:ps2 in:name,description'
  confidence: 100
  evidence:
    - PS2-specific topic
    - repository name explicitly identifies PS2
    - published GitHub release present
    - release metadata identifies PS2
  maturity: released-active
verified: false
featured: false
hidden: false
---

Automatically discovered by PS2SP. Relevance evidence is recorded in frontmatter; human curation can expand this entry without disabling automated repository metadata synchronization.
