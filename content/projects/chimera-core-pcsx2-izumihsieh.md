---
name: chimera-core-pcsx2
slug: chimera-core-pcsx2-izumihsieh
summary: PCSX2 as a Chimera waterbox core (PlayStation 2)
categories:
  - emulators
tags:
  - auto-discovered
  - pending-promoted
  - released-active
  - fork
features: []
authors: []
license: null
homepage: null
source:
  provider: github
  repository: IzumiHsieh/chimera-core-pcsx2
  repositoryId: '1446411995'
repository:
  archived: false
  defaultBranch: main
  stars: 0
  forks: 0
  lastCommit: '2026-11-26T05:37:31Z'
latestRelease:
  tag: dotr-v1
  name: DotR TAS v1 core
  publishedAt: '2026-11-26T05:37:31Z'
  url: 'https://github.com/IzumiHsieh/chimera-core-pcsx2/releases/tag/dotr-v1'
activity:
  lastSynchronized: '2026-12-15T05:08:09.685Z'
automation:
  sync: true
  github:
    repoEtag: W/"6f71f342c9018a21749211f3ea6551e68786b827ba0cdfd58f8b95aa2461c086"
    releasesEtag: W/"ca02a0d1e98017b4d63518fba53157a8503c4a6f942539b06eb10c0b3d14b697"
discovery:
  method: 'incremental:"PlayStation 2" in:name,description,readme'
  confidence: 100
  evidence:
    - repository description explicitly identifies PS2
    - README explicitly mentions PlayStation 2
    - GitHub fork of another repository
    - >-
      fork lineage traces to indexed PS2 project:
      ToolAssisted-run/chimera-core-pcsx2
  maturity: active-unreleased
verified: false
featured: false
hidden: false
relationships:
  forkOf: ToolAssisted-run/chimera-core-pcsx2
  source: ToolAssisted-run/chimera-core-pcsx2
---
Automatically discovered by PS2SP. Relevance evidence is recorded in frontmatter; human curation can expand this entry without disabling automated repository metadata synchronization.
