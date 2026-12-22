---
name: rac5-sm-decomp
slug: rac5-sm-decomp-linkinito
summary: >-
  Matching decompilation workspace for Ratchet & Clank: Size Matters (PS2, USA
  SCUS-97615)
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
  repository: Linkinito/rac5-sm-decomp
  repositoryId: '1455489016'
repository:
  archived: false
  defaultBranch: master
  stars: 0
  forks: 0
  lastCommit: '2026-12-13T22:45:03Z'
latestRelease:
  tag: null
  name: null
  publishedAt: null
  url: null
activity:
  lastSynchronized: '2026-12-22T08:57:25.063Z'
automation:
  sync: true
  github:
    repoEtag: W/"c2f5eb445c425601c5e613ff0d72598875d81b9f66cf3afd83b74ce517e30ccd"
    releasesEtag: '"826494ab4ce7809da7e361b99728a9f74ce2d259c1045d811a2ce72fe92b0795"'
discovery:
  method: 'incremental:ps2 in:name,description'
  confidence: 100
  evidence:
    - repository description explicitly identifies PS2
    - README explicitly mentions PlayStation 2
    - GitHub fork of another repository
    - 'fork lineage traces to indexed PS2 project: OpenRAC/rac5-sm-decomp'
  maturity: active-unreleased
verified: false
featured: false
hidden: false
relationships:
  forkOf: OpenRAC/rac5-sm-decomp
  source: OpenRAC/rac5-sm-decomp
---
Automatically discovered by PS2SP. Relevance evidence is recorded in frontmatter; human curation can expand this entry without disabling automated repository metadata synchronization.
