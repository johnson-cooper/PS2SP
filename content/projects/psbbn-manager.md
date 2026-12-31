---
name: psbbn-manager
slug: psbbn-manager
summary: >-
  Install PS2 and PS1 games on the drive of a PS2 running PSBBN, over the
  network, without removing the drive. Windows, Linux and macOS. Alpha.
categories:
  - dashboards
  - installers
tags:
  - auto-discovered
features: []
authors: []
license: GPL-3.0
homepage: 'https://github.com/matpinsdorf/psbbn-manager/releases'
source:
  provider: github
  repository: matpinsdorf/psbbn-manager
  repositoryId: '1518726117'
repository:
  archived: false
  defaultBranch: main
  stars: 0
  forks: 0
  lastCommit: '2026-12-31T00:00:44Z'
latestRelease:
  tag: null
  name: null
  publishedAt: null
  url: null
activity:
  lastSynchronized: '2026-12-31T00:03:56.985Z'
automation:
  sync: true
discovery:
  method: 'incremental:ps2 in:name,description'
  confidence: 100
  evidence:
    - PS2-specific topic
    - repository description explicitly identifies PS2
  maturity: active-unreleased
verified: false
featured: false
hidden: false
---

Automatically discovered by PS2SP. Relevance evidence is recorded in frontmatter; human curation can expand this entry without disabling automated repository metadata synchronization.
