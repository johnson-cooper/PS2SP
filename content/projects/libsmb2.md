---
name: libsmb2
slug: libsmb2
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
features: []
authors: []
license: null
homepage: null
source:
  provider: github
  repository: sahlberg/libsmb2
  repositoryId: '78067447'
  url: 'https://github.com/sahlberg/libsmb2'
repository:
  archived: false
  defaultBranch: master
  stars: 439
  forks: 227
  lastCommit: '2026-12-26T20:31:06Z'
latestRelease:
  tag: libsmb2-7.0.0
  name: libsmb2-7.0.0
  publishedAt: '2026-11-19T05:26:44Z'
  url: 'https://github.com/sahlberg/libsmb2/releases/tag/libsmb2-7.0.0'
activity:
  lastChecked: '2026-09-29T00:27:41.566Z'
  lastSynchronized: '2026-12-27T14:39:17.503Z'
automation:
  sync: true
  github:
    repoEtag: W/"af69fcd5dfc7854100b8b316993952755933a57be267c6c2fdd5f269c43b8c74"
    releasesEtag: W/"1229ab7cdb712bafc1ce987cbce3271d98b67cf5e18d10c671ff068882844a9e"
discovery:
  method: 'pending-promotion:github-search'
  confidence: 100
  evidence:
    - README explicitly mentions PlayStation 2
    - README contains PS2 development/toolchain evidence
    - native build files present
    - repository has a PS2-specific branch
    - repository pushed within the last 180 days
  maturity: active-unreleased
verified: false
featured: false
hidden: false
---
Automatically promoted from PS2SP's discovery review queue because it met the public catalog threshold. This entry is not yet human-verified; upstream repository and release metadata will continue to synchronize automatically.
