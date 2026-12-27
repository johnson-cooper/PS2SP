---
name: OPL-DS4
slug: opl-ds4-ldaponte08-sys
summary: >-
  Una version modificada de opl que te permite conectar mandos DS4 genéricos a
  tu Playstation 2
categories:
  - loaders
tags:
  - opl
  - hdloader
  - homebrew
  - fork
  - auto-discovered
features:
  - usb
  - hdd
  - network
  - mx4sio
authors: []
license: AFL-3.0
homepage: 'https://ps2homebrew.github.io/Open-PS2-Loader/'
source:
  provider: github
  repository: ldaponte08-sys/OPL-DS4
  repositoryId: '1485795025'
repository:
  archived: false
  defaultBranch: master
  stars: 0
  forks: 0
  lastCommit: '2026-12-12T01:42:21Z'
latestRelease:
  tag: null
  name: null
  publishedAt: null
  url: null
activity:
  lastSynchronized: '2026-12-27T19:49:37.666Z'
automation:
  sync: true
  github:
    repoEtag: W/"d1ba458fcdc1c90f3a3493b81a0c8fd37543644437aa675e7cded92339f0a4ee"
    releasesEtag: '"0f4f915aa1fd05c8d00c08fb88f05a0077ecce84915a732c7934a4e899101f07"'
discovery:
  method: 'incremental:ps2sdk in:name,description,readme'
  confidence: 100
  evidence:
    - repository description explicitly identifies PS2
    - README contains PS2 development/toolchain evidence
    - GitHub fork of another repository
    - 'fork lineage traces to indexed PS2 project: ps2homebrew/Open-PS2-Loader'
  maturity: active-unreleased
verified: false
featured: false
hidden: false
relationships:
  forkOf: ps2homebrew/Open-PS2-Loader
  source: ps2homebrew/Open-PS2-Loader
---
Automatically discovered by PS2SP. Relevance evidence is recorded in frontmatter; human curation can expand this entry without disabling automated repository metadata synchronization.
