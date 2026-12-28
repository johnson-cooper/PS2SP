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
  lastSynchronized: '2026-12-28T06:33:40.930Z'
automation:
  sync: true
  github:
    repoEtag: W/"91bece6a99af9ae3a5478ed940f30b120c1acb92dd7e4435b2801cc39ed2ff12"
    releasesEtag: '"65c1b4f620f38d91cea34f17d0aaf058a18b95cd6ca88fd4674127d5f8c92b06"'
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
