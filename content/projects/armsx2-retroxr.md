---
name: ARMSX2
slug: armsx2-retroxr
summary: ARMSX2 - The Playstation 2 Emulator for ARM64 Platforms
categories:
  - emulators
tags:
  - auto-discovered
  - fork
features: []
authors: []
license: GPL-3.0
homepage: 'https://armsx2.net/'
source:
  provider: github
  repository: RetroXR/ARMSX2
  repositoryId: '1484667148'
repository:
  archived: false
  defaultBranch: retroxr
  stars: 0
  forks: 0
  lastCommit: '2026-12-15T03:38:34Z'
latestRelease:
  tag: null
  name: null
  publishedAt: null
  url: null
activity:
  lastSynchronized: '2027-01-01T08:20:06.600Z'
automation:
  sync: true
  github:
    repoEtag: W/"52bca1aa3c3635d4639d28f032cd62c682c23b59266a405118eaee82ae291549"
    releasesEtag: '"56fef8ecc9c81799b406818f6d3e7a927d8c6cd8f6c8ccd61756a821c632322d"'
discovery:
  method: 'incremental:"PlayStation 2" in:name,description,readme'
  confidence: 100
  evidence:
    - repository description explicitly identifies PS2
    - README explicitly mentions PlayStation 2
    - GitHub fork of another repository
    - 'fork lineage traces to indexed PS2 project: PCSX2/pcsx2'
  maturity: active-unreleased
verified: false
featured: false
hidden: false
relationships:
  forkOf: ARMSX2/ARMSX2
  source: PCSX2/pcsx2
---
Automatically discovered by PS2SP. Relevance evidence is recorded in frontmatter; human curation can expand this entry without disabling automated repository metadata synchronization.
