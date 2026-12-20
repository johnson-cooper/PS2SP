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
  lastSynchronized: '2026-12-20T18:25:28.559Z'
automation:
  sync: true
  github:
    repoEtag: W/"59db799983e68f866d589ff2545e0e72c4cc4bdd5cd5022b4f16a47a974ad95f"
    releasesEtag: '"81bc552d35e8f865ab03d0057e7c3ae59b0ea0fd23faa14d021fb7af6e12b42b"'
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
