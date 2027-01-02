---
name: esgc_ps2_hostfs_db
slug: esgc-ps2-hostfs-db-unstablezero
summary: A database of custom HostFS patches for PlayStation 2 games.
categories:
  - networking
  - preservation
tags:
  - auto-discovered
  - pending-promoted
  - active-unreleased
  - fork
features: []
authors: []
license: null
homepage: null
source:
  provider: github
  repository: UnstableZero/esgc_ps2_hostfs_db
  repositoryId: '1422586670'
repository:
  archived: false
  defaultBranch: main
  stars: 0
  forks: 0
  lastCommit: '2026-12-27T06:57:18Z'
latestRelease:
  tag: null
  name: null
  publishedAt: null
  url: null
activity:
  lastSynchronized: '2027-01-02T06:15:47.441Z'
automation:
  sync: true
  github:
    repoEtag: W/"c3da7874a2a17d538477b8775b5b86fb33ab0bbd147bff53c86411a3f4f0c02f"
    releasesEtag: '"071b843fc3367ac45ea1cf13fe1b2a7955a5d9754d3e2d1ba99c4ca91bbcc549"'
discovery:
  method: 'incremental:ps2 in:name,description'
  confidence: 100
  evidence:
    - repository name explicitly identifies PS2
    - repository description explicitly identifies PS2
    - GitHub fork of another repository
    - >-
      fork lineage traces to indexed PS2 project:
      SlyCooperReloadCoded/esgc_ps2_hostfs_db
  maturity: active-unreleased
verified: false
featured: false
hidden: false
relationships:
  forkOf: SlyCooperReloadCoded/esgc_ps2_hostfs_db
  source: SlyCooperReloadCoded/esgc_ps2_hostfs_db
---
Automatically discovered by PS2SP. Relevance evidence is recorded in frontmatter; human curation can expand this entry without disabling automated repository metadata synchronization.
