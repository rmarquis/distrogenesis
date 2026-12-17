+++
title = "Gentoo Linux"
description = "A source-based rolling distribution built on Portage, emphasizing complete user control, performance optimization, and hands-on system understanding."
+++

<div class="distro-header">
  <div class="distro-header-logo"><img src="../logos/gentoo.svg" alt="Gentoo Linux logo"></div>
  <div class="distro-header-phrase">"Build it yourself to truly understand it."</div>
</div>

<dl class="glance">
  <div><dt>Model</dt><dd>Rolling release, source-based</dd></div>
  <div><dt>Cadence</dt><dd>Continuous; weekly install tarballs</dd></div>
  <div><dt>Support</dt><dd>Current packages only</dd></div>
  <div><dt>Lineage</dt><dd>Enoch → Gentoo → ChromeOS (Portage), Calculate, Pentoo</dd></div>
</dl>

## Overview

Gentoo is a rolling distribution where software is normally compiled on the user's own machine by the Portage package manager. USE flags let each user enable or disable optional features for every package, so two Gentoo systems can be built quite differently from the same tree. Daniel Robbins created it in 1999; ChromeOS builds with Portage to this day. Prebuilt binary packages have been offered since 2023 for those who prefer not to compile.

## Development model

<div class="distro-model">
  <div class="model-row">
    <div class="model-node dev">New ebuild</div>
    <div class="model-arrow">→</div>
    <div class="model-node rolling">~arch (testing)</div>
    <div class="model-arrow">→</div>
    <div class="model-node rolling">arch (stable)</div>
  </div>
  <div class="model-label">Users choose stable or testing, globally or per package</div>
</div>
<p class="model-caption">A rolling tree with two speeds: each package version is stabilized separately for each architecture.</p>

Every package is described by an **ebuild**, a build recipe in the shared Gentoo git repository. A new version first enters as **testing** (keyworded <code>~amd64</code>, <code>~arm64</code>…). After about 30 days without serious bugs, the maintainer asks the architecture team to mark it **stable**. Most users run stable and opt into testing for individual packages. There are no releases: install media are just fresh snapshots of the tree, and system-wide changes come as new profiles, such as the 23.0 profiles.

## Governance

A seven-member Council, elected every year by developers, makes technical decisions. Legal and financial matters are moving from the Gentoo Foundation to Software in the Public Interest (SPI).

## Quality assurance

A QA team enforces packaging policy, automated tools (pkgcheck, CI on pull requests) scan the tree, and arch testers build and test packages before they are marked stable.

## History

Daniel Robbins began the project as Enoch Linux in 1999, renamed it after the gentoo penguin, and released 1.0 in 2002.

<div class="timeline">
  <div class="timeline-item"><span class="timeline-year">1999</span> Daniel Robbins starts Enoch Linux.</div>
  <div class="timeline-item"><span class="timeline-year">2002</span> Gentoo 1.0 released.</div>
  <div class="timeline-item"><span class="timeline-year">2004</span> Robbins leaves; the non-profit Gentoo Foundation is formed.</div>
  <div class="timeline-item"><span class="timeline-year">2009</span> Google releases Chromium OS, built with Portage.</div>
  <div class="timeline-item"><span class="timeline-year">2015</span> The package tree moves from CVS to git.</div>
  <div class="timeline-item"><span class="timeline-year">2023</span> Official binary packages for amd64 and arm64.</div>
</div>

## Compared with

- **Arch:** both rolling; Arch ships binaries to everyone at once, Gentoo stabilizes package by package.
- **NixOS:** both build from source descriptions, but NixOS makes builds reproducible and caches them for everyone.
- **Linux From Scratch:** both compile everything; Gentoo automates the work that LFS teaches by hand.

## Personality

<div class="character-card">
  <div class="character-portrait">
    <img src="../pics/gentoo.png" alt='Dmitri "Engine" Volkov'>
  </div>
  <div class="character-description">

### Dmitri "Engine" Volkov

A 29-year-old performance specialist who notices thermal throttling before the monitoring software does. He tunes everything he owns, from compiler flags to his bicycle, and keeps notes on every change. Dmitri doesn't trust what he hasn't built himself, and he is happy to wait for the compiler if it means knowing exactly what runs.

  </div>
</div>

<details class="prompt"><summary>Image prompt</summary>

```text
A 29-year-old man of mixed Central Asian and Slavic heritage with prominent cheekbones and a determined jaw, warm bronze skin, shoulder-length black hair tied in a loose practical ponytail with escaped framing strands, intense steel-grey eyes tracking with calculating precision, lean wiry build, fingers with faint thermal paste residue worked into cuticles, wearing a fitted black softshell jacket with articulated elbows and matte black waterproof zippers over a seamless merino wool quarter-zip base layer, black ripstop nylon cargo pants with organized tool pockets, matte black leather steel-toed boots with Vibram soles and speed-lace eyelets, heavy-duty canvas apron with geometric purple-stitched reinforcement panels forming angular abstract patterns, no text or logos, standing in an immaculate converted garage workshop with white epoxy resin floor, royal purple anti-fatigue mats, aluminum workbenches with purple ESD-safe matting, custom liquid cooling systems with transparent acrylic reservoirs filled with vivid violet coolant, wall-mounted server rack with tidy blinking indicator lights, color-coded foam tool organizers in pegboard with exact silhouette cutouts, multiple high-end graphics cards on open test benches, bright full-spectrum LED panel lighting overhead, cartoonish but realistic digital illustration style, professional character design, clean lines, soft shading, Gentoo purple (#54487A) and black (#0D0D0D) and violet (#8A2BE2) and white (#FFFFFF) color palette, bright even laboratory lighting with crisp shadows and purple accent reflections, focused perfectionist craftsman mood
```

</details>
