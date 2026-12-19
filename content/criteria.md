+++
title = "What makes a foundational distribution?"
description = "The criteria used to choose the distributions in this guide, the categories they fall into, and the near misses."
+++

<div class="alert">
  
  We include a distribution if it meets the four core criteria, or if it is a major hard fork with independent infrastructure and massive downstream influence.
</div>

| Criterion | Description |
|-----------|-------------|
| **Independent Origin** | It was created from scratch, or has become fully independent of its parent distribution, with its own package manager, build system, and release engineering. |
| **Unique Ecosystem** | It built its own integrated tools for managing a system, above all a recognizable package manager and build system, and its community identifies with them. |
| **Systemic Influence** | Others adopted its technology, philosophy, or development model, and the wider Linux ecosystem changed as a result. A large, active downstream tree is strong evidence. |
| **Sustainable Governance** | A viable community, company, or foundation has actively developed it as a complete, general-purpose operating system for a decade or more. |
| **Major Hard Fork Exception** | It began as a derivative but established its own infrastructure, governance, and downstream empire. Its influence and governance must be comparable to those of the independent foundations. |
| **Honorable Mention** | It is not a traditional general-purpose distribution, but it made an exceptional contribution through specialization, education, or a new paradigm. |

## Notes on the criteria

- **Independent foundations** may depend on upstream Linux sources. What they may not depend on is another *distribution's* packaging, release engineering, or governance.
- **Major hard forks** such as Ubuntu are included deliberately: without them, the map would feel wrong to anyone who uses Linux. We label them clearly as derivative in origin but independent in practice.
- **Enterprise branches** such as RHEL and SUSE Linux Enterprise are the commercial, stabilized products of community upstreams (Fedora and openSUSE). We list them separately because they have their own governance, support models, and market roles.

## Categories

### Independent Foundations
Distributions that meet the four core criteria: Slackware, Debian, openSUSE, Fedora, Gentoo, Arch Linux, NixOS, Alpine Linux.

### Enterprise Branches
Commercial, stabilized products built from community upstreams: SUSE Linux Enterprise, Red Hat Enterprise Linux.

### Major Hard Forks
Derivatives that established their own infrastructure, governance, and massive downstream tree: Ubuntu.

### Honorable Mentions
Projects that are not traditional general-purpose distributions but made exceptional contributions to the ecosystem: Linux From Scratch.

## Near Misses
Distributions that came close but did not make the cut, and why.

<div class="distro-grid near-miss">
  <div class="distro-card">
    <div class="distro-name">Mageia</div>
    <div class="distro-tag">Mandrake’s heir, run by its community</div>
    <span class="distro-category">Mandrake’s influence, not its own</span>
  </div>
  <div class="distro-card">
    <div class="distro-name">CRUX</div>
    <div class="distro-tag">Minimal ports tree; Arch’s ancestor</div>
    <span class="distro-category">Its legacy lives on through Arch</span>
  </div>
  <div class="distro-card">
    <div class="distro-name">Void Linux</div>
    <div class="distro-tag">Independent, rolling, built from scratch</div>
    <span class="distro-category">Little influence beyond itself</span>
  </div>
  <div class="distro-card">
    <div class="distro-name">Guix System</div>
    <div class="distro-tag">Nix’s idea, all free software, in Scheme</div>
    <span class="distro-category">Paradigm already covered by NixOS</span>
  </div>
</div>
