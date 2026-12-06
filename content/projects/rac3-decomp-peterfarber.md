---
name: rac3-decomp
slug: rac3-decomp-peterfarber
summary: 'Decompilation project for Ratchet & Clank: Up Your Arsenal'
categories:
  - preservation
  - development
tags:
  - auto-discovered
  - fork
features: []
authors: []
license: GPL-3.0
homepage: 'https://openrac.dev/'
source:
  provider: github
  repository: PeterFarber/rac3-decomp
  repositoryId: '1466947643'
repository:
  archived: false
  defaultBranch: master
  stars: 0
  forks: 0
  lastCommit: '2026-11-22T03:48:22Z'
latestRelease:
  tag: null
  name: null
  publishedAt: null
  url: null
activity:
  lastSynchronized: '2026-12-06T17:12:08.879Z'
automation:
  sync: true
  github:
    repoEtag: W/"ba22a5caa5e43c175c0cd757588dc5917405c78b789d869c06141c04b47f6ecb"
    releasesEtag: '"548ac861e4454c520c78e0315ff7e351d3ba8fc8a54ec78fe8e392daec219aac"'
discovery:
  method: 'incremental:"PlayStation 2" in:name,description,readme'
  confidence: 100
  evidence:
    - README explicitly mentions PlayStation 2
    - README contains PS2 development/toolchain evidence
    - GitHub fork of another repository
    - 'fork lineage traces to indexed PS2 project: OpenRAC/rac3-decomp'
  maturity: active-unreleased
verified: false
featured: false
hidden: false
relationships:
  forkOf: OpenRAC/rac3-decomp
  source: OpenRAC/rac3-decomp
---
Automatically discovered by PS2SP. Relevance evidence is recorded in frontmatter; human curation can expand this entry without disabling automated repository metadata synchronization.
