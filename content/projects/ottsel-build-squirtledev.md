---
name: ottsel-build
slug: ottsel-build-squirtledev
summary: >-
  Native iPad, iPhone and Mac port of Jak and Daxter: The Precursor Legacy,
  built on OpenGOAL's decompilation. The original game code, compiled ahead of
  time to ARM64: no emulator, no JIT. Bring your own PS2 disc and build it with
  PadMint.
categories:
  - preservation
  - development
  - ports
  - games
tags:
  - auto-discovered
  - fork
features: []
authors: []
license: ISC
homepage: 'https://github.com/chrissotraidis/ottsel/releases/latest'
source:
  provider: github
  repository: SquirtleDev/ottsel-build
  repositoryId: '1495779537'
repository:
  archived: false
  defaultBranch: main
  stars: 0
  forks: 0
  lastCommit: '2026-12-14T04:26:38Z'
latestRelease:
  tag: null
  name: null
  publishedAt: null
  url: null
activity:
  lastSynchronized: '2026-12-16T12:26:24.912Z'
automation:
  sync: true
  github:
    repoEtag: W/"9d966b40e2795da7745965175a2cbe896e92aa5d3b9df1a9f5d03d6f8a15fb02"
    releasesEtag: '"4cae17b0b589d18f9b290ac5d39d40523eec6cf2a6e85c21229bcfb6ae0984ff"'
discovery:
  method: 'incremental:ps2 in:name,description'
  confidence: 100
  evidence:
    - repository description explicitly identifies PS2
    - README explicitly mentions PlayStation 2
    - GitHub fork of another repository
    - 'fork lineage traces to indexed PS2 project: chrissotraidis/ottsel'
  maturity: active-unreleased
verified: false
featured: false
hidden: false
relationships:
  forkOf: chrissotraidis/ottsel
  source: chrissotraidis/ottsel
---
Automatically discovered by PS2SP. Relevance evidence is recorded in frontmatter; human curation can expand this entry without disabling automated repository metadata synchronization.
