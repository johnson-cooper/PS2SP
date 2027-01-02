---
name: padtest-plus
slug: padtest-plus
summary: Controller tester for the PlayStation 2
categories:
  - utilities
tags:
  - auto-discovered
features: []
authors: []
license: MIT
homepage: 'https://gusse.in/ps2-apps/padtest-plus/'
source:
  provider: github
  repository: GusseDev/padtest-plus
  repositoryId: '1521841022'
repository:
  archived: false
  defaultBranch: main
  stars: 0
  forks: 0
  lastCommit: '2027-01-02T14:43:32Z'
latestRelease:
  tag: v1.0.0
  name: Pad test plus 1.0.0
  publishedAt: '2027-01-02T14:43:32Z'
  url: 'https://github.com/GusseDev/padtest-plus/releases/tag/v1.0.0'
activity:
  lastSynchronized: '2027-01-02T14:49:10.224Z'
automation:
  sync: true
discovery:
  method: 'incremental:ps2sdk in:name,description,readme'
  confidence: 100
  evidence:
    - repository description explicitly identifies PS2
    - README explicitly mentions PlayStation 2
    - README contains PS2 development/toolchain evidence
    - published GitHub release present
    - release contains a PS2-style ELF asset
  maturity: released-active
verified: false
featured: false
hidden: false
---

Automatically discovered by PS2SP. Relevance evidence is recorded in frontmatter; human curation can expand this entry without disabling automated repository metadata synchronization.
