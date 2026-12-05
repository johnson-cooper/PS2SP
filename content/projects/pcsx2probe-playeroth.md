---
name: pcsx2probe
slug: pcsx2probe-playeroth
summary: >-
  PCSX2 probe for tools/scripts/debuggers/agents to identify behavioral
  elements: what executes, when and how it runs, and its post-processing. 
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
  repository: Playeroth/pcsx2probe
  repositoryId: '1483807825'
repository:
  archived: false
  defaultBranch: probe-ipc
  stars: 0
  forks: 0
  lastCommit: '2026-12-05T00:27:04Z'
latestRelease:
  tag: null
  name: null
  publishedAt: null
  url: null
activity:
  lastSynchronized: '2026-12-05T02:40:27.130Z'
automation:
  sync: true
discovery:
  method: 'incremental:"PlayStation 2" in:name,description,readme'
  confidence: 95
  evidence:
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
