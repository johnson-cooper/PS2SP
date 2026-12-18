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
  lastSynchronized: '2026-12-18T13:53:44.153Z'
automation:
  sync: true
  github:
    repoEtag: W/"8726c3b04799a0a38196c4ff3bb998fe0f69fcba22c33d1ad439e21ba3d011c5"
    releasesEtag: W/"982a5edc793b354b072f856cbf2d1ac83a6a8291d7a01cd6681fa293ff51833c"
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
