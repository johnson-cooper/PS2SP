---
name: dual-mode-guitar
slug: dual-mode-guitar
summary: >-
  Dual-mode guitar controller: a Kramer PS2 guitar rebuilt with a Raspberry Pi
  Pico 2 that works as a USB XInput guitar on PC or as a native PlayStation 2
  guitar.
categories:
  - hardware
tags:
  - auto-discovered
  - pending-promoted
  - released-active
features: []
authors: []
license: GPL-3.0
homepage: null
source:
  provider: github
  repository: friedeas/dual-mode-guitar
  repositoryId: '1499902628'
  url: 'https://github.com/friedeas/dual-mode-guitar'
repository:
  archived: false
  defaultBranch: main
  stars: 0
  forks: 0
  lastCommit: '2026-12-17T00:22:55Z'
latestRelease:
  tag: v1.0.0
  name: v1.0.0 – First release (Raspberry Pi Pico 2)
  publishedAt: '2026-12-16T23:57:47Z'
  url: 'https://github.com/friedeas/dual-mode-guitar/releases/tag/v1.0.0'
activity:
  lastChecked: '2026-12-17T02:49:59.228Z'
  lastSynchronized: '2026-12-17T09:51:26.259Z'
automation:
  sync: true
  github:
    repoEtag: W/"020fbe5037dbebc664e194ca244e78b8d19b3ba399ce6448e8ac2e429b7b412b"
    releasesEtag: W/"42eabd2bf2a66e0ae8528e3c20286b5846f1d308876aeee50f9897cc1703b0a1"
discovery:
  method: 'pending-promotion:incremental:ps2 in:name,description'
  confidence: 85
  evidence:
    - repository description explicitly identifies PS2
    - README explicitly mentions PlayStation 2
    - published GitHub release present
  maturity: released-active
verified: false
featured: false
hidden: false
---
Automatically promoted from PS2SP's discovery review queue because it met the public catalog threshold. This entry is not yet human-verified; upstream repository and release metadata will continue to synchronize automatically.
