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
  lastCommit: '2026-12-27T16:55:10Z'
latestRelease:
  tag: v0.5.0-rc3
  name: v0.5.0-rc3
  publishedAt: '2026-12-27T10:18:08Z'
  url: 'https://github.com/duck503/nexus-sonda/releases/tag/v0.5.0-rc3'
activity:
  lastSynchronized: '2026-12-27T23:55:09.511Z'
automation:
  sync: true
  github:
    repoEtag: W/"e51288b74b36588ef386343051fb47c66a00ef9018730a7551c0b229a68a582c"
    releasesEtag: W/"5b72b8fb00b36c56a12bddd2461862069918e8fb63e74b86bc8a886c1b213ff7"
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
