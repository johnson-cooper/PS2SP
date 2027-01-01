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
  lastSynchronized: '2027-01-01T00:37:30.233Z'
automation:
  sync: true
  github:
    repoEtag: W/"31defc8ba88e6a8fafd65540ba9f373a9bdf32e695d10c0e7d8f056d99dfed89"
    releasesEtag: W/"15bc8ab153470526e8a627d159582e214de215dafa05826fcefbcb6d7604d4c8"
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
