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
  lastCommit: '2026-12-07T19:55:14Z'
latestRelease:
  tag: v1.1.1
  name: v1.1.1
  publishedAt: '2026-12-03T20:37:10Z'
  url: 'https://github.com/ps2max32/quake2/releases/tag/v1.1.1'
activity:
  lastChecked: '2026-11-22T18:03:17.818Z'
  lastSynchronized: '2026-12-22T01:28:15.085Z'
automation:
  sync: true
  github:
    repoEtag: W/"fc853489c9da6c2ac299d08b4fc614305265f573fda7b81a4fa772b6a63f6ca7"
    releasesEtag: W/"79a4521a29a50ca95b4fb408f54aa1222b0066981f85900189c9f444878c06e4"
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
