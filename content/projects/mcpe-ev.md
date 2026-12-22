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
  stars: 1
  forks: 0
  lastCommit: '2026-12-18T22:46:44Z'
latestRelease:
  tag: latest
  name: Latest build
  publishedAt: '2026-12-16T21:45:18Z'
  url: 'https://github.com/erluza/MCPE-EV/releases/tag/latest'
activity:
  lastSynchronized: '2026-12-22T21:59:26.129Z'
automation:
  sync: true
  github:
    repoEtag: W/"b0dec68ef7da6fb494c4c812f3e5147b13ab4241e9a64c6aba47d8a875544c11"
    releasesEtag: W/"64ec6c01d4182a143bfea8b80990a59fdbf31cafea34676929822f12d2a0d214"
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
