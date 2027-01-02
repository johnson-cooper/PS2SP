---
name: celosia
slug: celosia
summary: >-
  Shadow of the Colossus (PS2) native port for the R36S handheld (aarch64) —
  static recompilation, SDL2+KMSDRM+GLES. Contributions go to 'main'; 'r36s' is
  the port's working branch.
categories:
  - preservation
  - development
  - ports
tags:
  - auto-discovered
  - pending-promoted
  - active-unreleased
  - fork
features: []
authors: []
license: GPL-3.0
homepage: 'https://github.com/amarqs182/celosia/blob/main/docs/R36S_PORT.md'
source:
  provider: github
  repository: amarqs182/celosia
  repositoryId: '1451443527'
  url: 'https://github.com/amarqs182/celosia'
repository:
  archived: false
  defaultBranch: main
  stars: 1
  forks: 0
  lastCommit: '2026-11-27T17:21:23Z'
latestRelease:
  tag: null
  name: null
  publishedAt: null
  url: null
activity:
  lastChecked: '2026-11-10T01:45:54.437Z'
  lastSynchronized: '2027-01-02T13:48:35.694Z'
automation:
  sync: true
  github:
    repoEtag: W/"067ef8122bb29726526359c6fa21c6e909161e33be04babd5c656972ad83a192"
    releasesEtag: '"11f6646d41ad1103ec0d94b477079a6c6aa0deff1de01e0af863c5dc4c60ab41"'
discovery:
  method: 'pending-promotion:incremental:ps2 in:name,description'
  confidence: 80
  evidence:
    - PS2-specific topic
    - repository description explicitly identifies PS2
    - GitHub fork of another repository
  maturity: active-unreleased
verified: false
featured: false
hidden: false
relationships:
  forkOf: HenryKun55/celosia
  source: HenryKun55/celosia
---
Automatically promoted from PS2SP's discovery review queue because it met the public catalog threshold. This entry is not yet human-verified; upstream repository and release metadata will continue to synchronize automatically.
