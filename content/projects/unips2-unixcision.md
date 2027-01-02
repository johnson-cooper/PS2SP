---
name: UNIPS2
slug: unips2-unixcision
summary: >-
  Emulador de PlayStation 2 para Android: interfaz hecha de cero, menos calor y
  mimo para las Mali. Hecho sobre ARMSX2 y PCSX2.
categories:
  - emulators
tags:
  - auto-discovered
  - fork
features: []
authors: []
license: GPL-3.0
homepage: 'https://github.com/Unixcision/UNIPS2/releases/latest'
source:
  provider: github
  repository: Unixcision/UNIPS2
  repositoryId: '1521121125'
repository:
  archived: false
  defaultBranch: unips2
  stars: 0
  forks: 0
  lastCommit: '2027-01-02T06:18:14Z'
latestRelease:
  tag: v0.1.1
  name: UniPS2 0.1.1
  publishedAt: '2027-01-02T06:18:14Z'
  url: 'https://github.com/Unixcision/UNIPS2/releases/tag/v0.1.1'
activity:
  lastSynchronized: '2027-01-02T07:10:26.756Z'
automation:
  sync: true
discovery:
  method: 'incremental:"PlayStation 2" in:name,description,readme'
  confidence: 100
  evidence:
    - repository description explicitly identifies PS2
    - README explicitly mentions PlayStation 2
    - published GitHub release present
    - GitHub fork of another repository
    - 'fork lineage traces to indexed PS2 project: PCSX2/pcsx2'
  maturity: released-active
verified: false
featured: false
hidden: false
relationships:
  forkOf: ARMSX2/ARMSX2
  source: PCSX2/pcsx2
---

Automatically discovered by PS2SP. Relevance evidence is recorded in frontmatter; human curation can expand this entry without disabling automated repository metadata synchronization.
