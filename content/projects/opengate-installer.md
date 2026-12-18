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
  forks: 0
  lastCommit: '2026-12-10T10:43:08Z'
latestRelease:
  tag: v0.3-beta
  name: v0.3 beta
  publishedAt: '2026-12-10T10:43:09Z'
  url: 'https://github.com/amxcs/OpenGate-Installer/releases/tag/v0.3-beta'
activity:
  lastSynchronized: '2026-12-18T06:37:51.291Z'
automation:
  sync: true
  github:
    repoEtag: W/"87de34005d7fb6ea4e00794da96bce93872580f3477bf5068ae35bf6c57eabb3"
    releasesEtag: W/"d51105b4304687a758c5c16153d5467857e618f3a011709fc3be16f139879f30"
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
