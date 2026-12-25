---
name: libsmb2
slug: libsmb2-amosavian
summary: >-
  Userspace SMB2/SMB3 client library ported to PlayStation 2 for connecting to
  modern network shares in homebrew loaders.
categories:
  - libraries
  - networking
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
  repository: amosavian/libsmb2
  repositoryId: '867497474'
repository:
  archived: false
  defaultBranch: master
  stars: 2
  forks: 2
  lastCommit: '2025-12-24T05:36:36Z'
latestRelease:
  tag: null
  name: null
  publishedAt: null
  url: null
activity:
  lastSynchronized: '2026-12-25T03:08:10.255Z'
automation:
  sync: true
  github:
    repoEtag: W/"dd52250b7ca4914d20f531cfb487bd9d8994ae425bd10af2d6ca0943bb869d4d"
    releasesEtag: '"e7a3a7e6f135f69ee4dcc1e6ada34f1c8cd92cf9b3165d8c43f0028d900e19f2"'
discovery:
  method: 'fork-network:sahlberg/libsmb2'
  confidence: 95
  evidence:
    - README explicitly mentions PlayStation 2
    - README contains PS2 development/toolchain evidence
    - GitHub fork of another repository
    - 'fork lineage traces to indexed PS2 project: sahlberg/libsmb2'
  maturity: dormant-unreleased
verified: false
featured: false
relationships:
  forkOf: sahlberg/libsmb2
  source: sahlberg/libsmb2
---
Automatically discovered by PS2SP. Relevance evidence is recorded in frontmatter; human curation can expand this entry without disabling automated repository metadata synchronization.
