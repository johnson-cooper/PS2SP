---
name: manta
slug: manta
summary: >-
  Clean-room PlayStation 2 runtime for Nintendo Switch: static MIPS R5900 ->
  AArch64 recompilation on-console, HLE kernel/SIF/PFS, GS rasterizer,
  ISO9660/UDF loader. WIP prototype; no game files, BIOS or keys.
categories:
  - preservation
  - development
  - runtimes
tags:
  - auto-discovered
features: []
authors: []
license: EUPL-1.2
homepage: null
source:
  provider: github
  repository: VadimVF2312/manta
  repositoryId: '1518372153'
repository:
  archived: false
  defaultBranch: main
  stars: 0
  forks: 0
  lastCommit: '2027-01-02T13:37:52Z'
latestRelease:
  tag: v0.1.0-alpha
  name: Manta v0.1.0-alpha — первый публичный снимок
  publishedAt: '2026-12-30T16:46:48Z'
  url: 'https://github.com/VadimVF2312/manta/releases/tag/v0.1.0-alpha'
activity:
  lastSynchronized: '2027-01-02T13:49:26.727Z'
automation:
  sync: true
  github:
    repoEtag: W/"bdb32ebbc6452581d1be40d6b5078edd2dcf3ad0aa776974f27ef2ed929d8f80"
    releasesEtag: W/"d21185de6e319ddf18738d8558eebd7f8d72c19233c859e8bda2c757061d5454"
discovery:
  method: 'incremental:ps2sdk in:name,description,readme'
  confidence: 100
  evidence:
    - PS2-specific topic
    - repository description explicitly identifies PS2
    - published GitHub release present
  maturity: prerelease-only
verified: false
featured: false
hidden: false
---
Automatically discovered by PS2SP. Relevance evidence is recorded in frontmatter; human curation can expand this entry without disabling automated repository metadata synchronization.
