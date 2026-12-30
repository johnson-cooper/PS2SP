---
name: NJEMU
slug: njemu
summary: CPS1 CPS2 NEOGEO(CD)Emulators for PSP
categories:
  - utilities
tags:
  - auto-discovered
  - pending-promoted
  - active-unreleased
  - fork
features: []
authors: []
license: GPL-3.0
homepage: 'http://pan.baidu.com/s/1eQ9VQGM'
source:
  provider: github
  repository: fjtrujy/NJEMU
  repositoryId: '603458804'
  url: 'https://github.com/fjtrujy/NJEMU'
repository:
  archived: false
  defaultBranch: master
  stars: 20
  forks: 10
  lastCommit: '2026-12-30T03:30:38Z'
latestRelease:
  tag: v3.2.0
  name: NJEMU 3.2.0
  publishedAt: '2026-12-27T21:48:31Z'
  url: 'https://github.com/fjtrujy/NJEMU/releases/tag/v3.2.0'
activity:
  lastChecked: '2026-10-04T08:48:40.209Z'
  lastSynchronized: '2026-12-30T15:12:23.330Z'
automation:
  sync: true
  github:
    repoEtag: W/"c66db208400db887b1acdd768e305e536dea1d22b69b8323e84b36ba7e110d2a"
    releasesEtag: W/"65c96404306dc5a3ed7d263b026160b68b65ffa74fa1ec799b4e8c3ecf3411d5"
discovery:
  method: 'pending-promotion:incremental:ps2sdk in:name,description,readme'
  confidence: 75
  evidence:
    - README explicitly mentions PlayStation 2
    - README contains PS2 development/toolchain evidence
    - GitHub fork of another repository
  maturity: active-unreleased
verified: false
featured: false
hidden: false
relationships:
  forkOf: phoe-nix/NJEMU
  source: phoe-nix/NJEMU
---
Automatically promoted from PS2SP's discovery review queue because it met the public catalog threshold. This entry is not yet human-verified; upstream repository and release metadata will continue to synchronize automatically.
