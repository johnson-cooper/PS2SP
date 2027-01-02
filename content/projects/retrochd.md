---
name: RetroCHD
slug: retrochd
summary: >-
  Standalone macOS & Windows drag-and-drop CHD converter & extractor for PS1,
  PS2, Dreamcast, Saturn, Sega CD, PSP, 3DO, and Neo Geo CD (.cdi, .gdi, .cue,
  .iso, .toc, .zip, .chd)
categories:
  - host-tools
tags:
  - auto-discovered
features: []
authors: []
license: null
homepage: null
source:
  provider: github
  repository: Fry760/RetroCHD
  repositoryId: '1515261895'
repository:
  archived: false
  defaultBranch: main
  stars: 0
  forks: 0
  lastCommit: '2027-01-02T11:46:58Z'
latestRelease:
  tag: v2.2.0
  name: 'RetroCHD v2.2.0 (macOS Apple Silicon, macOS Intel & Windows)'
  publishedAt: '2027-01-02T11:20:06Z'
  url: 'https://github.com/Fry760/RetroCHD/releases/tag/v2.2.0'
activity:
  lastSynchronized: '2027-01-02T14:49:10.224Z'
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
  maturity: released-active
verified: false
featured: false
hidden: false
---

Automatically discovered by PS2SP. Relevance evidence is recorded in frontmatter; human curation can expand this entry without disabling automated repository metadata synchronization.
