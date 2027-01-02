---
name: OpenMiku
slug: openmiku-ecoaegis
summary: 'Play the PSP Project Diva Trilogy on...well...anything, really.'
categories:
  - ports
tags:
  - auto-discovered
  - fork
features: []
authors: []
license: GPL-3.0
homepage: null
source:
  provider: github
  repository: EcoAegis/OpenMiku
  repositoryId: '1521336548'
repository:
  archived: false
  defaultBranch: main
  stars: 0
  forks: 0
  lastCommit: '2027-01-02T04:15:38Z'
latestRelease:
  tag: null
  name: null
  publishedAt: null
  url: null
activity:
  lastSynchronized: '2027-01-02T07:10:26.756Z'
automation:
  sync: true
discovery:
  method: 'incremental:"ps2 port" in:name,description,readme'
  confidence: 100
  evidence:
    - README explicitly mentions PlayStation 2
    - README contains PS2 development/toolchain evidence
    - GitHub fork of another repository
    - 'fork lineage traces to indexed PS2 project: kanade333/PrimaPort'
  maturity: active-unreleased
verified: false
featured: false
hidden: false
relationships:
  forkOf: kanade333/PrimaPort
  source: kanade333/PrimaPort
---

Automatically discovered by PS2SP. Relevance evidence is recorded in frontmatter; human curation can expand this entry without disabling automated repository metadata synchronization.
