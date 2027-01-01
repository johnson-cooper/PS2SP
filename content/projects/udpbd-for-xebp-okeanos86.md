---
name: UDPBD-for-XEBP
slug: udpbd-for-xebp-okeanos86
summary: >-
  This is a plugin for the Xtreme Elite Boot Plus dashboard for the PlayStation
  2.
categories:
  - dashboards
  - networking
tags:
  - auto-discovered
  - fork
features: []
authors: []
license: GPL-3.0
homepage: null
source:
  provider: github
  repository: Okeanos86/UDPBD-for-XEBP
  repositoryId: '1450515936'
repository:
  archived: false
  defaultBranch: main
  stars: 0
  forks: 0
  lastCommit: '2026-11-08T19:08:28Z'
latestRelease:
  tag: null
  name: null
  publishedAt: null
  url: null
activity:
  lastSynchronized: '2027-01-01T00:39:44.571Z'
automation:
  sync: true
  github:
    repoEtag: W/"f449fccbe0f162bf6d3ab0b966fde0c2f09bd98d98745501c8b96a5d885504b6"
    releasesEtag: '"012fc428d44a0f39fdb1931ce7d4f3887c35455781d9fcaf3f56bfed616a413a"'
discovery:
  method: 'incremental:"PlayStation 2" in:name,description,readme'
  confidence: 100
  evidence:
    - repository description explicitly identifies PS2
    - README explicitly mentions PlayStation 2
    - GitHub fork of another repository
    - >-
      fork lineage traces to indexed PS2 project:
      sync-on-luma/xebplus-neutrino-loader-plugin
  maturity: active-unreleased
verified: false
featured: false
hidden: false
relationships:
  forkOf: MegaBitmap/UDPBD-for-XEBP
  source: sync-on-luma/xebplus-neutrino-loader-plugin
---
Automatically discovered by PS2SP. Relevance evidence is recorded in frontmatter; human curation can expand this entry without disabling automated repository metadata synchronization.
