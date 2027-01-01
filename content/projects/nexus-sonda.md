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
  stars: 1
  forks: 0
  lastCommit: '2026-12-30T22:06:01Z'
latestRelease:
  tag: v0.5.0
  name: v0.5.0
  publishedAt: '2026-12-28T10:22:28Z'
  url: 'https://github.com/duck503/nexus-sonda/releases/tag/v0.5.0'
activity:
  lastSynchronized: '2027-01-01T23:40:01.596Z'
automation:
  sync: true
  github:
    repoEtag: W/"5d1e521a2160baa02385aa961024f19d1150ee93841ff86acd90a58c9fcb7c7b"
    releasesEtag: W/"913908269b6b5f1be680ffdfd4a718b0a8587c80a05f0cc01dd91b5f361e11eb"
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
