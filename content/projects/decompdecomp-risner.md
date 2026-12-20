---
name: decompdecomp
slug: decompdecomp-risner
summary: >-
  A desktop app where AI agents decompile the games you own into C/C++ that
  rebuilds them byte for byte. 
categories:
  - preservation
  - development
tags:
  - auto-discovered
  - pending-promoted
  - historical-or-discontinued
  - fork
features: []
authors: []
license: AGPL-3.0
homepage: 'http://decomp.ndelic.com/'
source:
  provider: github
  repository: risner/decompdecomp
  repositoryId: '1434268247'
repository:
  archived: false
  defaultBranch: main
  stars: 0
  forks: 0
  lastCommit: '2026-12-19T23:15:06Z'
latestRelease:
  tag: v1.0.11-alpha.3.post316
  name: v1.0.11-alpha.3.post316
  publishedAt: '2026-12-10T23:06:21Z'
  url: 'https://github.com/risner/decompdecomp/releases/tag/v1.0.11-alpha.3.post316'
activity:
  lastSynchronized: '2026-12-20T00:58:49.937Z'
automation:
  sync: true
  github:
    repoEtag: W/"d0ccf7d2b79c0b259a30f98d324ecbc2333fa1f481575359854f6b80acbb60ad"
    releasesEtag: W/"2fd00e50b4d767be8bc38ab515209957de8de6ca12182670a89340df3fdcfb63"
discovery:
  method: 'incremental:"PlayStation 2" in:name,description,readme'
  confidence: 100
  evidence:
    - README explicitly mentions PlayStation 2
    - README contains PS2 development/toolchain evidence
    - GitHub fork of another repository
    - 'fork lineage traces to indexed PS2 project: i12bp8/decomp.wtf'
  maturity: active-unreleased
verified: false
featured: false
hidden: false
relationships:
  forkOf: n-delic/decompdecomp
  source: i12bp8/decomp.wtf
---
Automatically discovered by PS2SP. Relevance evidence is recorded in frontmatter; human curation can expand this entry without disabling automated repository metadata synchronization.
