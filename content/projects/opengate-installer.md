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
  stars: 12
  forks: 1
  lastCommit: '2026-12-10T10:43:08Z'
latestRelease:
  tag: v0.3-beta
  name: v0.3 beta
  publishedAt: '2026-12-10T10:43:09Z'
  url: 'https://github.com/amxcs/OpenGate-Installer/releases/tag/v0.3-beta'
activity:
  lastSynchronized: '2027-01-02T06:17:08.936Z'
automation:
  sync: true
  github:
    repoEtag: W/"5ab5eefe3696749bb60de2748e2d816be1e8005685b4c2a4d01139aacc0f87fe"
    releasesEtag: W/"93f1b0cdcd247537795f9b9d502a53cd300799648969a8965d33ee92bc687a60"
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
