---
name: rac3-decomp
slug: rac3-decomp-asrielfbi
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
  repository: AsrielFBI/rac3-decomp
  repositoryId: '1480411259'
repository:
  archived: false
  defaultBranch: master
  stars: 0
  forks: 0
  lastCommit: '2026-12-04T09:22:09Z'
latestRelease:
  tag: null
  name: null
  publishedAt: null
  url: null
activity:
  lastSynchronized: '2026-12-21T19:00:48.775Z'
automation:
  sync: true
  github:
    repoEtag: W/"5e97ee71e924ae0c32205c6acc51aa044e3871fc5836fa2d3428544d53d6a2de"
    releasesEtag: '"f39a369b3b6108244acc3973d0d811eb8ca516dcc91545faf6480fb369eeb0c9"'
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
