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
  lastCommit: '2026-12-29T11:19:01Z'
latestRelease:
  tag: v0.5.0
  name: v0.5.0
  publishedAt: '2026-12-28T10:22:28Z'
  url: 'https://github.com/duck503/nexus-sonda/releases/tag/v0.5.0'
activity:
  lastSynchronized: '2026-12-29T23:40:33.818Z'
automation:
  sync: true
  github:
    repoEtag: W/"9cdbbf11db61799172b86784e4c0fca66c1bfb8623739e4f07352f36d7035804"
    releasesEtag: W/"7e53fd55275a33319e74ddb90ed9f0b45ce290458789379f3a14197d10de4116"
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
