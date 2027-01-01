---
name: Open-PS2-Loader
slug: open-ps2-loader-devalls
summary: Game and app loader for Sony PlayStation 2
categories:
  - loaders
tags:
  - opl
  - hdloader
  - homebrew
  - fork
  - auto-discovered
features:
  - usb
  - hdd
  - network
  - mx4sio
authors: []
license: AFL-3.0
homepage: 'https://ps2homebrew.github.io/Open-PS2-Loader/'
source:
  provider: github
  repository: devalls/Open-PS2-Loader
  repositoryId: '305426836'
repository:
  archived: false
  defaultBranch: master
  stars: 0
  forks: 0
  lastCommit: '2024-06-04T16:32:18Z'
latestRelease:
  tag: latest
  name: latest
  publishedAt: '2024-06-04T16:32:19Z'
  url: 'https://github.com/devalls/Open-PS2-Loader/releases/tag/latest'
activity:
  lastSynchronized: '2027-01-01T00:37:42.875Z'
automation:
  sync: true
  github:
    repoEtag: W/"7bbc19f1aa3a1aeaa2898cb03ffd1a8a6f76640437a13b32558302e702028dfd"
    releasesEtag: W/"7b17819a6181d26726e935d4ec2cbd0a4e217e765d3572744c3bae1455d02aaa"
discovery:
  method: 'fork-network:ps2homebrew/Open-PS2-Loader'
  confidence: 100
  evidence:
    - repository name explicitly identifies PS2
    - repository description explicitly identifies PS2
    - README explicitly mentions PlayStation 2
    - README contains PS2 development/toolchain evidence
    - published GitHub release present
    - GitHub fork of another repository
    - 'fork lineage traces to indexed PS2 project: ps2homebrew/Open-PS2-Loader'
  maturity: prerelease-only
verified: false
featured: false
hidden: false
relationships:
  forkOf: ps2homebrew/Open-PS2-Loader
  source: ps2homebrew/Open-PS2-Loader
---
Automatically discovered by PS2SP. Relevance evidence is recorded in frontmatter; human curation can expand this entry without disabling automated repository metadata synchronization.
