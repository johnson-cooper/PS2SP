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
  lastCommit: '2026-12-09T18:25:43Z'
latestRelease:
  tag: null
  name: null
  publishedAt: null
  url: null
activity:
  lastSynchronized: '2026-12-20T06:20:23.476Z'
automation:
  sync: true
  github:
    repoEtag: W/"883232c441a586e310548baf82bcd1da29ed62d6e4bc2acb75391f67ef7bbdee"
    releasesEtag: '"d1737ce675f42d596cb888362d0f49a9b42472f6fc71b26e5eb0315de400cf0d"'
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
