+++
title = "What makes a foundational distribution?"
description = "The criteria used to choose the distributions in this guide, the categories they fall into, and the near misses."
[extra]
reviewed = 2026-12-19
+++

Most distributions start from an existing one and change the desktop, the defaults, or the audience. They still rely on its packages and releases, and so inherit most of its development model. This guide leaves them out.

<div class="alert">
  
  To be included, a distribution must meet the four core criteria, or be a major [hard fork](@/glossary.md#fork) with its own infrastructure and wide downstream influence. We made room for the enterprise branches of two foundations and for one honorable mention.
</div>

<div class="criteria-table">

| Criterion | Description |
|-----------|-------------|
| **Independent Origin** | It was created from scratch or no longer depends on its parent distribution. It has its own [package manager](@/glossary.md#package-manager), build system, and release engineering. |
| **Unique Ecosystem** | It built its own tools for managing a system, above all a recognizable package manager and build system, and its community identifies with them. |
| **Systemic Influence** | Others adopted its technology, philosophy, or development model, and that changed Linux as a whole. A large, active [downstream tree](@/glossary.md#upstream-and-downstream) is strong evidence. |
| **Sustainable Governance** | A viable community, company, or foundation has actively developed it as a complete, general-purpose operating system for a decade or more. |
| **Major Hard Fork Exception** | It began as a derivative but established its own infrastructure, governance, and large downstream tree. Its influence and governance must be comparable to those of the independent foundations. |
| **Honorable Mention** | It falls outside the traditional general-purpose distributions, but it contributed something of its own: a specialty, a way to learn, or a new paradigm. |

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
{{ <distro_link slug="alpine" name="Alpine Linux" /> }}
{{ <distro_link slug="nixos" name="NixOS" /> }}
</div>

These meet the four core criteria. They use upstream Linux sources like everyone else, but they don't depend on another *distribution's* packaging, release engineering, or governance.

### Enterprise Branches

<div class="distro-links">
{{ <distro_link slug="suse" name="SUSE Linux Enterprise" /> }}
{{ <distro_link slug="rhel" name="Red Hat Enterprise Linux" logo="redhat" /> }}
</div>

These are the commercial products stabilized from two community projects, openSUSE and Fedora. They get their own pages because their governance, support, and role in the market are different.

### Major Hard Forks

<div class="distro-links">
{{ <distro_link slug="ubuntu" name="Ubuntu" /> }}
</div>

Ubuntu began as a derivative of Debian. It now has its own infrastructure and governance, and a large downstream tree. Enterprises use its LTS releases too, but those are Ubuntu itself, so there is no separate enterprise branch to list.

### Honorable Mentions

<div class="distro-links">
{{ <distro_link slug="linux-from-scratch" name="Linux From Scratch" /> }}
</div>

This one is a book. We include it because it teaches how a Linux system works.

## Near Misses
We considered these four and left them out, for the reasons given.

<div class="distro-grid near-miss">
  <div class="distro-card">
    <div class="distro-name">Mageia</div>
    <div class="distro-tag">Continues Mandrake, run by its community</div>
    <span class="distro-category">The influence was Mandrake’s</span>
  </div>
  <div class="distro-card">
    <div class="distro-name">CRUX</div>
    <div class="distro-tag">A minimal system that inspired Arch</div>
    <span class="distro-category">Best known today through Arch</span>
  </div>
  <div class="distro-card">
    <div class="distro-name">Void Linux</div>
    <div class="distro-tag">A rolling distribution written from scratch</div>
    <span class="distro-category">Few others have built on it</span>
  </div>
  <div class="distro-card">
    <div class="distro-name">Guix System</div>
    <div class="distro-tag">Nix’s ideas in Scheme, with only free software</div>
    <span class="distro-category">NixOS already covers the idea</span>
  </div>
</div>
