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
  stars: 20
  forks: 2
  lastCommit: '2027-01-02T04:15:38Z'
latestRelease:
  tag: v3.0.1-beta8
  name: PrimaPort 3.0.1 beta 8
  publishedAt: '2027-01-02T04:16:04Z'
  url: 'https://github.com/kanade333/PrimaPort/releases/tag/v3.0.1-beta8'
activity:
  lastSynchronized: '2027-01-02T13:50:33.196Z'
automation:
  sync: true
  github:
    repoEtag: W/"908b89821895c64d27d8b370ffb1599d3ae06e15e31d010c6b31b1a7787cbca2"
    releasesEtag: W/"ceb56aaa83b8afb25605501244dc2c5522dcfb8d843926df4f6009ee66350c25"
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
