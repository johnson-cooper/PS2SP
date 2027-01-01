---
name: ps2-manager
slug: ps2-manager-etiechar
summary: >-
  Samba server tuned for the PlayStation 2 and Open PS2 Loader, in one Docker
  container with its own LAN IP, plus a web UI to manage your ISO library:
  hardlink games onto the console without copying, cover art, duplicate finder,
  uploads, PIN-protected settings, optional HTTPS, 15 languages. amd64 + arm64.
categories:
  - loaders
  - networking
  - libraries
  - development
tags:
  - auto-discovered
features: []
authors: []
license: MIT
homepage: null
source:
  provider: github
  repository: etiechar/ps2-manager
  repositoryId: '1520214405'
repository:
  archived: false
  defaultBranch: main
  stars: 0
  forks: 0
  lastCommit: '2027-01-01T06:11:37Z'
latestRelease:
  tag: v1.0.0
  name: v1.0.0
  publishedAt: '2027-01-01T05:46:29Z'
  url: 'https://github.com/etiechar/ps2-manager/releases/tag/v1.0.0'
activity:
  lastSynchronized: '2027-01-01T10:15:03.011Z'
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
  maturity: released-active
verified: false
featured: false
hidden: false
---

Automatically discovered by PS2SP. Relevance evidence is recorded in frontmatter; human curation can expand this entry without disabling automated repository metadata synchronization.
