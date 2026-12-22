---
name: ARMSX2
slug: armsx2-kryswade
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
  repository: kryswade/ARMSX2
  repositoryId: '1493874577'
repository:
  archived: false
  defaultBranch: ios16-trollstore
  stars: 1
  forks: 0
  lastCommit: '2026-12-21T23:15:12Z'
latestRelease:
  tag: v2.6.1-ios16-fix
  name: ARMSX2 for iOS 16 (v2.6.1-ios16-fix)
  publishedAt: '2026-12-13T21:32:19Z'
  url: 'https://github.com/kryswade/ARMSX2/releases/tag/v2.6.1-ios16-fix'
activity:
  lastSynchronized: '2026-12-22T08:54:27.950Z'
automation:
  sync: true
  github:
    repoEtag: W/"756d221563e076c9d8d4ecbf7abc03944a7755c9739f8f4d00a4e02cc66a45f1"
    releasesEtag: W/"cd9a976014cc56f7ef6f46619529413684be84ee31d1a1406e7ac9c381b79ce6"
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
