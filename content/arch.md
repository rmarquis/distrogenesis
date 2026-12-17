+++
title = "Arch Linux"
description = "A lightweight, rolling-release Linux distribution that empowers users through simplicity, control, and cutting-edge software."
[extra]
logo = "arch.svg"
logo_alt = "Arch Linux logo"
motto = "Understand everything or understand nothing."
model = "Rolling release"
cadence = "Continuous; monthly install image"
support = "Current packages only"
lineage = "Independent → Manjaro, EndeavourOS, SteamOS"
+++

## Overview

Arch is a minimal, binary, rolling-release distribution founded by Judd Vinet in 2002. It ships software close to how upstream releases it, installs almost nothing by default, and expects users to build and understand their own system. In exchange it offers current packages, a simple packaging format, and the Arch Wiki, one of the most widely read Linux references.

## Development model

{% set model = load_data(path="data/models/arch.toml") %}
{{ <model m={model} /> }}
{{ <model_legend /> }}

There are no releases. A maintainer packages a new upstream version, pushes it to a testing repository, and moves it to the main repositories once it has been tried; for most packages that takes days, not months. Large rebuilds, such as a new Python or toolchain, are prepared in a separate staging repository so they land in one piece. Packages are plain shell recipes (PKGBUILDs), which also power the user-run AUR. When an update needs manual action, it is announced on the Arch news feed.

## Governance

A Project Leader, elected by the staff, coordinates the project; Levente Polyak has held the role since 2020. Packages are maintained by volunteer developers and package maintainers, and larger changes go through a public RFC process.

## Quality assurance

Core packages need sign-offs from other maintainers in the testing repositories before they move. Beyond that, Arch relies on a short path from report to fix and on users reading the news before upgrading.

## History

Judd Vinet wanted a distribution as simple as CRUX but with a real binary package manager, and wrote pacman to get it.

<div class="timeline">
  <div class="timeline-item"><span class="timeline-year">2002</span> Arch Linux 0.1 "Homer" released.</div>
  <div class="timeline-item"><span class="timeline-year">2007</span> Aaron Griffin succeeds Judd Vinet as project lead.</div>
  <div class="timeline-item"><span class="timeline-year">2012</span> systemd becomes the default init system.</div>
  <div class="timeline-item"><span class="timeline-year">2017</span> 32-bit x86 support dropped.</div>
  <div class="timeline-item"><span class="timeline-year">2021</span> The guided <code>archinstall</code> script ships on the install image.</div>
  <div class="timeline-item"><span class="timeline-year">2024</span> Valve funds work on Arch's build service and infrastructure.</div>
</div>

## Compared with

- **Debian:** Debian holds software back for years to stabilize it; Arch ships it within days.
- **openSUSE Tumbleweed:** also rolling, but every snapshot is gated by openQA; Arch relies on maintainers and users.
- **Gentoo:** also rolling, but builds from source; Arch ships binaries and keeps source builds optional.

## Personality

<div class="character-card">
  <div class="character-portrait">
    <img src="../pics/arch.png" alt="Marcus 'Zero' Chen">
  </div>
  <div class="character-description">

### Marcus "Zero" Chen

<p class="mbti"><strong>INTP</strong> Wants the whole model of the system, not the ceremony around it.</p>

A 26-year-old security researcher who wears only black and lives in a spare industrial loft. He reads the Arch Wiki the way other people read novels, and rebuilds his setup whenever he finds a cleaner idea. Zero would rather understand a system completely than have it just work, and most of his questions start with "but why".

  </div>
</div>

<details class="prompt"><summary>Image prompt</summary>

```text
A 26-year-old Asian man with sharp angular jaw and high cheekbones casting subtle shadows, meticulously styled black hair with subtle blue highlights swept back with matte clay pomade revealing precise part lines, intense dark brown eyes behind thin wire-frame titanium glasses with anti-reflective coating catching pale blue display light, pale complexion from nocturnal schedule, long slender fingers with clean cuticles, athletic lean build, wearing a fitted black merino wool t-shirt with abstract geometric panel in matte charcoal across the chest, black technical softshell with hidden seams and flush waterproof zippers, perfectly tailored raw denim jeans in near-black indigo with dry whiskering and honeycombing, minimalist black leather sneakers with matte rubber soles and no markings, sleek all-black waxed canvas messenger bag with hidden magnetic closures and matte black hardware, no text or logos, standing beside an industrial loft battlestation with three ultrawide monitors on gas-arm mounts, mechanical keyboard with navy-blue custom keycaps and coiled cable, black fabric cable sleeves, subtle RGB underglow shifting between deep blue and cyan, exposed red brick walls sealed with matte sealant, polished concrete floors, charcoal wool area rug with tonal geometric weave, floor-to-ceiling factory windows showing nighttime cityscape, single Eames lounge chair in black leather and walnut, steel-frame bookshelf with solid-color tabbed technical manuals, cartoonish but realistic digital illustration style, professional character design, clean lines, soft shading, Arch blue (#1793D1) and black (#0A0A0A) and cyan (#00BCD4) and navy (#001F3F) color palette, cool directional overhead lighting mixed with blue RGB ambient glow and warm walnut accents, intense focused midnight mood
```

</details>
