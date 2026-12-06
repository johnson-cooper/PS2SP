---
name: NX-Mali
slug: nx-mali-slopinator99
summary: A fork of the Malisx2 driver focused on Switch Emulation
categories:
  - drivers
  - emulators
tags:
  - auto-discovered
  - pending-promoted
  - prerelease-only
  - fork
features: []
authors: []
license: null
homepage: null
source:
  provider: github
  repository: Slopinator99/NX-Mali
  repositoryId: '1456966037'
repository:
  archived: false
  defaultBranch: main
  stars: 4
  forks: 0
  lastCommit: '2026-11-20T21:08:38Z'
latestRelease:
  tag: beta-1
  name: NX-Mali 0.0.3
  publishedAt: '2026-11-13T21:26:10Z'
  url: 'https://github.com/Slopinator99/NX-Mali/releases/tag/beta-1'
activity:
  lastSynchronized: '2026-12-06T00:05:32.568Z'
automation:
  sync: true
  github:
    repoEtag: W/"1c09841cfad8111ce6f42f0cb71c57bac6f174efab647895b015dc25a1531d3d"
    releasesEtag: W/"597f6146d517a6b2ab69c255c5c2e53fbbd7252f47d5fd41d9e6f7202af002a6"
discovery:
  method: 'incremental:"PlayStation 2" in:name,description,readme'
  confidence: 95
  evidence:
    - README explicitly mentions PlayStation 2
    - published GitHub release present
    - GitHub fork of another repository
    - 'fork lineage traces to indexed PS2 project: bmdhacks/malisx2'
  maturity: released-active
verified: false
featured: false
hidden: false
relationships:
  forkOf: bmdhacks/malisx2
  source: bmdhacks/malisx2
---
Automatically discovered by PS2SP. Relevance evidence is recorded in frontmatter; human curation can expand this entry without disabling automated repository metadata synchronization.
