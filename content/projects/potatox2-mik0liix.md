---
name: PotatoX2
slug: potatox2-mik0liix
summary: 'PlayStation 2 emulator for weak Android devices, built on ARMSX2 and PCSX2'
categories:
  - emulators
tags:
  - auto-discovered
  - fork
features: []
authors: []
license: GPL-3.0
homepage: 'https://armsx2.net/'
source:
  provider: github
  repository: mik0liix/PotatoX2
  repositoryId: '1513889610'
repository:
  archived: false
  defaultBranch: main
  stars: 0
  forks: 0
  lastCommit: '2026-12-27T18:40:52Z'
latestRelease:
  tag: test-1
  name: 'PotatoX2, first test version'
  publishedAt: '2026-12-27T15:11:24Z'
  url: 'https://github.com/mik0liix/PotatoX2/releases/tag/test-1'
activity:
  lastSynchronized: '2026-12-27T19:10:13.808Z'
automation:
  sync: true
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
  forkOf: ARMSX2/ARMSX2
  source: PCSX2/pcsx2
---

Automatically discovered by PS2SP. Relevance evidence is recorded in frontmatter; human curation can expand this entry without disabling automated repository metadata synchronization.
