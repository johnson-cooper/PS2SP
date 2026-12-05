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
  lastSynchronized: '2026-12-05T01:01:12.655Z'
automation:
  sync: true
  github:
    repoEtag: W/"e88325d80a700cbbdb477ad6c400d4dcbf9a382b964f89096a3f39e4912ea190"
    releasesEtag: '"67b6e5e0a155a5651a525da95633e1f03709f41b7ff5a2fd60420ff10cac562d"'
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
