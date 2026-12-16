---
name: deck-galaxy
slug: deck-galaxy-touyoo0
summary: >-
  Rogue Galaxy (PS2) as a native Windows game: a static recompilation on
  PS2Recomp, built from your own disc.
categories:
  - preservation
  - development
tags:
  - auto-discovered
  - pending-promoted
  - prerelease-only
  - fork
features: []
authors: []
license: GPL-3.0
homepage: null
source:
  provider: github
  repository: touyoo0/deck-galaxy
  repositoryId: '1461878069'
repository:
  archived: false
  defaultBranch: main
  stars: 2
  forks: 0
  lastCommit: '2026-12-16T18:46:35Z'
latestRelease:
  tag: v0.15.5
  name: v0.15.5
  publishedAt: '2026-12-16T18:46:53Z'
  url: 'https://github.com/touyoo0/deck-galaxy/releases/tag/v0.15.5'
activity:
  lastSynchronized: '2026-12-16T21:44:53.227Z'
automation:
  sync: true
  github:
    repoEtag: W/"1fb984fa4e8209d1c7c447556a0eca2e58388d0d02bd6c08d685aa016851ea51"
    releasesEtag: W/"d85f306ad7f17dcdf492ff3447012045513e72a5f25730cbd556a5cb9a53521a"
discovery:
  method: 'incremental:ps2 in:name,description'
  confidence: 100
  evidence:
    - repository description explicitly identifies PS2
    - README explicitly mentions PlayStation 2
    - published GitHub release present
    - GitHub fork of another repository
    - >-
      fork lineage traces to indexed PS2 project:
      victor-takai/rogue-galaxy-recomp
  maturity: prerelease-only
verified: false
featured: false
hidden: false
relationships:
  forkOf: victor-takai/rogue-galaxy-recomp
  source: victor-takai/rogue-galaxy-recomp
---
Automatically discovered by PS2SP. Relevance evidence is recorded in frontmatter; human curation can expand this entry without disabling automated repository metadata synchronization.
