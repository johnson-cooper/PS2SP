---
name: pcsx2-3d-ripper
slug: pcsx2-3d-ripper-afkarxyz
summary: PCSX2 fork with built-in 3D scene capture for PS2 games.
categories:
  - emulators
tags:
  - auto-discovered
  - fork
features: []
authors: []
license: GPL-3.0
homepage: null
source:
  provider: github
  repository: afkarxyz/pcsx2-3d-ripper
  repositoryId: '1499857761'
repository:
  archived: false
  defaultBranch: feature/3d-screenshot-v2.8.2
  stars: 0
  forks: 0
  lastCommit: '2026-12-16T23:21:31Z'
latestRelease:
  tag: v2.8.2-3d-ripper
  name: PCSX2 v2.8.2-3d-ripper
  publishedAt: '2026-12-17T00:37:46Z'
  url: 'https://github.com/afkarxyz/pcsx2-3d-ripper/releases/tag/v2.8.2-3d-ripper'
activity:
  lastSynchronized: '2026-12-31T10:57:24.885Z'
automation:
  sync: true
  github:
    repoEtag: W/"66242ea5d7b13b7195979a25c29c036d86e481e951be534f1f84aa72a5ae3ac4"
    releasesEtag: W/"ba190f60a5a0c39bf309922f46a93fb97c3141b0f5ff1d4fce170e3c7133fccd"
discovery:
  method: 'incremental:ps2 in:name,description'
  confidence: 100
  evidence:
    - PS2-specific topic
    - repository description explicitly identifies PS2
    - published GitHub release present
    - GitHub fork of another repository
    - 'fork lineage traces to indexed PS2 project: PCSX2/pcsx2'
  maturity: released-active
verified: false
featured: false
hidden: false
relationships:
  forkOf: PCSX2/pcsx2
  source: PCSX2/pcsx2
---
Automatically discovered by PS2SP. Relevance evidence is recorded in frontmatter; human curation can expand this entry without disabling automated repository metadata synchronization.
