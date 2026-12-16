---
name: ee-gcc
slug: ee-gcc-joseph-digiovanni
summary: >-
  GCC for the PlayStation 2 Emotion Engine (MIPS R5900): the 2.9-ee-991111b and
  2.9-ee-991111-01 compilers and GCC 2.95.3 SN BUILD 1.14 and 1.36
categories:
  - sdks
  - development
tags:
  - fork
  - auto-discovered
features: []
authors: []
license: GPL-2.0
homepage: 'https://gcc.gnu.org/'
source:
  provider: github
  repository: Joseph-DiGiovanni/ee-gcc
  repositoryId: '1498431240'
repository:
  archived: false
  defaultBranch: readme
  stars: 0
  forks: 0
  lastCommit: '2026-12-16T02:50:49Z'
latestRelease:
  tag: null
  name: null
  publishedAt: null
  url: null
activity:
  lastSynchronized: '2026-12-16T12:53:56.132Z'
automation:
  sync: true
discovery:
  method: 'incremental:topic:ps2'
  confidence: 100
  evidence:
    - PS2-specific topic
    - repository description explicitly identifies PS2
    - GitHub fork of another repository
  maturity: active-unreleased
verified: false
featured: false
hidden: false
relationships:
  forkOf: gnutools/gcc
  source: gnutools/gcc
---

Automatically discovered by PS2SP. Relevance evidence is recorded in frontmatter; human curation can expand this entry without disabling automated repository metadata synchronization.
