---
name: OpenGate-Installer
slug: opengate-installer
summary: >-
  PlayStation 2 Homebrew installer for OpenGate (BIOS v2.20 / v2.30, MC0 / MC1,
  8/16/32/64 MB)
categories:
  - installers
tags:
  - auto-discovered
features: []
authors: []
license: GPL-3.0
homepage: null
source:
  provider: github
  repository: amxcs/OpenGate-Installer
  repositoryId: '1481241374'
repository:
  archived: false
  defaultBranch: main
  stars: 8
  forks: 1
  lastCommit: '2026-12-10T10:43:08Z'
latestRelease:
  tag: v0.3-beta
  name: v0.3 beta
  publishedAt: '2026-12-10T10:43:09Z'
  url: 'https://github.com/amxcs/OpenGate-Installer/releases/tag/v0.3-beta'
activity:
  lastSynchronized: '2026-12-20T06:21:22.444Z'
automation:
  sync: true
  github:
    repoEtag: W/"64f8aae9c54811a14308080b7802f82425281fcf32089c5ebb77d742568565bd"
    releasesEtag: W/"c8780c8c6ec4147b4cd12fcd280feaedc6480b5db48fb83509cfc0f572577825"
discovery:
  method: 'incremental:"PlayStation 2" in:name,description,readme'
  confidence: 100
  evidence:
    - repository description explicitly identifies PS2
    - README explicitly mentions PlayStation 2
    - published GitHub release present
    - release contains a PS2-style ELF asset
  maturity: prerelease-only
verified: false
featured: false
hidden: false
---
Automatically discovered by PS2SP. Relevance evidence is recorded in frontmatter; human curation can expand this entry without disabling automated repository metadata synchronization.
