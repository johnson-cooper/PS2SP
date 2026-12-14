---
name: mymc_web
slug: mymc-web-warksmith
summary: Web interface to manage PCSX2 .ps2 memory card images
categories:
  - save-tools
  - host-tools
tags:
  - auto-discovered
  - fork
features: []
authors: []
license: null
homepage: 'https://warksmith.github.io/mymc_web/'
source:
  provider: github
  repository: Warksmith/mymc_web
  repositoryId: '1447624235'
repository:
  archived: false
  defaultBranch: mcd-card-support
  stars: 0
  forks: 0
  lastCommit: '2026-11-06T05:14:41Z'
latestRelease:
  tag: null
  name: null
  publishedAt: null
  url: null
activity:
  lastSynchronized: '2026-12-14T07:55:04.031Z'
automation:
  sync: true
  github:
    repoEtag: W/"d14cc11d8a85ce5f60c43ce149d23757cbac3e25d03c606c86132051134b25e8"
    releasesEtag: '"41bf87cc99485743df2d945fea2e6ac8d188f7b8cf9111c59dc304f14e31f53e"'
discovery:
  method: 'incremental:ps2 in:name,description'
  confidence: 100
  evidence:
    - repository description explicitly identifies PS2
    - README explicitly mentions PlayStation 2
    - GitHub fork of another repository
    - 'fork lineage traces to indexed PS2 project: BAD-AL/mymc_web'
  maturity: active-unreleased
verified: false
featured: false
hidden: false
relationships:
  forkOf: BAD-AL/mymc_web
  source: BAD-AL/mymc_web
---
Automatically discovered by PS2SP. Relevance evidence is recorded in frontmatter; human curation can expand this entry without disabling automated repository metadata synchronization.
