---
name: TrackCard
slug: trackcard-ps2
summary: >-
  Your PS2 as a CD transport, your memory card as its display. Audio CD player
  designed for bit-perfect 44.1 kHz optical output.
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
  lastCommit: '2026-12-26T13:58:33Z'
latestRelease:
  tag: v0.9.61-beta
  name: TrackCard 0.9.61 beta
  publishedAt: '2026-12-25T20:18:18Z'
  url: 'https://github.com/classiphil/trackcard-ps2/releases/tag/v0.9.61-beta'
activity:
  lastChecked: '2026-12-25T21:47:00Z'
  lastSynchronized: '2026-12-29T01:57:33.992Z'
automation:
  sync: true
  github:
    repoEtag: W/"8ef37c872940cadcceaea1a68e0a932d632f8708efec7d46feee74ed5e06210c"
    releasesEtag: W/"877f3a5cac2b470de38662115ed0d02b3e0748b1d0491b7ebb90d4a87bb4352a"
discovery:
  method: curated
  confidence: 100
verified: true
featured: false
hidden: false
---
TrackCard is a PlayStation 2 homebrew audio CD (CD-DA) player (`TRACKCARD.ELF`) that displays track number and selectable time (elapsed, track remaining, or CD remaining) on the screen of a PSxMemCard Gen2 so audio CDs can be played with the TV turned off. It also works without the memory card using its on-screen TV interface (English and German, PAL and NTSC).

The player routes the CD chip's 44.1 kHz digital audio signal directly to the S/PDIF optical output without resampling, with optional 48 kHz resampled analog output. Memory card display support uses an unofficial MMCE protocol command (`0x70`) through a patched `mmceman.irx` and a modified `sd2psXtd` 1.5.2 firmware (`sd2psx_1.5.2-display.uf2`) included in the release. Version 0.9.2 and newer require the updated card firmware included in the release; firmware from 0.9.0 and 0.9.1 does not work with them.

TrackCard's application code is MIT-licensed and the `sd2psXtd` firmware patch is GPL-3.0. Beta releases (0.9.2 and newer) have been tested on two consoles (`SCPH-50004` with `GH-023`, and `SCPH-90004`), and most of the codebase was developed with AI assistance as noted in the upstream README.
