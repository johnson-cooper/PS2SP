---
name: ps2-auto-cht
slug: ps2-auto-cht
summary: >-
  Homebrew nativo de PS2 que escanea ISOs en USB y genera archivos .cht para OPL
  offline (sin PC). | Native PS2 homebrew that scans USB ISO games and generates
  OPL .cht files offline (no PC required).
categories:
  - loaders
tags:
  - auto-discovered
features: []
authors: []
license: MIT
homepage: null
source:
  provider: github
  repository: celebweb/ps2-auto-cht
  repositoryId: '1494494724'
repository:
  archived: false
  defaultBranch: main
  stars: 0
  forks: 0
  lastCommit: '2026-12-13T01:02:58Z'
latestRelease:
  tag: v1.5
  name: PS2 Auto-CHT Offline v1.5
  publishedAt: '2026-12-13T00:49:38Z'
  url: 'https://github.com/celebweb/ps2-auto-cht/releases/tag/v1.5'
activity:
  lastSynchronized: '2026-12-15T05:09:58.027Z'
automation:
  sync: true
  github:
    repoEtag: W/"e05a2cc2bb56f5f60945a2a058fdb99c30d7bff37c81bbb454588ec587595bed"
    releasesEtag: W/"240fca8f42bf4e78d09aa28f4e0be235c815bd6ebb722b49f67f4b3e358b7386"
discovery:
  method: 'incremental:ps2 in:name,description'
  confidence: 100
  evidence:
    - ps2-homebrew topic
    - PS2-specific topic
    - repository name explicitly identifies PS2
    - repository description explicitly identifies PS2
    - published GitHub release present
    - release metadata identifies PS2
    - release contains a PS2-style ELF asset
  maturity: released-active
verified: false
featured: false
hidden: false
---
Automatically discovered by PS2SP. Relevance evidence is recorded in frontmatter; human curation can expand this entry without disabling automated repository metadata synchronization.
