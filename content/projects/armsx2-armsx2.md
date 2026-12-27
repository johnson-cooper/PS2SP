---
name: ARMSX2
slug: armsx2-armsx2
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
  repository: ARMSX2/ARMSX2
  repositoryId: '1036246172'
repository:
  archived: false
  defaultBranch: master
  stars: 2953
  forks: 334
  lastCommit: '2026-12-27T05:39:08Z'
latestRelease:
  tag: '3.1'
  name: 'ARMSX2 3.1 '
  publishedAt: '2026-12-27T05:39:09Z'
  url: 'https://github.com/ARMSX2/ARMSX2/releases/tag/3.1'
activity:
  lastSynchronized: '2026-12-27T19:47:52.269Z'
automation:
  sync: true
  github:
    repoEtag: W/"9c3ab95a44bf80fccd4a3122641e08d5a0ad43f85f7eba9a698fc7626dc96302"
    releasesEtag: W/"035aa48938684b6e6bd18b2af875d793641756a842969a77e9155794b220360a"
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
