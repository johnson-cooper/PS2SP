---
name: lifeline
slug: lifeline-thjabba
summary: >-
  Talk freely to Rio: Lifeline (PS2, 2004) with a local LLM and modern speech
  recognition, in English and Italian. A mod of S95Sedan's native PC port.
categories:
  - ports
tags:
  - auto-discovered
  - fork
features: []
authors: []
license: null
homepage: null
source:
  provider: github
  repository: thjabba/lifeline
  repositoryId: '1519805181'
repository:
  archived: false
  defaultBranch: main
  stars: 0
  forks: 0
  lastCommit: '2026-12-31T18:58:58Z'
latestRelease:
  tag: v0.1.0
  name: v0.1.0 - Talk to Rio
  publishedAt: '2026-12-31T18:29:19Z'
  url: 'https://github.com/thjabba/lifeline/releases/tag/v0.1.0'
activity:
  lastSynchronized: '2026-12-31T21:34:20.952Z'
automation:
  sync: true
discovery:
  method: 'incremental:ps2 in:name,description'
  confidence: 100
  evidence:
    - PS2-specific topic
    - repository description explicitly identifies PS2
    - README explicitly mentions PlayStation 2
    - published GitHub release present
    - GitHub fork of another repository
    - 'fork lineage traces to indexed PS2 project: S95Sedan/lifeline'
  maturity: prerelease-only
verified: false
featured: false
hidden: false
relationships:
  forkOf: S95Sedan/lifeline
  source: S95Sedan/lifeline
---

Automatically discovered by PS2SP. Relevance evidence is recorded in frontmatter; human curation can expand this entry without disabling automated repository metadata synchronization.
