---
name: KUON-PS2-NATIVE
slug: kuon-ps2-native
summary: >-
  Experimental native Android ARM64 port of Kuon (PS2, 2004) by static
  recompilation, with a Vulkan renderer and touch controls. No emulator, no game
  data: bring your own disc.
categories:
  - preservation
  - development
  - ports
  - games
tags:
  - auto-discovered
features: []
authors: []
license: null
homepage: null
source:
  provider: github
  repository: aerozouw/KUON-PS2-NATIVE
  repositoryId: '1511683366'
repository:
  archived: false
  defaultBranch: main
  stars: 3
  forks: 0
  lastCommit: '2026-12-26T04:55:29Z'
latestRelease:
  tag: v0.0.2-dev
  name: KUON 0.0.2-dev
  publishedAt: '2026-12-26T04:55:30Z'
  url: 'https://github.com/aerozouw/KUON-PS2-NATIVE/releases/tag/v0.0.2-dev'
activity:
  lastSynchronized: '2027-01-01T17:26:32.338Z'
automation:
  sync: true
  github:
    repoEtag: W/"663317c1c968e2bcf46dae6d835ee8f7c68167daa90f58312037f1d565afa3b4"
    releasesEtag: W/"e5b70e2687d364f808979b700ebfad446ac012905a985a9eeabb2d089a4ce3e2"
discovery:
  method: 'incremental:"ps2 port" in:name,description,readme'
  confidence: 100
  evidence:
    - PS2-specific topic
    - repository name explicitly identifies PS2
    - repository description explicitly identifies PS2
    - published GitHub release present
  maturity: released-active
verified: false
featured: false
hidden: false
---
Automatically discovered by PS2SP. Relevance evidence is recorded in frontmatter; human curation can expand this entry without disabling automated repository metadata synchronization.
