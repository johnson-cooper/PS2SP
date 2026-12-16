---
name: ps2-network-doctor
slug: ps2-network-doctor
summary: >-
  PS2 Network Adaptor EEPROM diagnostic and repair tool: reads the 93C46,
  explains the fault, and can restore the missing checksum word.
categories:
  - networking
tags:
  - auto-discovered
features: []
authors: []
license: MIT
homepage: 'https://github.com/zerosdk/ps2-network-doctor/releases/tag/v1.0.0'
source:
  provider: github
  repository: zerosdk/ps2-network-doctor
  repositoryId: '1484495553'
repository:
  archived: false
  defaultBranch: main
  stars: 0
  forks: 0
  lastCommit: '2026-12-05T09:26:26Z'
latestRelease:
  tag: v1.0.0
  name: PS2 NETWORK DOCTOR v1.0.0 (build 0003)
  publishedAt: '2026-12-05T09:26:47Z'
  url: 'https://github.com/zerosdk/ps2-network-doctor/releases/tag/v1.0.0'
activity:
  lastSynchronized: '2026-12-16T01:13:44.162Z'
automation:
  sync: true
  github:
    repoEtag: W/"a930d500fc9925e76e831c0398148b6251b142620e9eefba21e2e6f042a9917f"
    releasesEtag: W/"a1ad1e20e90ee7534c428f2d81a8f5a037f4a69ee831d7a6ec8be5829967e3b2"
discovery:
  method: 'incremental:ps2 in:name,description'
  confidence: 100
  evidence:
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
