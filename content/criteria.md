+++
title = "What makes a foundational distribution?"
description = "The criteria used to choose the distributions in this guide, the categories they fall into, and the near misses."
[extra]
reviewed = 2026-12-19
+++

Most distributions adapt an existing one: they change the desktop, the defaults, or the audience, but rely on its packages and releases. They can be excellent, but their development model is largely inherited, so this guide does not cover them.

<div class="alert">
  
  We include a distribution if it meets the four core criteria, or if it is a major hard fork with independent infrastructure and wide downstream influence. We also include the enterprise branches of two foundations, and one honorable mention.
</div>

<div class="criteria-table">

| Criterion | Description |
|-----------|-------------|
| **Independent Origin** | It was created from scratch, or has become fully independent of its parent distribution, with its own package manager, build system, and release engineering. |
| **Unique Ecosystem** | It built its own integrated tools for managing a system, above all a recognizable package manager and build system, and its community identifies with them. |
| **Systemic Influence** | Others adopted its technology, philosophy, or development model, and the wider Linux ecosystem changed as a result. A large, active downstream tree is strong evidence. |
| **Sustainable Governance** | A viable community, company, or foundation has actively developed it as a complete, general-purpose operating system for a decade or more. |
| **Major Hard Fork Exception** | It began as a derivative but established its own infrastructure, governance, and large downstream tree. Its influence and governance must be comparable to those of the independent foundations. |
| **Honorable Mention** | It is not a traditional general-purpose distribution, but it made a distinctive contribution through specialization, education, or a new paradigm. |

</div>

## Categories

### Independent Foundations

<div class="distro-links">
{{ <distro_link slug="slackware" name="Slackware" /> }}
{{ <distro_link slug="debian" name="Debian" /> }}
{{ <distro_link slug="opensuse" name="openSUSE" /> }}
{{ <distro_link slug="fedora" name="Fedora" /> }}
{{ <distro_link slug="gentoo" name="Gentoo" /> }}
{{ <distro_link slug="arch" name="Arch Linux" /> }}
{{ <distro_link slug="nixos" name="NixOS" /> }}
{{ <distro_link slug="alpine" name="Alpine Linux" /> }}
</div>

They meet the four core criteria. They may depend on upstream Linux sources, but not on another *distribution's* packaging, release engineering, or governance.

### Enterprise Branches

<div class="distro-links">
{{ <distro_link slug="suse" name="SUSE Linux Enterprise" /> }}
{{ <distro_link slug="rhel" name="Red Hat Enterprise Linux" logo="redhat" /> }}
</div>

They are the commercial, stabilized products of community upstreams, openSUSE and Fedora. We list them separately because they have their own governance, support models, and market roles.

### Major Hard Forks

<div class="distro-links">
{{ <distro_link slug="ubuntu" name="Ubuntu" /> }}
</div>

It began as a derivative, but now has its own infrastructure, governance, and a large downstream tree. Its LTS releases serve enterprises too, but they are Ubuntu itself, not a separate product. We include it deliberately: without it, the map would feel incomplete.

### Honorable Mentions

<div class="distro-links">
{{ <distro_link slug="linux-from-scratch" name="Linux From Scratch" /> }}
</div>

It is not a traditional general-purpose distribution, but it made a distinctive contribution to the ecosystem.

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
