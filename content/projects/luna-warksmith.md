---
name: LUNA
slug: luna-warksmith
summary: 'LUNA is a modern visual game launcher for the PlayStation 2, built on NHDDL. '
categories:
  - loaders
tags:
  - auto-discovered
  - fork
features: []
authors: []
license: null
homepage: null
source:
  provider: github
  repository: Warksmith/LUNA
  repositoryId: '1437788729'
repository:
  archived: false
  defaultBranch: integration
  stars: 0
  forks: 0
  lastCommit: '2026-11-12T19:09:09Z'
latestRelease:
  tag: v0.1
  name: v0.1 Experimentation with GameID IGR and UDPFS
  publishedAt: '2026-11-01T01:01:07Z'
  url: 'https://github.com/Warksmith/LUNA/releases/tag/v0.1'
activity:
  lastSynchronized: '2026-12-18T13:54:02.355Z'
automation:
  sync: true
  github:
    repoEtag: W/"1def0f34696cc9e19a137a900d8a307fd32bf84f94a4fca2f65f60b15c17de59"
    releasesEtag: W/"d5760cebfbac917b4056abaad7fc8e258d97dd31ee255a272c64da5379a9c623"
discovery:
  method: 'incremental:"PS2 homebrew" in:name,description,readme'
  confidence: 100
  evidence:
    - repository description explicitly identifies PS2
    - README explicitly mentions PlayStation 2
    - README contains PS2 development/toolchain evidence
    - README identifies PS2 homebrew
    - GitHub fork of another repository
    - 'fork lineage traces to indexed PS2 project: dnunezx/LUNA'
  maturity: active-unreleased
verified: false
featured: false
hidden: false
relationships:
  forkOf: dnunezx/LUNA
  source: dnunezx/LUNA
---
Automatically discovered by PS2SP. Relevance evidence is recorded in frontmatter; human curation can expand this entry without disabling automated repository metadata synchronization.
