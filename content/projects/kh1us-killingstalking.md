---
name: kh1us
slug: kh1us-killingstalking
summary: Decompilation of Kingdom Hearts (PS2) USA
categories:
  - preservation
  - development
tags:
  - fork
  - auto-discovered
features: []
authors: []
license: null
homepage: null
source:
  provider: github
  repository: KillingStalking/kh1us
  repositoryId: '1460474784'
repository:
  archived: false
  defaultBranch: main
  stars: 0
  forks: 0
  lastCommit: '2026-11-26T18:56:02Z'
latestRelease:
  tag: test
  name: '123'
  publishedAt: '2026-11-16T20:51:26Z'
  url: 'https://github.com/KillingStalking/kh1us/releases/tag/test'
activity:
  lastSynchronized: '2026-12-21T18:58:58.944Z'
automation:
  sync: true
  github:
    repoEtag: W/"e2c9b0e4a990458e2109755a1cb726cea0f9cfb2e9a04e69ae11a0290b3f2a2a"
    releasesEtag: W/"c3f9cfc3948d0d05193d394e85cd1bfe72b9f788ea84eb3d37d9c726f9cf8ab0"
discovery:
  method: 'incremental:ps2 in:name,description'
  confidence: 95
  evidence:
    - repository description explicitly identifies PS2
    - README explicitly mentions PlayStation 2
    - published GitHub release present
    - GitHub fork of another repository
  maturity: released-active
verified: false
featured: false
hidden: false
relationships:
  forkOf: ethteck/kh1
  source: ethteck/kh1
---
Automatically discovered by PS2SP. Relevance evidence is recorded in frontmatter; human curation can expand this entry without disabling automated repository metadata synchronization.
