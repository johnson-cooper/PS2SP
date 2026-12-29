---
name: ARMSX2
slug: armsx2-lim2222
summary: ARMSX2 - The Playstation 2 Emulator for ARM64 Platforms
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
  repository: lim2222/ARMSX2_taiko
  repositoryId: '1420344860'
repository:
  archived: false
  defaultBranch: master
  stars: 0
  forks: 0
  lastCommit: '2026-12-02T10:19:56Z'
latestRelease:
  tag: TaikoV1.1
  name: ARMSX2_3.0.Taiko1.1
  publishedAt: '2026-12-02T10:19:56Z'
  url: 'https://github.com/lim2222/ARMSX2_taiko/releases/tag/TaikoV1.1'
activity:
  lastSynchronized: '2026-12-29T23:39:04.215Z'
automation:
  sync: true
  github:
    repoEtag: W/"701a9cf76823991c88dc757843fae130b5052c63a27873a790c378bb20276811"
    releasesEtag: W/"6746eefe7c1aed28b7a3c5b7972d246d14cefa93370084a4829285a589df7064"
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
  forkOf: ARMSX2/ARMSX2
  source: PCSX2/pcsx2
---
Automatically discovered by PS2SP. Relevance evidence is recorded in frontmatter; human curation can expand this entry without disabling automated repository metadata synchronization.
