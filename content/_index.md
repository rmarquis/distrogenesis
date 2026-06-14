+++
description = "Introduction and criteria for selecting the distributions that shaped the Linux ecosystem."
+++

Welcome to **Distrogenesis**, a guide to the Linux distributions that have shaped the open-source operating system landscape. Rather than chasing every derivative or flavor-of-the-month, this site focuses on the *foundational* distributions: the roots from which whole lineages, philosophies, and communities grew.

For each distribution, you will find its **history**, **philosophy**, **development process**, and **release model** explained and illustrated with simple, consistent diagrams.

## What Makes a Foundational Distribution?

<div class="alert">
  <i data-lucide="info" class="inline-icon"></i>
  A distribution is included if it meets the four core criteria, or if it qualifies as a major hard fork with independent infrastructure and massive downstream influence.
</div>

| Criterion | Description |
|-----------|-------------|
| <i data-lucide="git-branch" class="inline-icon"></i> **Independent Origin** | Created from scratch, or evolved into a fully independent project with its own package manager, build system, and release engineering. It is no longer a derivative dependent on a parent distro. |
| <i data-lucide="puzzle" class="inline-icon"></i> **Unique Ecosystem** | Built distinct, integrated system-management tools—especially a recognizable package manager and build system—and cultivated a clear community identity around them. |
| <i data-lucide="trending-up" class="inline-icon"></i> **Systemic Influence** | Significantly shaped the wider Linux ecosystem through technology, philosophy, or development models that others adopted. A large, active downstream tree is strong evidence of influence. |
| <i data-lucide="landmark" class="inline-icon"></i> **Sustainable Governance** | Maintained as a complete, general-purpose operating system by a viable community, company, or foundation for a decade or more of active development. |
| <i data-lucide="git-fork" class="inline-icon"></i> **Major Hard Fork Exception** | A derivative that established its own independent infrastructure, governance, and downstream empire. It must demonstrate systemic influence and sustainable governance comparable to independent foundations. |
| <i data-lucide="award" class="inline-icon"></i> **Honorable Mention** | A project that is not a traditional general-purpose distribution but made exceptional contributions through specialization, education, or paradigm innovation. |

### Notes on the Framework

- <i data-lucide="shield" class="inline-icon"></i> **Independent foundations** are not required to be dependency-free from upstream Linux sources; they are required to be independent from another *distribution's* packaging, release engineering, and governance.
- <i data-lucide="git-fork" class="inline-icon"></i> **Major hard forks** such as Ubuntu are deliberately included because excluding them would make the map feel wrong to anyone using Linux. They are labeled clearly as derivative in origin but independent in practice.
- <i data-lucide="briefcase" class="inline-icon"></i> **Enterprise branches** like RHEL and SUSE Linux Enterprise are the commercial, stabilized products of their community upstreams (Fedora and openSUSE). They are listed separately because they have distinct governance, support models, and market roles.

## Distributions

