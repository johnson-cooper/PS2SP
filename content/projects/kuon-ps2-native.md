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
  stars: 1
  forks: 0
  lastCommit: '2026-12-25T20:07:24Z'
latestRelease:
  tag: v0.0.1-dev
  name: KUON 0.0.1-dev
  publishedAt: '2026-12-25T20:07:24Z'
  url: 'https://github.com/aerozouw/KUON-PS2-NATIVE/releases/tag/v0.0.1-dev'
activity:
  lastSynchronized: '2026-12-25T23:12:52.396Z'
automation:
  sync: true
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
