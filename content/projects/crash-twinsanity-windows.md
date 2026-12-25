---
name: Crash-Twinsanity-Windows
slug: crash-twinsanity-windows
summary: >-
  Crash Twinsanity (PS2, PAL) running natively on Windows: a Windows port of
  HAB3X's Mac port of Smartkin's C++ decompilation. No game data included: bring
  your own disc image.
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
homepage: 'https://github.com/GioPixelGH/Crash-Twinsanity-Windows/releases/latest'
source:
  provider: github
  repository: GioPixelGH/Crash-Twinsanity-Windows
  repositoryId: '1414438565'
repository:
  archived: false
  defaultBranch: main
  stars: 156
  forks: 10
  lastCommit: '2026-12-04T16:42:42Z'
latestRelease:
  tag: v1.4.1
  name: Crash Twinsanity for Windows 1.4.1
  publishedAt: '2026-12-04T16:42:42Z'
  url: 'https://github.com/GioPixelGH/Crash-Twinsanity-Windows/releases/tag/v1.4.1'
activity:
  lastSynchronized: '2026-12-25T10:32:55.711Z'
automation:
  sync: true
  github:
    repoEtag: W/"e759e2398ffc58be4c6d22e6d902e4908f1f9adaf90d969fcd7fd2d6f5306699"
    releasesEtag: W/"dab0409cf91fe0a8ec9b5d8eaef78fedad52a09cf9c2bf1c9ed0e0e550f0448a"
discovery:
  method: 'incremental:ps2 in:name,description'
  confidence: 100
  evidence:
    - PS2-specific topic
    - repository description explicitly identifies PS2
    - README explicitly mentions PlayStation 2
    - README contains PS2 development/toolchain evidence
    - published GitHub release present
  maturity: prerelease-only
verified: false
featured: false
hidden: false
---
Automatically discovered by PS2SP. Relevance evidence is recorded in frontmatter; human curation can expand this entry without disabling automated repository metadata synchronization.
