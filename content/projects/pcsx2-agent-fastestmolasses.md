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
  lastSynchronized: '2026-12-23T02:22:34.573Z'
automation:
  sync: true
  github:
    repoEtag: W/"60f4fd271b9e64d87a8fb3987f1d8e1d983ce3dfec8e1953d8e2b3394b36d6f1"
    releasesEtag: '"02e2f90d2025cd38e560c4b3c87bf456bd22af3827aa67d98f3068a0cef34eac"'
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
