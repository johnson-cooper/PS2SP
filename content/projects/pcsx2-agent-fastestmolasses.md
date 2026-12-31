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
  lastSynchronized: '2026-12-31T02:44:29.961Z'
automation:
  sync: true
  github:
    repoEtag: W/"97c2e4b6a5a701d23e22513952ac81f76f76ab4d37ef24c572375b15ad7515a5"
    releasesEtag: '"a7c3f78c4e102c743592e0344d4ce140eb9b587e79442f93a7ca7674a70a387a"'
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
