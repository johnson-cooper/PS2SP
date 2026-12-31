---
name: ROM-Play
slug: rom-play-afsrq
summary: >-
  ROM Play: an emulator front end for Mac that plays your RomM library, from the
  Atari 2600 to the PS4. Based on RomP.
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
homepage: null
source:
  provider: github
  repository: afsrq/ROM-Play
  repositoryId: '1462441287'
repository:
  archived: false
  defaultBranch: main
  stars: 0
  forks: 0
  lastCommit: '2026-11-23T03:51:14Z'
latestRelease:
  tag: v0.30.0
  name: ROM Play 0.30.0
  publishedAt: '2026-11-23T03:35:01Z'
  url: 'https://github.com/afsrq/ROM-Play/releases/tag/v0.30.0'
activity:
  lastSynchronized: '2026-12-31T10:58:49.192Z'
automation:
  sync: true
  github:
    repoEtag: W/"ec0400c1598e5b2914cb10234830b392524d6ec922ff3c9e8d196c7eb6c773cb"
    releasesEtag: W/"222cf5a352d621ba853b40abedd117b68d37c92a96b2920f628b3f5d19b8c2e7"
discovery:
  method: 'incremental:"PlayStation 2" in:name,description,readme'
  confidence: 95
  evidence:
    - README explicitly mentions PlayStation 2
    - published GitHub release present
    - GitHub fork of another repository
    - 'fork lineage traces to indexed PS2 project: RompEmu/RomP'
  maturity: released-active
verified: false
featured: false
hidden: false
relationships:
  forkOf: RompEmu/RomP
  source: RompEmu/RomP
---
Automatically discovered by PS2SP. Relevance evidence is recorded in frontmatter; human curation can expand this entry without disabling automated repository metadata synchronization.
