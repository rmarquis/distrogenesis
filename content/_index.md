+++
description = "A guide to the Linux distributions that shaped the ecosystem, and the criteria used to choose them."
+++

Welcome to **Distrogenesis**, a guide to the Linux distributions that shaped the open-source world. This site does not chase every derivative or flavor of the month. It focuses on the *foundational* distributions: the roots from which whole lineages, philosophies, and communities grew.

Every page follows the same outline, so you can compare distributions point by point: how changes reach users (the **development model**), who decides (**governance**), how releases are tested (**quality assurance**), where the project came from (**history**), and a character who captures its **personality**. The [comparison page](compare/) sets all the development models side by side.

{{ <schematic /> }}

## What Makes a Foundational Distribution?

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

### Notes on the Framework

- **Independent foundations** may depend on upstream Linux sources. What they may not depend on is another *distribution's* packaging, release engineering, or governance.
- **Major hard forks** such as Ubuntu are included deliberately: without them, the map would feel wrong to anyone who uses Linux. We label them clearly as derivative in origin but independent in practice.
- **Enterprise branches** such as RHEL and SUSE Linux Enterprise are the commercial, stabilized products of community upstreams (Fedora and openSUSE). We list them separately because they have their own governance, support models, and market roles.

## Distributions

<div class="distro-grid">
  <a class="distro-card" href="slackware/">
    <div class="distro-logo"><img src="logos/slackware.svg" alt="Slackware logo"></div>
    <div class="distro-name">Slackware</div>
    <div class="distro-tag">The oldest survivor, curated by one person</div>
    <span class="distro-category">Independent Foundation</span>
  </a>
  <a class="distro-card" href="debian/">
    <div class="distro-logo"><img src="logos/debian.svg" alt="Debian logo"></div>
    <div class="distro-name">Debian</div>
    <div class="distro-tag">Volunteer-run; releases when it’s ready</div>
    <span class="distro-category">Independent Foundation</span>
  </a>
  <a class="distro-card" href="fedora/">
    <div class="distro-logo"><img src="logos/fedora.svg" alt="Fedora logo"></div>
    <div class="distro-name">Fedora</div>
    <div class="distro-tag">Fast-moving upstream of RHEL</div>
    <span class="distro-category">Independent Foundation</span>
  </a>
  <a class="distro-card" href="arch/">
    <div class="distro-logo"><img src="logos/arch.svg" alt="Arch Linux logo"></div>
    <div class="distro-name">Arch Linux</div>
    <div class="distro-tag">Simple, rolling, do-it-yourself</div>
    <span class="distro-category">Independent Foundation</span>
  </a>
  <a class="distro-card" href="opensuse/">
    <div class="distro-logo"><img src="logos/opensuse.svg" alt="openSUSE logo"></div>
    <div class="distro-name">openSUSE</div>
    <div class="distro-tag">Rolling Tumbleweed, stable Leap</div>
    <span class="distro-category">Independent Foundation</span>
  </a>
  <a class="distro-card" href="gentoo/">
    <div class="distro-logo"><img src="logos/gentoo.svg" alt="Gentoo logo"></div>
    <div class="distro-name">Gentoo</div>
    <div class="distro-tag">Compiled from source, tuned by hand</div>
    <span class="distro-category">Independent Foundation</span>
  </a>
  <a class="distro-card" href="alpine/">
    <div class="distro-logo"><img src="logos/alpine.svg" alt="Alpine Linux logo"></div>
    <div class="distro-name">Alpine Linux</div>
    <div class="distro-tag">Tiny and secure; the container default</div>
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
    <div class="distro-tag">Fedora, stabilized for ten years</div>
    <span class="distro-category">Enterprise Branch</span>
  </a>
  <a class="distro-card" href="suse/">
    <div class="distro-logo"><img src="logos/suse.svg" alt="SUSE logo"></div>
    <div class="distro-name">SUSE Linux Enterprise</div>
    <div class="distro-tag">openSUSE’s base, certified and supported</div>
    <span class="distro-category">Enterprise Branch</span>
  </a>
  <a class="distro-card" href="ubuntu/">
    <div class="distro-logo"><img src="logos/ubuntu.svg" alt="Ubuntu logo"></div>
    <div class="distro-name">Ubuntu</div>
    <div class="distro-tag">Debian, made friendly and on schedule</div>
    <span class="distro-category">Major Hard Fork</span>
  </a>
  <a class="distro-card" href="linux-from-scratch/">
    <div class="distro-logo"><img src="logos/linux-from-scratch.svg" alt="Linux From Scratch logo"></div>
    <div class="distro-name">Linux From Scratch</div>
    <div class="distro-tag">A book: build your own Linux</div>
    <span class="distro-category">Honorable Mention</span>
  </a>
</div>

## Categories

### Independent Foundations
Distributions that meet the four core criteria: Slackware, Debian, Fedora, Arch Linux, openSUSE, Gentoo, Alpine Linux, NixOS.

### Enterprise Branches
Commercial, stabilized products built from community upstreams: Red Hat Enterprise Linux, SUSE Linux Enterprise.

### Major Hard Forks
Derivatives that established their own infrastructure, governance, and massive downstream tree: Ubuntu.

### Honorable Mentions
Projects that are not traditional general-purpose distributions but made exceptional contributions to the ecosystem: Linux From Scratch.

## Near Misses
Distributions that came close but did not make the cut, and why.

<div class="distro-grid near-miss">
  <div class="distro-card">
    <div class="distro-name">Void Linux</div>
    <div class="distro-tag">Independent, rolling, built from scratch</div>
    <span class="distro-category">Little influence beyond itself</span>
  </div>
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
    <div class="distro-name">Guix System</div>
    <div class="distro-tag">Nix’s idea, all free software, in Scheme</div>
    <span class="distro-category">Paradigm already covered by NixOS</span>
  </div>
</div>

## References

- FabioLolix's excellent [Linux Timeline project](https://github.com/FabioLolix/LinuxTimeline) maps the relationships and timelines of Linux distributions.
