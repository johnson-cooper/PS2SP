---
name: ps2cdvd
slug: ps2cdvd-uyjulian
summary: >-
  A reverse-engineering of rom0:CDVDMAN from PS2 BIOS. This project differs in
  that the ISO9660 stuff is in a separate IRX(isofs) than the rest of the CDVD
  stuff(cdvddrvr). This was written long ago by Pixel and I.  It needs some TLC.
categories:
  - preservation
  - drivers
  - development
tags:
  - auto-discovered
  - fork
features: []
authors: []
license: null
homepage: null
source:
  provider: github
  repository: uyjulian/ps2cdvd
  repositoryId: '663340121'
repository:
  archived: false
  defaultBranch: main
  stars: 0
  forks: 0
  lastCommit: '2023-07-07T14:48:07Z'
latestRelease:
  tag: null
  name: null
  publishedAt: null
  url: null
activity:
  lastSynchronized: '2026-12-25T03:09:31.278Z'
automation:
  sync: true
  github:
    repoEtag: W/"eb0f0f112d9625880c6983e24e4b3fb7b71716c58cc6ce046e52424149323fd4"
    releasesEtag: '"e7a3a7e6f135f69ee4dcc1e6ada34f1c8cd92cf9b3165d8c43f0028d900e19f2"'
discovery:
  method: 'fork-network:asmblur/ps2cdvd'
  confidence: 95
  evidence:
    - repository description explicitly identifies PS2
    - GitHub fork of another repository
    - 'fork lineage traces to indexed PS2 project: asmblur/ps2cdvd'
  maturity: dormant-unreleased
verified: false
featured: false
hidden: false
relationships:
  forkOf: asmblur/ps2cdvd
  source: asmblur/ps2cdvd
---
Automatically discovered by PS2SP. Relevance evidence is recorded in frontmatter; human curation can expand this entry without disabling automated repository metadata synchronization.
