---
name: BIBLE
slug: bible-akilluminati47
summary: >-
  BIBLE: the boot loader RIPPS2 sets up. A PS2BBL Extended fork with RIPPS2's
  splash, a launch keys page (L2 + R2) and PS2 builds for memory card, USB,
  MMCE, MX4SIO and HDD.
categories:
  - boot-tools
  - launchers
tags:
  - auto-discovered
  - fork
features: []
authors: []
license: GPL-3.0
homepage: 'https://github.com/akilluminati47/RIPPS2'
source:
  provider: github
  repository: akilluminati47/BIBLE
  repositoryId: '1436579951'
repository:
  archived: false
  defaultBranch: main
  stars: 0
  forks: 0
  lastCommit: '2026-12-03T03:43:59Z'
latestRelease:
  tag: signed
  name: 'BIBLE 7671a5d, signed by akilluminati47: the AUTO list waits for a drive'
  publishedAt: '2026-11-08T05:46:19Z'
  url: 'https://github.com/akilluminati47/BIBLE/releases/tag/signed'
activity:
  lastSynchronized: '2026-12-09T05:46:26.893Z'
automation:
  sync: true
  github:
    repoEtag: W/"a195a193d8e57ea9c3dc074d9115d19c12fc3530f6ff0bc838d25dd2a5d773fb"
    releasesEtag: W/"a71a57db439819923d2c9801676a5f0ec7ca104643f73d42033c187e78127be1"
discovery:
  method: 'incremental:ps2 in:name,description'
  confidence: 100
  evidence:
    - repository description explicitly identifies PS2
    - README explicitly mentions PlayStation 2
    - README identifies PS2 homebrew
    - GitHub fork of another repository
    - >-
      fork lineage traces to indexed PS2 project:
      saildot4k/PlayStation2-Basic-BootLoader-Extended
  maturity: active-unreleased
verified: false
featured: false
hidden: false
relationships:
  forkOf: saildot4k/PlayStation2-Basic-BootLoader-Extended
  source: saildot4k/PlayStation2-Basic-BootLoader-Extended
---
Automatically discovered by PS2SP. Relevance evidence is recorded in frontmatter; human curation can expand this entry without disabling automated repository metadata synchronization.
