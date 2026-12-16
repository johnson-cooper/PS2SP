---
name: NetBSD-PS2
slug: netbsd-ps2-maekawa-mugi
summary: NetBSD for PlayStation2 without SIF BIOS (SBIOS)
categories:
  - utilities
tags:
  - fork
  - auto-discovered
features: []
authors: []
license: null
homepage: null
source:
  provider: github
  repository: maekawa-mugi/NetBSD-PS2
  repositoryId: '1421022487'
repository:
  archived: false
  defaultBranch: trunk
  stars: 2
  forks: 0
  lastCommit: '2026-11-24T04:45:10Z'
latestRelease:
  tag: null
  name: null
  publishedAt: null
  url: null
activity:
  lastSynchronized: '2026-12-16T12:26:03.029Z'
automation:
  sync: true
  github:
    repoEtag: W/"bd29f757932b25eb0f6742787157e456203dec47a3d6a177ce5698479f9e8043"
    releasesEtag: '"4cae17b0b589d18f9b290ac5d39d40523eec6cf2a6e85c21229bcfb6ae0984ff"'
discovery:
  method: 'incremental:ps2 in:name,description'
  confidence: 100
  evidence:
    - repository name explicitly identifies PS2
    - repository description explicitly identifies PS2
    - GitHub fork of another repository
  maturity: active-unreleased
verified: false
featured: false
hidden: false
relationships:
  forkOf: NetBSD/src
  source: NetBSD/src
---
Automatically discovered by PS2SP. Relevance evidence is recorded in frontmatter; human curation can expand this entry without disabling automated repository metadata synchronization.
