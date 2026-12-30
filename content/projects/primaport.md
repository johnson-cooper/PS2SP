---
name: PrimaPort
slug: primaport
summary: A simple Project Diva (PSP) port to PS2 and Wii
categories:
  - ports
tags:
  - auto-discovered
features: []
authors: []
license: GPL-3.0
homepage: null
source:
  provider: github
  repository: kanade333/PrimaPort
  repositoryId: '1511698454'
repository:
  archived: false
  defaultBranch: main
  stars: 7
  forks: 0
  lastCommit: '2026-12-30T15:38:56Z'
latestRelease:
  tag: v3.0
  name: PrimaPort 3.0
  publishedAt: '2026-12-30T15:39:26Z'
  url: 'https://github.com/kanade333/PrimaPort/releases/tag/v3.0'
activity:
  lastSynchronized: '2026-12-30T18:04:17.464Z'
automation:
  sync: true
discovery:
  method: 'incremental:"ps2 port" in:name,description,readme'
  confidence: 100
  evidence:
    - repository description explicitly identifies PS2
    - README explicitly mentions PlayStation 2
    - README contains PS2 development/toolchain evidence
    - published GitHub release present
  maturity: released-active
verified: false
featured: false
hidden: false
---

Automatically discovered by PS2SP. Relevance evidence is recorded in frontmatter; human curation can expand this entry without disabling automated repository metadata synchronization.
