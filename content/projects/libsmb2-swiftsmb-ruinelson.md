---
name: libsmb2-SwiftSMB
slug: libsmb2-swiftsmb-ruinelson
summary: SMB2/3 userspace client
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
  repository: RuiNelson/libsmb2-SwiftSMB
  repositoryId: '1464257288'
repository:
  archived: false
  defaultBranch: master
  stars: 0
  forks: 0
  lastCommit: '2026-11-19T16:13:16Z'
latestRelease:
  tag: null
  name: null
  publishedAt: null
  url: null
activity:
  lastSynchronized: '2026-12-18T06:37:20.958Z'
automation:
  sync: true
  github:
    repoEtag: W/"2df3f6923faa64260380784f8650432676e4cfe5cbdb9e8942276ac837d58167"
    releasesEtag: '"2aa3ec0829a76e4e99cd470e72ef0fa4902b0d432d112fff9c857316639ed6e7"'
discovery:
  method: 'incremental:ps2sdk in:name,description,readme'
  confidence: 100
  evidence:
    - README explicitly mentions PlayStation 2
    - README contains PS2 development/toolchain evidence
    - GitHub fork of another repository
    - 'fork lineage traces to indexed PS2 project: sahlberg/libsmb2'
  maturity: active-unreleased
verified: false
featured: false
hidden: false
relationships:
  forkOf: sahlberg/libsmb2
  source: sahlberg/libsmb2
---
Automatically discovered by PS2SP. Relevance evidence is recorded in frontmatter; human curation can expand this entry without disabling automated repository metadata synchronization.
