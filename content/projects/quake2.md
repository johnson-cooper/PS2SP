---
name: quake2
slug: quake2
summary: Quake 2 port for the Playstation 2 using maxsdk
categories:
  - games
  - ports
tags:
  - auto-discovered
  - pending-promoted
  - released-active
features: []
authors: []
license: null
homepage: null
source:
  provider: github
  repository: ps2max32/quake2
  repositoryId: '1441258254'
  url: 'https://github.com/ps2max32/quake2'
repository:
  archived: false
  defaultBranch: ps2
  stars: 0
  forks: 0
  lastCommit: '2026-12-26T19:01:24Z'
latestRelease:
  tag: v1.1.2
  name: v1.1.2
  publishedAt: '2026-12-26T19:02:33Z'
  url: 'https://github.com/ps2max32/quake2/releases/tag/v1.1.2'
activity:
  lastChecked: '2026-11-22T18:03:17.818Z'
  lastSynchronized: '2026-12-29T01:57:11.472Z'
automation:
  sync: true
  github:
    repoEtag: W/"e10d84dea256563d4332e079fd20590528dd94ba41c37c4eef1d7f11d80bb321"
    releasesEtag: W/"934ed45ff32b72ff3d0cb59a3ce89add4eb4e0998a5e534d62d72e060fef82d1"
discovery:
  method: 'pending-promotion:incremental:"PlayStation 2" in:name,description,readme'
  confidence: 70
  evidence:
    - repository description explicitly identifies PS2
    - published GitHub release present
    - release contains a PS2-style ELF asset
  maturity: released-active
verified: false
featured: false
hidden: false
---
Automatically promoted from PS2SP's discovery review queue because it met the public catalog threshold. This entry is not yet human-verified; upstream repository and release metadata will continue to synchronize automatically.
