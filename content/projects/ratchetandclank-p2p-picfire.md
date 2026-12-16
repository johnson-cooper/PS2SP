---
name: RatchetAndClank-P2P
slug: ratchetandclank-p2p-picfire
summary: Preserving Ratchet & Clank (2002) through decompilation
categories:
  - preservation
  - development
tags:
  - auto-discovered
  - fork
features: []
authors: []
license: GPL-3.0
homepage: 'https://lombyte-project.github.io'
source:
  provider: github
  repository: picfire/RatchetAndClank-P2P
  repositoryId: '1444845700'
repository:
  archived: false
  defaultBranch: main
  stars: 1
  forks: 0
  lastCommit: '2026-11-27T18:22:40Z'
latestRelease:
  tag: null
  name: null
  publishedAt: null
  url: null
activity:
  lastSynchronized: '2026-12-16T12:27:44.518Z'
automation:
  sync: true
  github:
    repoEtag: W/"16e06e7653f9bd74dc30c0b9b20cc0075c2c7a3348a97fc2f6720e86178ba15e"
    releasesEtag: '"4cae17b0b589d18f9b290ac5d39d40523eec6cf2a6e85c21229bcfb6ae0984ff"'
discovery:
  method: 'incremental:"PlayStation 2" in:name,description,readme'
  confidence: 100
  evidence:
    - README explicitly mentions PlayStation 2
    - README contains PS2 development/toolchain evidence
    - GitHub fork of another repository
    - 'fork lineage traces to indexed PS2 project: lombyte-project/Lombyte'
  maturity: active-unreleased
verified: false
featured: false
hidden: false
relationships:
  forkOf: lombyte-project/Lombyte
  source: lombyte-project/Lombyte
---
Automatically discovered by PS2SP. Relevance evidence is recorded in frontmatter; human curation can expand this entry without disabling automated repository metadata synchronization.
