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
  lastSynchronized: '2026-12-24T02:41:11.145Z'
automation:
  sync: true
  github:
    repoEtag: W/"330c97ed6c01ca7ebc6b50c73b41fadb47a5b681675a26f0c4388d6b45ef2241"
    releasesEtag: '"fc7a26adc9818d6dcd7e60fcc2f7aba4b8763ce6bd8870519e2fd2cd5deb3da8"'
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
