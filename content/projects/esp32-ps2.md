---
name: esp32-ps2
slug: esp32-ps2
summary: >-
  A homemade PlayStation 2 game on an ESP32-S3, and the emulator that runs it.
  Rust, no JIT, no BIOS. Plays in the browser, too.
categories:
  - emulators
  - hardware
tags:
  - auto-discovered
features: []
authors: []
license: MIT
homepage: 'https://harukaappscreate.github.io/esp32-ps2/'
source:
  provider: github
  repository: harukaappscreate/esp32-ps2
  repositoryId: '1521313556'
repository:
  archived: false
  defaultBranch: main
  stars: 1
  forks: 0
  lastCommit: '2027-01-02T05:56:46Z'
latestRelease:
  tag: v0.2.0
  name: '0.2.0: the screen in the browser, and a memory card'
  publishedAt: '2027-01-02T05:55:40Z'
  url: 'https://github.com/harukaappscreate/esp32-ps2/releases/tag/v0.2.0'
activity:
  lastSynchronized: '2027-01-02T07:10:26.756Z'
automation:
  sync: true
discovery:
  method: 'incremental:ps2 in:name,description'
  confidence: 100
  evidence:
    - PS2-specific topic
    - repository name explicitly identifies PS2
    - repository description explicitly identifies PS2
    - published GitHub release present
    - release metadata identifies PS2
  maturity: released-active
verified: false
featured: false
hidden: false
---

Automatically discovered by PS2SP. Relevance evidence is recorded in frontmatter; human curation can expand this entry without disabling automated repository metadata synchronization.
