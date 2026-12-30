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
  stars: 11
  forks: 1
  lastCommit: '2026-12-10T10:43:08Z'
latestRelease:
  tag: v0.3-beta
  name: v0.3 beta
  publishedAt: '2026-12-10T10:43:09Z'
  url: 'https://github.com/amxcs/OpenGate-Installer/releases/tag/v0.3-beta'
activity:
  lastSynchronized: '2026-12-30T06:28:29.221Z'
automation:
  sync: true
  github:
    repoEtag: W/"45f38658b857c3f60c2e6040d43ca94f9a3bedd8aa76546f678a5ecf44a21b71"
    releasesEtag: W/"41742baecd290f6c49c39e8b2fc42c44525fa6ffa1c462199ebfdc3f00f116dd"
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
