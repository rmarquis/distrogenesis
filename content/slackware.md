+++
title = "Slackware"
description = "The oldest continuously maintained Linux distribution, embodying pure Unix philosophy through radical simplicity and unwavering stability."
+++

<div class="distro-header">
  <div class="distro-header-logo"><img src="../logos/slackware.svg" alt="Slackware logo"></div>
  <div class="distro-header-phrase">"If it works, don't fix it; if it's broken, understand why before changing it."</div>
</div>

<dl class="glance">
  <div><dt>Model</dt><dd>Point release, from rolling -current</dd></div>
  <div><dt>Cadence</dt><dd>"When it's ready": years apart</dd></div>
  <div><dt>Support</dt><dd>Security fixes for many years</dd></div>
  <div><dt>Lineage</dt><dd>Softlanding Linux System → Slackware → SUSE (originally), Salix</dd></div>
</dl>

## Overview

Slackware is the oldest Linux distribution still maintained, released by Patrick Volkerding in 1993. It keeps the system close to traditional Unix: plain-text configuration, BSD-style init scripts, and packages that are simple tarballs with no automatic dependency resolution. Users are expected to know what they install. In return, Slackware changes very little from one release to the next.

## Development model

<div class="distro-model">
  <div class="model-row">
    <div class="model-node rolling">-current</div>
    <div class="model-arrow">→</div>
    <div class="model-node">"ready"</div>
    <div class="model-arrow">→</div>
    <div class="model-node lts">Slackware 15.0</div>
  </div>
</div>
<p class="model-caption">One rolling development tree; a release happens when its maintainer judges it ready.</p>

Development happens in **-current**, a public tree that Volkerding updates continuously and documents in a single changelog. There is no schedule: when -current feels finished, it is released. The gap between Slackware 14.2 (2016) and 15.0 (2022) was almost six years. Released versions then receive security updates for many years, and several old releases are often still patched at the same time.

## Governance

Patrick Volkerding is the project's benevolent dictator for life and makes every final decision, helped by a small team of trusted contributors. The project is funded by donations and media sales rather than a company.

## Quality assurance

There is no formal test infrastructure. Quality comes from conservative choices, a small package set, and the community of users who run -current and report problems.

## History

Volkerding began Slackware to fix bugs in the Softlanding Linux System, then one of the first Linux distributions, and released his version publicly in July 1993.

<div class="timeline">
  <div class="timeline-item"><span class="timeline-year">1993</span> Slackware 1.0 released.</div>
  <div class="timeline-item"><span class="timeline-year">1994</span> S.u.S.E. starts by translating and selling Slackware in Germany.</div>
  <div class="timeline-item"><span class="timeline-year">1999</span> Version jumps from 4.0 to 7.0 to match other distributions' numbering.</div>
  <div class="timeline-item"><span class="timeline-year">2009</span> Slackware 13.0 adds an official 64-bit edition.</div>
  <div class="timeline-item"><span class="timeline-year">2016</span> Slackware 14.2 released.</div>
  <div class="timeline-item"><span class="timeline-year">2022</span> Slackware 15.0, after almost six years of -current.</div>
</div>

## Compared with

- **Debian:** both release "when ready", but Debian has a release team and rules; Slackware has one person's judgment.
- **Arch:** both value simplicity, but Arch ships updates daily; Slackware freezes for years.
- **Gentoo:** both expect users to understand their system; Gentoo automates dependencies, Slackware leaves them to you.

## Personality

<div class="character-card">
  <div class="character-portrait">
    <img src="../pics/slackware.png" alt='Walter "Steady" Thompson'>
  </div>
  <div class="character-description">

### Walter "Steady" Thompson

A 52-year-old veteran systems administrator with weathered hands and a slow, thoughtful frown. He still runs the server he set up twenty years ago, and it has never failed him. Walter distrusts anything new until he understands it, and he would rather wait a year than ship something half done.

  </div>
</div>

<details class="prompt"><summary>Image prompt</summary>

```text
A 52-year-old white man with a broad ruddy face and strong jaw softened by deep smile lines, ruddy skin with visible pores and faint sun-freckles, silver-streaked brown hair combed to the side with individual strands catching light like wire filaments, calm grey eyes beneath heavy brows with patient crow's feet, weathered hands with raised veins and permanent calluses, wearing a thick brushed-cotton flannel shirt in muted sage and charcoal plaid with pearl snaps, sleeves rolled to mid-forearm, heather-grey cotton henley underneath, well-worn Levi's 501 jeans faded to powder blue at thighs with whiskering, scuffed oiled-brown leather Red Wing work boots with brass eyelets and worn lug soles, canvas web belt with brushed-steel buckle and matte multi-tool in leather sheath, standing with weight on one hip in a warm suburban basement workshop with cream-painted concrete walls, exposed ceiling joists, late-afternoon light through ground-level windows casting long parallelograms, scarred butcher-block workbench, vintage amber CRT test equipment, stacks of dot-matrix printouts tied with twine, wooden crates of manila folders, framed abstract circuit-board-inspired prints in deep blue and charcoal, cast-iron space heater glowing red, cartoonish but realistic digital illustration style, professional character design, clean lines, soft shading, Slackware blue (#1C5BA8) and grey (#808080) and warm cream (#F5F5DC) color palette, warm directional late-afternoon lighting with long shadows, nostalgic reliable steady mood
```

</details>
