+++
title = "NixOS"
description = "The first truly reproducible and declarative Linux distribution, built on pure functional programming principles."
+++

<div class="distro-header">
  <div class="distro-header-logo"><img src="../logos/nixos.svg" alt="NixOS logo"></div>
  <div class="distro-header-phrase">"Impurity is the root of all system administration evil."</div>
</div>

<dl class="glance">
  <div><dt>Model</dt><dd>Point release, from rolling unstable</dd></div>
  <div><dt>Cadence</dt><dd>Every 6 months (YY.05, YY.11)</dd></div>
  <div><dt>Support</dt><dd>~7 months per release</dd></div>
  <div><dt>Lineage</dt><dd>Independent; Nix also runs on other distros and macOS</dd></div>
</dl>

## Overview

NixOS is built on the Nix package manager, which Eelco Dolstra designed during his PhD research at Utrecht University. The whole system, from packages to services and users, is described in a single configuration file and built from it. Every package lives in its own directory named by a hash of all its inputs, so versions never overwrite each other and any change can be rolled back from the boot menu.

## Development model

<div class="distro-model">
  <div class="model-row">
    <div class="model-node rolling">nixpkgs master</div>
    <div class="model-arrow">→</div>
    <div class="model-node">Hydra tests</div>
    <div class="model-arrow">→</div>
    <div class="model-node rolling">nixos-unstable</div>
  </div>
  <div class="model-label">↓ branched every May and November</div>
  <div class="model-row">
    <div class="model-node lts">nixos-YY.05 / YY.11</div>
  </div>
</div>
<p class="model-caption">A rolling branch gated by tests, with a stable branch every six months.</p>

All packages and system modules live in one large git repository, **nixpkgs**, where contributors open pull requests. The Hydra build farm builds master continuously; the **nixos-unstable** channel only moves forward when its tests pass. Twice a year, in May and November, a **stable branch** is created. It receives security and bug fixes for about seven months, so there is a one-month overlap to upgrade. Changes that rebuild many packages go through a separate staging branch first.

## Governance

Since 2024 the project is led by an elected Steering Committee, under a community constitution. The NixOS Foundation, a Dutch non-profit, handles funding and infrastructure. Larger changes go through a public RFC process.

## Quality assurance

Hydra runs NixOS integration tests in virtual machines; a channel cannot advance if they fail. Builds are isolated from the network and the rest of the system, which makes many of them bit-for-bit reproducible.

## History

Nix began as research into reliable software deployment; NixOS followed as a student project to apply the same ideas to a whole operating system.

<div class="timeline">
  <div class="timeline-item"><span class="timeline-year">2003</span> Eelco Dolstra starts the Nix project at Utrecht University.</div>
  <div class="timeline-item"><span class="timeline-year">2006</span> Dolstra's thesis published; Armijn Hemel builds the first NixOS.</div>
  <div class="timeline-item"><span class="timeline-year">2013</span> First stable release, NixOS 13.10.</div>
  <div class="timeline-item"><span class="timeline-year">2015</span> NixOS Foundation established.</div>
  <div class="timeline-item"><span class="timeline-year">2021</span> Nix 2.4 introduces flakes as an experimental feature.</div>
  <div class="timeline-item"><span class="timeline-year">2024</span> Community constitution and first elected Steering Committee.</div>
</div>

## Compared with

- **Gentoo:** both build from recipes, but NixOS caches binaries and every build is isolated and repeatable.
- **Arch:** nixos-unstable is as current as Arch, but each update is atomic and can be rolled back.
- **Alpine:** the same six-month release rhythm, but NixOS supports each release for months rather than years.

## Personality

<div class="character-card">
  <div class="character-portrait">
    <img src="../pics/nixos.png" alt="Dr. Adelaide &quot;Proof&quot; Chen">
  </div>
  <div class="character-description">

### Dr. Adelaide "Proof" Chen

A 34-year-old mathematician turned infrastructure engineer whose whiteboards are covered in dependency graphs. She paces in exact three-step lines when she thinks. Adelaide doesn't believe a system works until she can prove it, and she wants to rebuild it from scratch and get the same result every time.

  </div>
</div>

<details class="prompt"><summary>Image prompt</summary>

```text
A 34-year-old East Asian woman with a heart-shaped face and smooth porcelain skin, long straight black hair pulled into a severe low ponytail with a few escaped wisps at the temples, deep obsidian-brown eyes narrowed in focused concentration behind thin gunmetal titanium hexagonal geometric glasses with anti-reflective blue coating, thin sharp eyebrows, pale lips pressed into a precise line, a faint scar on her left knuckle, wearing a structured deep navy wool-blend blazer with crisp tailored shoulders over a bone-white cotton poplin mandarin-collar shirt fastened to the top button, tailored charcoal wool trousers with a clean crease breaking above black matte leather ankle boots with a low stacked heel, a simple brushed silver band on her right middle finger, standing in a home office with floor-to-ceiling whiteboards covered in colorful abstract mathematical notation and system architecture diagrams in blue crimson black and green dry-erase ink, a solid pale ash wood desk with a dual-monitor workstation displaying code, a ceramic cup in solid matte NixOS blue (#5277C3) with no markings on a cork coaster beside a small succulent, cool 5000K overhead panel lighting mixed with warm amber desk lamp glow, blinds drawn against night outside creating a submarine-like focused atmosphere, she holds a marker like a conductor's baton mid-gesture at the whiteboard, cartoonish but realistic digital illustration style, professional character design, clean lines, soft shading, NixOS blue (#5277C3) and deep navy and white color palette with accents of crimson and amber, cool blue-white and warm amber lighting contrast, intense scholarly precision mood
```

</details>
