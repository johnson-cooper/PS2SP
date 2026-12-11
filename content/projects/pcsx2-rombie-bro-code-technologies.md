---
name: pcsx2-rombie
slug: pcsx2-rombie-bro-code-technologies
summary: PCSX2 - The Playstation 2 Emulator - For use in a browser
categories:
  - emulators
tags:
  - auto-discovered
  - fork
features: []
authors: []
license: GPL-3.0
homepage: 'https://pcsx2.net'
source:
  provider: github
  repository: Bro-Code-Technologies/pcsx2-rombie
  repositoryId: '1408259405'
repository:
  archived: false
  defaultBranch: rombie
  stars: 0
  forks: 0
  lastCommit: '2026-12-06T23:47:08Z'
latestRelease:
  tag: rombie-ps2-engine-2026.2.1
  name: Rombie PS2 Engine 2026.2.1
  publishedAt: '2026-12-06T23:47:28Z'
  url: >-
    https://github.com/Bro-Code-Technologies/pcsx2-rombie/releases/tag/rombie-ps2-engine-2026.2.1
activity:
  lastSynchronized: '2026-12-11T03:29:45.035Z'
automation:
  sync: true
  github:
    repoEtag: W/"fc1e5ea6b7dbf7c582589613f7cd4004e5849716fa5248cbc1dc9cb9a19f311e"
    releasesEtag: W/"563355d42315f2393f4b67325ba909bd7aa4d2884e6c042f894c2cf35af25bd0"
discovery:
  method: 'incremental:"PlayStation 2" in:name,description,readme'
  confidence: 100
  evidence:
    - repository description explicitly identifies PS2
    - README explicitly mentions PlayStation 2
    - published GitHub release present
    - release metadata identifies PS2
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
