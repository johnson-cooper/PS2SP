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
  lastSynchronized: '2026-12-30T06:27:18.899Z'
automation:
  sync: true
  github:
    repoEtag: W/"c0625264c004a608f6a56f7c9e3630c0f37197a75cba8eb383445996eb904cca"
    releasesEtag: '"13a2991fa86cbbcf56988d1fd7b701f8c3f2ad8fe87411e8480c92fac77a4bea"'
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
