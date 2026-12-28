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
  lastCommit: '2026-12-27T07:31:16Z'
latestRelease:
  tag: null
  name: null
  publishedAt: null
  url: null
activity:
  lastSynchronized: '2026-12-28T06:34:13.229Z'
automation:
  sync: true
  github:
    repoEtag: W/"4ec04609a5a3af50a73f6d8fb30216af6d7de8ac6f4a458aaaa2c0a3ae51d51f"
    releasesEtag: '"65c1b4f620f38d91cea34f17d0aaf058a18b95cd6ca88fd4674127d5f8c92b06"'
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
