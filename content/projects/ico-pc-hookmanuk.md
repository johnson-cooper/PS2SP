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
  lastSynchronized: '2026-12-20T13:20:52.683Z'
automation:
  sync: true
  github:
    repoEtag: W/"5aa002623ca92fb09b53969c5fb2a3649af45ecba61a8e2223418275ffe81188"
    releasesEtag: W/"a43f25d80352f3dc932214a2b629e8d02f9a588bee736acc7b300bda045b8d9e"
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
