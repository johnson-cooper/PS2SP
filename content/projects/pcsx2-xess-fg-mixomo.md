---
name: pcsx2-XeSS-FG
slug: pcsx2-xess-fg-mixomo
summary: >-
  PCSX2 is a free and open-source PlayStation 2 emulator. This fork (branch
  fg-exp) adds frame generation with Intel Xe Frame Generation (Xe-FG), fed with
  motion vectors rebuilt from the GS draws. (Windows Only)
categories:
  - emulators
tags:
  - auto-discovered
  - fork
features: []
authors: []
license: GPL-3.0
homepage: null
source:
  provider: github
  repository: Mixomo/pcsx2-XeSS-FG
  repositoryId: '1471946190'
repository:
  archived: false
  defaultBranch: fg-exp
  stars: 1
  forks: 0
  lastCommit: '2026-12-13T16:18:55Z'
latestRelease:
  tag: 0.0.1
  name: PCSX2 Xe-FG 0.0.1
  publishedAt: '2026-12-01T16:15:23Z'
  url: 'https://github.com/Mixomo/pcsx2-XeSS-FG/releases/tag/0.0.1'
activity:
  lastSynchronized: '2026-12-15T05:09:45.900Z'
automation:
  sync: true
  github:
    repoEtag: W/"f55344523b24ec7b62ec0381faaeaf79d300764031e1bc4442b52f865339e879"
    releasesEtag: W/"41e246f99f33c2ed4a339d8c66ac1d74d9bc9bc34a5894d6d319ad746e74b204"
discovery:
  method: 'incremental:"PlayStation 2" in:name,description,readme'
  confidence: 100
  evidence:
    - repository description explicitly identifies PS2
    - README explicitly mentions PlayStation 2
    - published GitHub release present
    - GitHub fork of another repository
    - 'fork lineage traces to indexed PS2 project: PCSX2/pcsx2'
  maturity: released-active
verified: false
featured: false
hidden: false
relationships:
  forkOf: PCSX2/pcsx2
  source: PCSX2/pcsx2
---
Automatically discovered by PS2SP. Relevance evidence is recorded in frontmatter; human curation can expand this entry without disabling automated repository metadata synchronization.
