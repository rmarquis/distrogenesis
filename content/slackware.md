+++
title = "Slackware"
description = "The oldest Linux distribution still maintained, true to Unix philosophy in its simplicity and stability."
[extra]
logo = "slackware.svg"
logo_alt = "Slackware logo"
website = "http://www.slackware.com"
motto = "If it works, don't fix it; if it's broken, understand why before changing it."
first_release = "1993"
model = "Point release, from rolling -current"
cadence = "\"When it's ready\": years apart"
support = "Security fixes for many years"
+++

## Overview

Slackware, which Patrick Volkerding first released in 1993, is the oldest Linux distribution still maintained. It stays close to traditional Unix: plain-text configuration, BSD-style init scripts, and packages that are simple tarballs, with no automatic dependency resolution. Slackware expects users to know what they install. In return, it changes very little from one release to the next.

## Development model

{% set model = load_data(path="data/models/slackware.toml") %}
{{ <model m={model} /> }}
{{ <model_legend m={model} /> }}

Development happens in **-current**, a public tree that Volkerding updates continuously and documents in a single changelog. There is no schedule: when -current feels finished, it is released. Almost six years passed between Slackware 14.2 (2016) and 15.0 (2022). Each release then receives security updates for many years, so several old releases are often patched at the same time.

## Governance

Patrick Volkerding is the project's benevolent dictator for life and makes every final decision, with help from a small team of trusted contributors. Donations and media sales, rather than a company, fund the project.

## Quality assurance

Slackware has no formal test infrastructure. Its quality comes from conservative choices, a small package set, and the users who run -current and report problems.

## History

Volkerding began Slackware to fix bugs in the Softlanding Linux System, one of the first Linux distributions, and released his version publicly in July 1993.

<div class="timeline">
  <div class="timeline-item"><span class="timeline-year">1993</span> Slackware 1.0 released.</div>
  <div class="timeline-item"><span class="timeline-year">1994</span> S.u.S.E. starts by translating and selling Slackware in Germany.</div>
  <div class="timeline-item"><span class="timeline-year">1999</span> Version jumps from 4.0 to 7.0 to match other distributions' numbering.</div>
  <div class="timeline-item"><span class="timeline-year">2009</span> Slackware 13.0 adds an official 64-bit edition.</div>
  <div class="timeline-item"><span class="timeline-year">2016</span> Slackware 14.2 released.</div>
  <div class="timeline-item"><span class="timeline-year">2022</span> Slackware 15.0, after almost six years of -current.</div>
</div>

## Lineage

- **Comes from:** the Softlanding Linux System (SLS), which Slackware set out to fix.
- **Led to:** the first S.u.S.E. Linux releases; Salix, which stays compatible with Slackware packages; Slax and Porteus, portable systems that run from a USB drive; and Unraid, a system for home servers.

## Compared with

- **Debian:** both release "when it's ready", but Debian relies on a release team and rules, Slackware on one person's judgment.
- **Arch:** both value simplicity, but Arch ships updates daily, while Slackware freezes for years.
- **Gentoo:** both expect users to understand their system, but Gentoo resolves dependencies automatically, while Slackware leaves them to you.

## Personality

<div class="character-card">
  <div class="character-portrait">
    <img src="../pics/slackware.png" alt='Walter "Steady" Thompson'>
  </div>
  <div class="character-description">

### Walter "Steady" Thompson

<p class="trait">Loyal to what works, protective of it, and patient with change.</p>

A 52-year-old veteran systems administrator with weathered hands and a slow, thoughtful frown. He still runs the server he set up twenty years ago, and it has never failed him. Walter distrusts anything new until he understands it, and he would rather wait a year than ship something half done.

  </div>
</div>

<details class="prompt"><summary>Image prompt</summary>

```text
A 52-year-old white man with a broad ruddy face and strong jaw softened by deep smile lines, ruddy skin with visible pores and faint sun-freckles, silver-streaked brown hair combed to the side with individual strands catching light like wire filaments, calm grey eyes beneath heavy brows with patient crow's feet, weathered hands with raised veins and permanent calluses, wearing a thick brushed-cotton flannel shirt in muted sage and charcoal plaid with pearl snaps, sleeves rolled to mid-forearm, heather-grey cotton henley underneath, well-worn Levi's 501 jeans faded to powder blue at thighs with whiskering, scuffed oiled-brown leather Red Wing work boots with brass eyelets and worn lug soles, canvas web belt with brushed-steel buckle and matte multi-tool in leather sheath, standing with weight on one hip in a warm suburban basement workshop with cream-painted concrete walls, exposed ceiling joists, late-afternoon light through ground-level windows casting long parallelograms, scarred butcher-block workbench, vintage amber CRT test equipment, stacks of dot-matrix printouts tied with twine, wooden crates of manila folders, framed abstract circuit-board-inspired prints in deep blue and charcoal, cast-iron space heater glowing red, cartoonish but realistic digital illustration style, professional character design, clean lines, soft shading, Slackware blue (#1C5BA8) and grey (#808080) and warm cream (#F5F5DC) color palette, warm directional late-afternoon lighting with long shadows, nostalgic reliable steady mood
```

</details>
