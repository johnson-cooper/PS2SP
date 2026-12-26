---
name: RomP
slug: romp-skiletro
summary: 'Natively run your RomM library games! On Windows, Linux, and macOS'
categories:
  - host-tools
tags:
  - auto-discovered
  - pending-promoted
  - released-active
  - fork
features: []
authors: []
license: GPL-3.0
homepage: 'https://rompemu.github.io'
source:
  provider: github
  repository: skiletro/RomP
  repositoryId: '1496721328'
repository:
  archived: false
  defaultBranch: main
  stars: 0
  forks: 0
  lastCommit: '2026-12-26T14:17:38Z'
latestRelease:
  tag: nightly
  name: Nightly
  publishedAt: '2026-12-26T14:17:38Z'
  url: 'https://github.com/skiletro/RomP/releases/tag/nightly'
activity:
  lastSynchronized: '2026-12-26T16:40:27.115Z'
automation:
  sync: true
discovery:
  method: 'incremental:"PlayStation 2" in:name,description,readme'
  confidence: 95
  evidence:
    - README explicitly mentions PlayStation 2
    - published GitHub release present
    - GitHub fork of another repository
    - 'fork lineage traces to indexed PS2 project: RompEmu/RomP'
  maturity: prerelease-only
verified: false
featured: false
hidden: false
relationships:
  forkOf: RompEmu/RomP
  source: RompEmu/RomP
---

Automatically discovered by PS2SP. Relevance evidence is recorded in frontmatter; human curation can expand this entry without disabling automated repository metadata synchronization.
