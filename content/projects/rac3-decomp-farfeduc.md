---
name: rac3-decomp
slug: rac3-decomp-farfeduc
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
  repository: farfeduc/rac3-decomp
  repositoryId: '1456250506'
repository:
  archived: false
  defaultBranch: master
  stars: 0
  forks: 0
  lastCommit: '2026-11-16T20:47:21Z'
latestRelease:
  tag: null
  name: null
  publishedAt: null
  url: null
activity:
  lastSynchronized: '2026-12-08T07:45:27.214Z'
automation:
  sync: true
  github:
    repoEtag: W/"b184a3bc47ca54b740bbe73a21e94d882f3d82efc9b676cb57f3009f954154eb"
    releasesEtag: '"a0895e24374707945399a3ddecec7229bf6c77b1cdfc12699c2a108d7e21d2a3"'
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
