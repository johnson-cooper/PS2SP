---
name: nexus-sonda
slug: nexus-sonda
summary: >-
  Nexus Sonda: All-in-one Linux utility (GUI + CLI) to download, verify, flash,
  non-destructively update, and maintain PlayStation 2 PSBBN drives.
categories:
  - dashboards
tags:
  - auto-discovered
features: []
authors: []
license: null
homepage: null
source:
  provider: github
  repository: duck503/nexus-sonda
  repositoryId: '1488299449'
repository:
  archived: false
  defaultBranch: main
  stars: 0
  forks: 0
  lastCommit: '2026-12-12T10:43:53Z'
latestRelease:
  tag: V0.4.0-Beta1
  name: Nexus Sonda v0.4.0-beta1
  publishedAt: '2026-12-12T08:14:51Z'
  url: 'https://github.com/duck503/nexus-sonda/releases/tag/V0.4.0-Beta1'
activity:
  lastSynchronized: '2026-12-12T11:30:39.274Z'
automation:
  sync: true
discovery:
  method: 'incremental:"PS2 homebrew" in:name,description,readme'
  confidence: 100
  evidence:
    - repository description explicitly identifies PS2
    - README explicitly mentions PlayStation 2
    - README identifies PS2 homebrew
    - published GitHub release present
  maturity: prerelease-only
verified: false
featured: false
hidden: false
---

Automatically discovered by PS2SP. Relevance evidence is recorded in frontmatter; human curation can expand this entry without disabling automated repository metadata synchronization.
