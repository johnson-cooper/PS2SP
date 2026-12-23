---
name: MCPE-EV
slug: mcpe-ev
summary: Minecraft Pocket Edition - PS2 port (MCPE-EV)
categories:
  - games
  - ports
tags:
  - auto-discovered
features: []
authors: []
license: null
homepage: null
source:
  provider: github
  repository: erluza/MCPE-EV
  repositoryId: '1499613836'
repository:
  archived: false
  defaultBranch: main
  stars: 2
  forks: 0
  lastCommit: '2026-12-18T22:46:44Z'
latestRelease:
  tag: latest
  name: Latest build
  publishedAt: '2026-12-16T21:45:18Z'
  url: 'https://github.com/erluza/MCPE-EV/releases/tag/latest'
activity:
  lastSynchronized: '2026-12-23T22:00:56.076Z'
automation:
  sync: true
  github:
    repoEtag: W/"aeefacd62d3d6abf5a748512ec3a620d5ee2f384548d096d2439669342ab0a0d"
    releasesEtag: W/"b680627ee9f85548d6cc05849ba69e00e9dd83b7c4a2d591636497d2633b555a"
discovery:
  method: 'incremental:"ps2 port" in:name,description,readme'
  confidence: 100
  evidence:
    - repository description explicitly identifies PS2
    - README explicitly mentions PlayStation 2
    - README contains PS2 development/toolchain evidence
    - published GitHub release present
    - release metadata identifies PS2
  maturity: prerelease-only
verified: false
featured: false
hidden: false
---
Automatically discovered by PS2SP. Relevance evidence is recorded in frontmatter; human curation can expand this entry without disabling automated repository metadata synchronization.
