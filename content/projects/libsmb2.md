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
  stars: 440
  forks: 222
  lastCommit: '2026-12-17T22:31:18Z'
latestRelease:
  tag: libsmb2-7.0.0
  name: libsmb2-7.0.0
  publishedAt: '2026-11-19T05:26:44Z'
  url: 'https://github.com/sahlberg/libsmb2/releases/tag/libsmb2-7.0.0'
activity:
  lastChecked: '2026-09-29T00:27:41.566Z'
  lastSynchronized: '2026-12-19T14:11:53.937Z'
automation:
  sync: true
  github:
    repoEtag: W/"d228ba03093dcba52d454fe5f0f63ddec1b52123fc6cb2926572ff3d1201bda8"
    releasesEtag: W/"c155f47f45243100f70f38feeb9e49c8396fdf08abde2bc975c61ef2cee6b854"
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
