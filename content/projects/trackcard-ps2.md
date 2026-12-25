---
name: TrackCard
slug: trackcard-ps2
summary: >-
  Homebrew audio CD player for PlayStation 2 with bit-direct 44.1 kHz optical
  output and live track and time readout on a PSxMemCard Gen2 display.
categories:
  - media
  - hardware
tags:
  - homebrew
  - audio-cd
  - cd-player
  - cd-da
  - optical-output
  - spdif
  - 44.1-khz
  - psxmemcard-gen2
  - sd2psxtd
  - mmce
  - memory-card
features:
  - optical-disc
  - mmce
  - memory-card
authors:
  - classiphil
license: MIT
homepage: null
source:
  provider: github
  repository: classiphil/trackcard-ps2
  repositoryId: '1510673580'
  url: null
repository:
  archived: false
  defaultBranch: main
  stars: 0
  forks: 0
  lastCommit: '2026-12-25T00:06:52Z'
latestRelease:
  tag: v0.9.0-beta
  name: TrackCard 0.9.0 beta
  publishedAt: '2026-12-24T22:18:21Z'
  url: 'https://github.com/classiphil/trackcard-ps2/releases/tag/v0.9.0-beta'
activity:
  lastChecked: '2026-12-24T23:39:24Z'
  lastSynchronized: '2026-12-24T23:16:00.121Z'
automation:
  sync: true
discovery:
  method: curated
  confidence: 100
verified: true
featured: false
hidden: false
---
TrackCard is a PlayStation 2 homebrew audio CD (CD-DA) player (`TRACKCARD.ELF`) that displays track number and selectable time (elapsed, track remaining, or CD remaining) on the screen of a PSxMemCard Gen2 so audio CDs can be played with the TV turned off. It also works without the memory card using its on-screen TV interface (English and German, PAL and NTSC).

The player routes the CD chip's 44.1 kHz digital audio signal directly to the S/PDIF optical output without resampling, with optional 48 kHz resampled analog output. Memory card display support uses an unofficial MMCE protocol command (`0x70`) through a patched `mmceman.irx` and a modified `sd2psXtd` 1.5.2 firmware included in the release.

TrackCard's application code is MIT-licensed and the `sd2psXtd` firmware patch is GPL-3.0. Version 0.9.0 beta has so far been tested on a single console (`SCPH-50004`, `GH-023`), and most of the codebase was developed with AI assistance as noted in the upstream README.
