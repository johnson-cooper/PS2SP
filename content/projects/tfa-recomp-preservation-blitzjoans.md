---
name: tfa-recomp-preservation
slug: tfa-recomp-preservation-blitzjoans
summary: >-
  Transformers (PS2, 2004) on Windows and Linux: the static recompilation build
  of Project: Matrix. Direct3D 12 renderer, up to 4K / 240 fps / ultrawide.
  Bring your own disc.
categories:
  - preservation
  - development
tags:
  - auto-discovered
  - pending-promoted
  - released-active
  - fork
features: []
authors: []
license: GPL-3.0
homepage: null
source:
  provider: github
  repository: Blitzjoans/tfa-recomp-preservation
  repositoryId: '1516614741'
repository:
  archived: false
  defaultBranch: main
  stars: 0
  forks: 0
  lastCommit: '2026-12-30T02:06:14Z'
latestRelease:
  tag: v0.23
  name: Transformers Armada 0.23
  publishedAt: '2026-12-30T01:46:02Z'
  url: 'https://github.com/Blitzjoans/tfa-recomp-preservation/releases/tag/v0.23'
activity:
  lastSynchronized: '2026-12-30T15:14:18.795Z'
automation:
  sync: true
  github:
    repoEtag: W/"f971af49652f3e05f89ddb7e0cfae116520f53fa8162dedf67e3a8f155b838df"
    releasesEtag: W/"226aa34a06bbe89d865bb0a374abcac7f874bc00aa6e05e2e3d6d837f9207cc6"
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
      kayliox/transformers-armada-recomp
  maturity: released-active
verified: false
featured: false
hidden: false
relationships:
  forkOf: kayliox/transformers-armada-recomp
  source: kayliox/transformers-armada-recomp
---
Automatically discovered by PS2SP. Relevance evidence is recorded in frontmatter; human curation can expand this entry without disabling automated repository metadata synchronization.
