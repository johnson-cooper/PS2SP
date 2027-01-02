---
name: PSXDevLink
slug: psxdevlink
summary: 'DevLink: USB development link for PS1/PS2 over sd2psXtd memory cards'
categories:
  - development
tags:
  - auto-discovered
features: []
authors: []
license: null
homepage: null
source:
  provider: github
  repository: sd2psXtd/PSXDevLink
  repositoryId: '1490899419'
repository:
  archived: false
  defaultBranch: main
  stars: 0
  forks: 0
  lastCommit: '2026-12-16T11:12:50Z'
latestRelease:
  tag: v0.1.0
  name: DevLink v0.1.0
  publishedAt: '2026-12-16T11:12:56Z'
  url: 'https://github.com/sd2psXtd/PSXDevLink/releases/tag/v0.1.0'
activity:
  lastSynchronized: '2027-01-02T13:51:15.725Z'
automation:
  sync: true
  github:
    repoEtag: W/"7494efa554f1ab62a5d6c49a181480e03fff22ad4e8c75ddde37307570055b07"
    releasesEtag: W/"c53a3dcf8005e03eaa47307ccbe9082409059a35f179ab9c0478fae9d460a149"
discovery:
  method: 'incremental:ps2 in:name,description'
  confidence: 100
  evidence:
    - repository description explicitly identifies PS2
    - README explicitly mentions PlayStation 2
    - published GitHub release present
    - release contains a PS2-style ELF asset
  maturity: prerelease-only
verified: false
featured: false
hidden: false
---
Automatically discovered by PS2SP. Relevance evidence is recorded in frontmatter; human curation can expand this entry without disabling automated repository metadata synchronization.
