---
name: Mas-stable_para_sa_mali
slug: mas-stable-para-sa-mali-actagz2134-blip
summary: >-
  Vulkan driver for Arm Mali v7, v9 and v11 on the stock kbase kernel driver,
  built for the ARMSX2 PS2 emulator
categories:
  - drivers
  - emulators
tags:
  - auto-discovered
  - pending-promoted
  - prerelease-only
  - fork
features: []
authors: []
license: null
homepage: null
source:
  provider: github
  repository: actagz2134-blip/Mas-stable_para_sa_mali
  repositoryId: '1481728856'
repository:
  archived: false
  defaultBranch: main
  stars: 0
  forks: 0
  lastCommit: '2026-12-09T04:04:33Z'
latestRelease:
  tag: null
  name: null
  publishedAt: null
  url: null
activity:
  lastSynchronized: '2026-12-28T17:50:44.993Z'
automation:
  sync: true
  github:
    repoEtag: W/"d65ae4259727b95dfebbb6cb9ed462cf5bad7033d6e8a00e4b3559dfee2375b0"
    releasesEtag: '"b4f2166474be8a6a54e3dc2a08cbb99c0ee02efa4411839adcaef8aeecf23849"'
discovery:
  method: 'incremental:ps2 in:name,description'
  confidence: 100
  evidence:
    - repository description explicitly identifies PS2
    - README explicitly mentions PlayStation 2
    - GitHub fork of another repository
    - 'fork lineage traces to indexed PS2 project: bmdhacks/malisx2'
  maturity: active-unreleased
verified: false
featured: false
hidden: false
relationships:
  forkOf: bmdhacks/malisx2
  source: bmdhacks/malisx2
---
Automatically discovered by PS2SP. Relevance evidence is recorded in frontmatter; human curation can expand this entry without disabling automated repository metadata synchronization.
