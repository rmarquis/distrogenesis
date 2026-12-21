+++
title = "NixOS"
description = "A distribution you configure in one file, from which Nix builds the whole system."
[extra]
logo = "nixos.svg"
logo_alt = "NixOS logo"
website = "https://www.nixos.org"
motto = "Impurity is the root of all system administration evil."
first_release = "2006 as a prototype; stable since 2013"
model = "Point release, from rolling unstable"
cadence = "Every 6 months (YY.05, YY.11)"
support = "~7 months per release"
security = "Package maintainers, with a small security team"
limits = "Upgrade within a month of the next release."
coverage = [
  { what = "All packages", time = "7 months", solid = 0.58 },
]
tracker = { name = "Tracker", url = "https://tracker.security.nixos.org/" }
reviewed = 2026-12-21
+++

## Overview

NixOS is [declarative](@/glossary.md#declarative): you describe the system in a configuration file, with its packages, services, and users. Nix then builds the system from that description. Every package lives in its own directory, named by a hash of all its inputs, so versions never overwrite each other. If a change goes wrong, you pick the previous version from the boot menu.

The Nix [package manager](@/glossary.md#package-manager) came first. Eelco Dolstra designed it during his PhD research at Utrecht University.

## Development model

{% set model = load_data(path="data/models/nixos.toml") %}
{{ <model m={model} /> }}
{{ <model_legend m={model} /> }}

All packages and system modules live in one large git repository, **nixpkgs**, where contributors open pull requests. Changes that rebuild many packages go through a separate staging branch first. The Hydra build farm builds master continuously, and the **nixos-unstable** channel moves forward only when its tests pass.

Every May and November, the project creates a [**stable branch**](@/glossary.md#branch). It gets security and bug fixes for about seven months, so you have a month to upgrade once the next release is out.

## Governance

An elected Steering Committee has led the project since 2024, under a community constitution. The NixOS Foundation, a Dutch non-profit, handles funding and infrastructure. Larger changes go through a public RFC process.

## Quality assurance

Hydra runs NixOS integration tests in virtual machines, and a channel cannot advance if they fail. Builds are cut off from the network and the rest of the system. As a result, many of them are [bit-for-bit reproducible](@/glossary.md#reproducible-build).

## Security maintenance

Maintainers fix a package in unstable first, then [backport](@/glossary.md#backport) the change to the stable branch, either as a patch or as a minor new version. A small security team handles reports and coordinates. A package with known, unfixed vulnerabilities can be marked insecure, and Nix then refuses to install it unless you explicitly allow it.

Updates reach you through a channel, which only advances once its builds and tests pass. The fixes stop about a month after the next release.

## History

Nix began as research into reliable software deployment. A student then applied the same ideas to a whole operating system, and that became NixOS.

<div class="timeline">
  <div class="timeline-item"><span class="timeline-year">2003</span> Eelco Dolstra starts the Nix project at Utrecht University.</div>
  <div class="timeline-item"><span class="timeline-year">2006</span> Dolstra's thesis published; Armijn Hemel builds the first NixOS.</div>
  <div class="timeline-item"><span class="timeline-year">2013</span> First stable release, NixOS 13.10.</div>
  <div class="timeline-item"><span class="timeline-year">2015</span> NixOS Foundation established.</div>
  <div class="timeline-item"><span class="timeline-year">2021</span> Nix 2.4 introduces flakes as an experimental feature.</div>
  <div class="timeline-item"><span class="timeline-year">2024</span> Community constitution and first elected Steering Committee.</div>
</div>

## Lineage

- **Comes from:** no other distribution; it grew out of the Nix package manager.
- **Led to:** Guix System, which borrowed its ideas rather than its packages.

## Compared with

- **[Gentoo](@/gentoo.md):** Gentoo's recipes let you tune each build. NixOS isolates its builds to make them repeatable, and you usually download the cached result.
- **[Arch](@/arch.md):** nixos-unstable is as current as Arch. The difference shows when an update breaks something, because NixOS lets you go back to the system you had before.
- **[Alpine](@/alpine.md):** New releases arrive every six months on either one. Alpine supports its main packages for two years; NixOS gives you about seven months, so you can't skip a release.

## Personality

{{ <character slug="nixos" /> }}

<details class="prompt"><summary>Image prompt</summary>

```text
A 34-year-old East Asian woman with a heart-shaped face and smooth porcelain skin, long straight black hair pulled into a severe low ponytail with a few escaped wisps at the temples, deep obsidian-brown eyes narrowed in focused concentration behind thin gunmetal titanium hexagonal geometric glasses with anti-reflective blue coating, thin sharp eyebrows, pale lips pressed into a precise line, a faint scar on her left knuckle, wearing a structured deep navy wool-blend blazer with crisp tailored shoulders over a bone-white cotton poplin mandarin-collar shirt fastened to the top button, tailored charcoal wool trousers with a clean crease breaking above black matte leather ankle boots with a low stacked heel, a simple brushed silver band on her right middle finger, standing in a home office with floor-to-ceiling whiteboards covered in colorful abstract mathematical notation and system architecture diagrams in blue crimson black and green dry-erase ink, a solid pale ash wood desk with a dual-monitor workstation displaying code, a ceramic cup in solid matte NixOS blue (#5277C3) with no markings on a cork coaster beside a small succulent, cool 5000K overhead panel lighting mixed with warm amber desk lamp glow, blinds drawn against night outside creating a submarine-like focused atmosphere, she holds a marker like a conductor's baton mid-gesture at the whiteboard, cartoonish but realistic digital illustration style, professional character design, clean lines, soft shading, NixOS blue (#5277C3) and deep navy and white color palette with accents of crimson and amber, cool blue-white and warm amber lighting contrast, intense scholarly precision mood
```

</details>

## Sources

Official documentation:

- [How Nix works](https://nixos.org/guides/how-nix-works/)
- [NixOS manual](https://nixos.org/manual/nixos/stable/)
- [Channel branches](https://wiki.nixos.org/wiki/Channel_branches)
- [Community and governance](https://nixos.org/community/)
- [Testing in virtual machines](https://nix.dev/tutorials/nixos/integration-testing-using-virtual-machines.html)
- [Reproducible builds](https://reproducible.nixos.org/)
- [Research](https://nixos.org/research/)
- [NixOS 13.10 announcement](https://nixos.org/blog/announcements/2013/nixos-1310/)
- [Security team](https://nixos.org/community/teams/security/)
- [Contributing and backports](https://github.com/NixOS/nixpkgs/blob/master/CONTRIBUTING.md)
- [Security tracker](https://tracker.security.nixos.org/)
