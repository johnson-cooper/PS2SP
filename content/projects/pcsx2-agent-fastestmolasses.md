---
name: pcsx2-agent
slug: pcsx2-agent-fastestmolasses
summary: PCSX2 - The Playstation 2 Emulator for Decomp/Recomp Agents
categories:
  - emulators
tags:
  - auto-discovered
  - fork
features: []
authors: []
license: GPL-3.0
homepage: 'https://pcsx2.net'
source:
  provider: github
  repository: FastestMolasses/pcsx2-agent
  repositoryId: '1484920911'
repository:
  archived: false
  defaultBranch: agent-debug
  stars: 0
  forks: 0
  lastCommit: '2026-12-06T16:05:55Z'
latestRelease:
  tag: null
  name: null
  publishedAt: null
  url: null
activity:
  lastSynchronized: '2026-12-21T02:06:23.111Z'
automation:
  sync: true
  github:
    repoEtag: W/"2d96648c0cc288ad9d9e227d80f3e98337e6536931f37d4c652b57969887ee94"
    releasesEtag: '"610d18d16b9721dad775f1f227ed9173b79140a5fe0dc778751f4a93d048aaed"'
discovery:
  method: 'incremental:"PlayStation 2" in:name,description,readme'
  confidence: 100
  evidence:
    - repository description explicitly identifies PS2
    - README explicitly mentions PlayStation 2
    - GitHub fork of another repository
    - 'fork lineage traces to indexed PS2 project: PCSX2/pcsx2'
  maturity: active-unreleased
verified: false
featured: false
hidden: false
relationships:
  forkOf: PCSX2/pcsx2
  source: PCSX2/pcsx2
---
Automatically discovered by PS2SP. Relevance evidence is recorded in frontmatter; human curation can expand this entry without disabling automated repository metadata synchronization.