<div class="distro-grid">
  <a class="distro-card" href="slackware/">
    <div class="distro-logo"><img src="logos/slackware.svg" alt="Slackware logo"></div>
    <div class="distro-name">Slackware</div>
    <div class="distro-tag">Oldest living; SUSE's origin</div>
    <span class="distro-category">Independent Foundation</span>
  </a>
  <a class="distro-card" href="debian/">
    <div class="distro-logo"><img src="logos/debian.svg" alt="Debian logo"></div>
    <div class="distro-name">Debian</div>
    <div class="distro-tag">Community-driven .deb and APT</div>
    <span class="distro-category">Independent Foundation</span>
  </a>
  <a class="distro-card" href="fedora/">
    <div class="distro-logo"><img src="logos/fedora.svg" alt="Fedora logo"></div>
    <div class="distro-name">Fedora</div>
    <div class="distro-tag">Community upstream and innovation platform</div>
    <span class="distro-category">Independent Foundation</span>
  </a>
  <a class="distro-card" href="arch/">
    <div class="distro-logo"><img src="logos/arch.svg" alt="Arch Linux logo"></div>
    <div class="distro-name">Arch Linux</div>
    <div class="distro-tag">Rolling-release DIY philosophy</div>
    <span class="distro-category">Independent Foundation</span>
  </a>
  <a class="distro-card" href="opensuse/">
    <div class="distro-logo"><img src="logos/opensuse.svg" alt="openSUSE logo"></div>
    <div class="distro-name">openSUSE</div>
    <div class="distro-tag">Community distribution and openQA</div>
    <span class="distro-category">Independent Foundation</span>
  </a>
  <a class="distro-card" href="gentoo/">
    <div class="distro-logo"><img src="logos/gentoo.svg" alt="Gentoo logo"></div>
    <div class="distro-name">Gentoo</div>
    <div class="distro-tag">Source-based optimization</div>
    <span class="distro-category">Independent Foundation</span>
  </a>
  <a class="distro-card" href="alpine/">
    <div class="distro-logo"><img src="logos/alpine.svg" alt="Alpine Linux logo"></div>
    <div class="distro-name">Alpine Linux</div>
    <div class="distro-tag">Security-oriented, container-native</div>
    <span class="distro-category">Independent Foundation</span>
  </a>
  <a class="distro-card" href="nixos/">
    <div class="distro-logo"><img src="logos/nixos.svg" alt="NixOS logo"></div>
    <div class="distro-name">NixOS</div>
    <div class="distro-tag">Declarative, reproducible systems</div>
    <span class="distro-category">Independent Foundation</span>
  </a>
  <a class="distro-card" href="rhel/">
    <div class="distro-logo"><img src="logos/redhat.svg" alt="Red Hat logo"></div>
    <div class="distro-name">Red Hat Enterprise Linux</div>
    <div class="distro-tag">Enterprise product of the Fedora line</div>
    <span class="distro-category">Enterprise Branch</span>
  </a>
  <a class="distro-card" href="suse/">
    <div class="distro-logo"><img src="logos/suse.svg" alt="SUSE logo"></div>
    <div class="distro-name">SUSE Linux Enterprise</div>
    <div class="distro-tag">Enterprise product of the openSUSE line</div>
    <span class="distro-category">Enterprise Branch</span>
  </a>
  <a class="distro-card" href="ubuntu/">
    <div class="distro-logo"><img src="logos/ubuntu.svg" alt="Ubuntu logo"></div>
    <div class="distro-name">Ubuntu</div>
    <div class="distro-tag">Debian origin; independent empire</div>
    <span class="distro-category">Major Hard Fork</span>
  </a>
  <a class="distro-card" href="linux-from-scratch/">
    <div class="distro-logo"><img src="logos/linux-from-scratch.svg" alt="Linux From Scratch logo"></div>
    <div class="distro-name">Linux From Scratch</div>
    <div class="distro-tag">Build Linux from source</div>
    <span class="distro-category">Honorable Mention</span>
  </a>
</div>

## Categories

### <i data-lucide="landmark" class="inline-icon"></i> Independent Foundations
Distributions that meet the four core criteria: Slackware, Debian, Fedora, Arch Linux, openSUSE, Gentoo, Alpine Linux, NixOS.

### <i data-lucide="briefcase" class="inline-icon"></i> Enterprise Branches
Commercial, stabilized products derived from community upstreams: Red Hat Enterprise Linux, SUSE Linux Enterprise.

### <i data-lucide="git-fork" class="inline-icon"></i> Major Hard Forks
Derivatives that established independent infrastructure, governance, and a massive downstream tree: Ubuntu.

### <i data-lucide="award" class="inline-icon"></i> Honorable Mentions
Projects that are not traditional general-purpose distributions but made exceptional contributions to the ecosystem: Linux From Scratch.

## References

- For a visual map of Linux distribution relationships and timelines, see the excellent [Linux Timeline project](https://github.com/FabioLolix/LinuxTimeline) by FabioLolix.
