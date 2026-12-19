---
name: OpenEmu-ARM
slug: openemu-arm-jwilcoxson
summary: >-
  Unofficial Apple silicon fork of OpenEmu: arm64-only, one core per system,
  with PlayStation 2, Wii and PSP
categories:
  - utilities
tags:
  - fork
  - auto-discovered
features: []
authors: []
license: null
homepage: 'https://openemu.org'
source:
  provider: github
  repository: jwilcoxson/OpenEmu-ARM
  repositoryId: '1502679785'
repository:
  archived: false
  defaultBranch: main
  stars: 0
  forks: 0
  lastCommit: '2026-12-19T00:47:06Z'
latestRelease:
  tag: v20261218.0.1
  name: OpenEmu ARM 20261218.0.1 (beta)
  publishedAt: '2026-12-18T23:53:14Z'
  url: 'https://github.com/jwilcoxson/OpenEmu-ARM/releases/tag/v20261218.0.1'
activity:
  lastSynchronized: '2026-12-19T02:41:09.559Z'
automation:
  sync: true
discovery:
  method: 'incremental:"PlayStation 2" in:name,description,readme'
  confidence: 95
  evidence:
    - repository description explicitly identifies PS2
    - README explicitly mentions PlayStation 2
    - published GitHub release present
    - GitHub fork of another repository
  maturity: prerelease-only
verified: false
featured: false
hidden: false
relationships:
  forkOf: OpenEmu/OpenEmu
  source: OpenEmu/OpenEmu
---

Automatically discovered by PS2SP. Relevance evidence is recorded in frontmatter; human curation can expand this entry without disabling automated repository metadata synchronization.
