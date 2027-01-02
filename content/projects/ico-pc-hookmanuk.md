---
name: ico-pc
slug: ico-pc-hookmanuk
summary: >-
  PC VR port of the ICO (PS2) decompilation (nathanialf/ico): Windows. Contains
  no game data.
categories:
  - preservation
  - development
  - ports
  - games
tags:
  - auto-discovered
  - pending-promoted
  - released-active
  - fork
features: []
authors: []
license: null
homepage: null
source:
  provider: github
  repository: hookmanuk/ico-pc
  repositoryId: '1454455464'
repository:
  archived: false
  defaultBranch: main
  stars: 2
  forks: 0
  lastCommit: '2026-11-12T17:28:58Z'
latestRelease:
  tag: v0.11.4-vr-0.1
  name: ICO VR v0.11.4-vr-0.1
  publishedAt: '2026-11-12T17:30:11Z'
  url: 'https://github.com/hookmanuk/ico-pc/releases/tag/v0.11.4-vr-0.1'
activity:
  lastSynchronized: '2027-01-02T13:49:06.140Z'
automation:
  sync: true
  github:
    repoEtag: W/"5a387696f1be62fe5be5dceae3fa53e456ede08e50044f6084fefaecfa7e4fda"
    releasesEtag: W/"5404c06d0dafbd1ce36b1ec0119c289cd79b00fe2c43b580efdd8a14292bf0b6"
discovery:
  method: 'incremental:ps2 in:name,description'
  confidence: 100
  evidence:
    - repository description explicitly identifies PS2
    - README explicitly mentions PlayStation 2
    - published GitHub release present
    - GitHub fork of another repository
    - 'fork lineage traces to indexed PS2 project: nathanialf/ico-pc'
  maturity: released-active
verified: false
featured: false
hidden: false
relationships:
  forkOf: nathanialf/ico-pc
  source: nathanialf/ico-pc
---
Automatically discovered by PS2SP. Relevance evidence is recorded in frontmatter; human curation can expand this entry without disabling automated repository metadata synchronization.
