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
  stars: 1
  forks: 0
  lastCommit: '2026-12-11T17:38:27Z'
latestRelease:
  tag: signed
  name: 'BIBLE 7671a5d, signed by akilluminati47: the AUTO list waits for a drive'
  publishedAt: '2026-11-08T05:46:19Z'
  url: 'https://github.com/akilluminati47/BIBLE/releases/tag/signed'
activity:
  lastSynchronized: '2026-12-15T05:08:02.648Z'
automation:
  sync: true
  github:
    repoEtag: W/"3cb09b824df62228c94176a08bbcffb03b71286b6719d569bd804306070ba9ed"
    releasesEtag: W/"3d623820b8fad4744a3927f8dab1262c5996e3ceea795d136df62dad19fe1ade"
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
