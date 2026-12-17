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
  stars: 0
  forks: 0
  lastCommit: '2026-12-16T21:45:17Z'
latestRelease:
  tag: latest
  name: Latest build
  publishedAt: '2026-12-16T21:45:18Z'
  url: 'https://github.com/erluza/MCPE-EV/releases/tag/latest'
activity:
  lastSynchronized: '2026-12-17T21:14:52.318Z'
automation:
  sync: true
  github:
    repoEtag: W/"d619a463392a62bd36d996a214a387c72f762450ebc449dd38459ba22c32d07b"
    releasesEtag: W/"44ebe5e4b7ef792431ba3a013dae98a919eabba3e4c455c2e87d9dd61817dd2b"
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
