+++
title = "Arch Linux"
description = "A rolling distribution that installs almost nothing by default and leaves the rest to you."
[extra]
logo = "arch.svg"
logo_alt = "Arch Linux logo"
website = "https://www.archlinux.org"
motto = "Understand everything or understand nothing."
first_release = "2002"
model = "Rolling release"
cadence = "Continuous; monthly install image"
support = "Current packages only"
security = "Package maintainers, mostly as new versions"
limits = "Excludes the AUR."
coverage = [
  { what = "Official repositories", time = "while you update", rolling = true },
]
tracker = { name = "Tracker", url = "https://security.archlinux.org/" }
reviewed = 2026-12-21
+++

## Overview

Arch installs almost nothing by default. You choose the rest, and you are expected to understand what you have built. Judd Vinet founded it in 2002 as a [rolling](@/glossary.md#rolling-release), binary distribution that ships software close to how [upstream](@/glossary.md#upstream-and-downstream) releases it.

What you get for the effort is current software, a simple packaging format, and the Arch Wiki, which people read well beyond Arch.

## Development model

{% set model = load_data(path="data/models/arch.toml") %}
{{ <model m={model} /> }}
{{ <model_legend m={model} /> }}

Arch has no releases. When upstream publishes a new version, a maintainer packages it and puts it in the main repositories, usually within days. Core packages, and updates that could cause problems, go through a testing repository first. Large rebuilds, such as those for a new Python or toolchain, are prepared in a separate staging repository so that they land in one piece.

Packages are built from plain shell recipes (PKGBUILDs), and the user-run AUR uses the same format. When an update needs you to do something by hand, the Arch news feed says so.

## Governance

The staff elect a Project Leader to coordinate the project. Levente Polyak has held the role since 2020 and was re-elected in 2026. Volunteer developers and package maintainers look after the packages, and larger changes go through a public RFC process.

## Quality assurance

A core package leaves the testing repositories only after other maintainers or volunteer testers sign off on it. Beyond that, Arch counts on fixing bugs quickly once they are reported, and on you reading the news before you upgrade.

## Security maintenance

Most fixes arrive as new upstream versions, packaged by the maintainers. A volunteer security team tracks known vulnerabilities and publishes advisories for the official repositories. Only the current packages are maintained, so a system you don't update gets no fixes.

The AUR is outside all this. Its build scripts come from users, and it is up to you to read them before you install or update anything.

## History

Judd Vinet wanted a distribution as simple as CRUX but with a real [binary package manager](@/glossary.md#package-manager), so he wrote pacman.

<div class="timeline">
  <div class="timeline-item"><span class="timeline-year">2002</span> Arch Linux 0.1 "Homer" released.</div>
  <div class="timeline-item"><span class="timeline-year">2007</span> Aaron Griffin succeeds Judd Vinet as project lead.</div>
  <div class="timeline-item"><span class="timeline-year">2012</span> systemd becomes the default init system.</div>
  <div class="timeline-item"><span class="timeline-year">2017</span> 32-bit x86 support dropped.</div>
  <div class="timeline-item"><span class="timeline-year">2021</span> The guided <code>archinstall</code> script ships on the install image.</div>
  <div class="timeline-item"><span class="timeline-year">2024</span> Valve funds work on Arch's build service and infrastructure.</div>
</div>

## Lineage

- **Comes from:** no other distribution, though CRUX inspired its simplicity.
- **Led to:** SteamOS (Steam Deck), Manjaro, EndeavourOS, CachyOS.

## Compared with

- **[Debian](@/debian.md):** A new version can reach Arch within days. Debian stable may not have it for two years, but it won't change under you either.
- **[openSUSE Tumbleweed](@/opensuse.md):** Tumbleweed rolls too, with a safety net: openQA tests each snapshot as a whole before anyone gets it. Arch depends on its maintainers and users to catch problems.
- **[Gentoo](@/gentoo.md):** Choose Gentoo if you want to decide how your software is compiled. Arch gives you binaries, and building from source is optional.

## Personality

{{ <character slug="arch" /> }}

<details class="prompt"><summary>Image prompt</summary>

```text
A 26-year-old Asian man with sharp angular jaw and high cheekbones casting subtle shadows, meticulously styled black hair with subtle blue highlights swept back with matte clay pomade revealing precise part lines, intense dark brown eyes behind thin wire-frame titanium glasses with anti-reflective coating catching pale blue display light, pale complexion from nocturnal schedule, long slender fingers with clean cuticles, athletic lean build, wearing a fitted black merino wool t-shirt with abstract geometric panel in matte charcoal across the chest, black technical softshell with hidden seams and flush waterproof zippers, perfectly tailored raw denim jeans in near-black indigo with dry whiskering and honeycombing, minimalist black leather sneakers with matte rubber soles and no markings, sleek all-black waxed canvas messenger bag with hidden magnetic closures and matte black hardware, no text or logos, standing beside an industrial loft battlestation with three ultrawide monitors on gas-arm mounts, mechanical keyboard with navy-blue custom keycaps and coiled cable, black fabric cable sleeves, subtle RGB underglow shifting between deep blue and cyan, exposed red brick walls sealed with matte sealant, polished concrete floors, charcoal wool area rug with tonal geometric weave, floor-to-ceiling factory windows showing nighttime cityscape, single Eames lounge chair in black leather and walnut, steel-frame bookshelf with solid-color tabbed technical manuals, cartoonish but realistic digital illustration style, professional character design, clean lines, soft shading, Arch blue (#1793D1) and black (#0A0A0A) and cyan (#00BCD4) and navy (#001F3F) color palette, cool directional overhead lighting mixed with blue RGB ambient glow and warm walnut accents, intense focused midnight mood
```

</details>

## Sources

Official documentation:

- [Arch Linux: principles and history](https://wiki.archlinux.org/title/Arch_Linux)
- [Official repositories](https://wiki.archlinux.org/title/Official_repositories)
- [Testing team](https://wiki.archlinux.org/title/Arch_Testing_Team)
- [Project Leader](https://wiki.archlinux.org/title/DeveloperWiki:Project_Leader)
- [2026 leader election](https://archlinux.org/news/arch-linux-2026-leader-election-results/)
- [RFC process](https://rfc.archlinux.page/)
- [Security team](https://wiki.archlinux.org/title/Arch_Security_Team)
- [Security tracker](https://security.archlinux.org/)
