---
name: PS2Recomp
slug: ps2recomp-sloppywyn
summary: >-
  PS2Recomp fork used by SRWZ-native: save states (snapshots), deterministic
  runs, optional PCSX2 microVU for VU1, many runtime fixes
categories:
  - preservation
  - development
tags:
  - auto-discovered
  - pending-promoted
  - prerelease-only
  - fork
features: []
authors: []
license: GPL-3.0
homepage: null
source:
  provider: github
  repository: SloppyWyn/PS2Recomp
  repositoryId: '1414283568'
repository:
  archived: false
  defaultBranch: srwz
  stars: 1
  forks: 1
  lastCommit: '2026-10-11T11:52:11Z'
latestRelease:
  tag: null
  name: null
  publishedAt: null
  url: null
activity:
  lastSynchronized: '2026-12-22T22:00:47.743Z'
automation:
  sync: true
  github:
    repoEtag: W/"a2649f42cb6ff3e8a4ac35d5836b0a821f72e383df14c5a1ad5726bbb77c0483"
    releasesEtag: '"c584cde81704c05a7cdc174af31ce857ad5534f91baee0f5ad4ee0fa43a9bd95"'
discovery:
  method: 'incremental:ps2 in:name,description'
  confidence: 95
  evidence:
    - README explicitly mentions PlayStation 2
    - GitHub fork of another repository
    - 'fork lineage traces to indexed PS2 project: ran-j/PS2Recomp'
  maturity: active-wip
verified: false
featured: false
hidden: false
relationships:
  forkOf: ran-j/PS2Recomp
  source: ran-j/PS2Recomp
---
Automatically discovered by PS2SP. Relevance evidence is recorded in frontmatter; human curation can expand this entry without disabling automated repository metadata synchronization.
