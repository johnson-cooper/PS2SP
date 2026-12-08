---
name: ArnaSX2
slug: arnasx2-arna-tech20
summary: PCSX2 - The Playstation 2 Emulator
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
  repository: ARNA-Tech20/ArnaSX2
  repositoryId: '1478920052'
repository:
  archived: false
  defaultBranch: master
  stars: 0
  forks: 0
  lastCommit: '2026-12-07T04:08:37Z'
latestRelease:
  tag: v1.0.46
  name: ArnaSX v1.0.46
  publishedAt: '2026-12-07T04:08:23Z'
  url: 'https://github.com/ARNA-Tech20/ArnaSX2/releases/tag/v1.0.46'
activity:
  lastSynchronized: '2026-12-08T07:43:07.068Z'
automation:
  sync: true
  github:
    repoEtag: W/"3774a771d804e6ec169b340315d76db001a4815022ede09cc6cac3bbee5d50a6"
    releasesEtag: W/"a8f9ac2cd93494b7363ce653eedb726a38722f3cea34608b72514bf40c512b05"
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
