+++
title = "Slackware"
description = "The oldest Linux distribution still maintained, run by its founder and close to traditional Unix."
[extra]
logo = "slackware.svg"
logo_alt = "Slackware logo"
website = "http://www.slackware.com"
motto = "If it works, don't fix it; if it's broken, understand why before changing it."
first_release = "1993"
model = "Point release, from rolling -current"
cadence = "\"When it's ready\": years apart"
support = "Security fixes for many years"
security = "Slackware team"
limits = "Excludes SlackBuilds.org and other add-ons."
coverage = [
  { what = "All packages", time = "no fixed end", open = true },
]
tracker = { name = "Advisories", url = "http://www.slackware.com/security/" }
reviewed = 2026-12-21
+++

## Overview

Patrick Volkerding released Slackware in 1993, and no Linux distribution still maintained is older. It has stayed close to traditional Unix: plain-text configuration, BSD-style [init scripts](@/glossary.md#init-system), and packages that are simple tarballs. Nothing [resolves dependencies](@/glossary.md#package-manager) for you, so you are expected to know what you install. In return, little changes from one release to the next.

## Development model

{% set model = load_data(path="data/models/slackware.toml") %}
{{ <model m={model} /> }}
{{ <model_legend m={model} /> }}

Development happens in **-current**, a public tree that Volkerding updates continuously and documents in a single changelog. There is no schedule. When -current feels finished, it becomes the next release, and that can take a while: almost six years passed between Slackware 14.2 (2016) and 15.0 (2022).

Releases get security updates for many years, so several old ones are often being patched at the same time.

## Governance

Patrick Volkerding is the project's benevolent dictator for life. A small team of trusted contributors helps, but every final decision is Volkerding's. There is no company behind the project, which lives on donations and media sales.

## Quality assurance

There is no formal test infrastructure. Slackware relies on conservative choices, a small package set, and the people who run -current and report what breaks.

## Security maintenance

The Slackware team publishes updated packages for the releases it still supports and announces each one on the slackware-security mailing list. This covers what ships with Slackware. Anything you add from elsewhere, such as SlackBuilds.org, is yours to keep up to date. No end date is fixed in advance, so watch for the announcement that support for your release is ending.

## History

The Softlanding Linux System was one of the first Linux distributions, and it had bugs. Volkerding started fixing them and released the result publicly in July 1993.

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
- **Led to:** the first S.u.S.E. Linux, Salix, Slax and Porteus (run from USB), Unraid (home servers).

## Compared with

- **[Debian](@/debian.md):** Neither will name a release date. In Debian, a release team applying written rules decides when it's ready. In Slackware, Volkerding does.
- **[Arch](@/arch.md):** Arch shares the taste for simplicity, but its packages change every day. A Slackware release can stay current for years.
- **[Gentoo](@/gentoo.md):** You need to understand your system on either one. Gentoo at least works out the dependencies for you.

## Personality

{{ <character slug="slackware" /> }}

<details class="prompt"><summary>Image prompt</summary>

```text
A 52-year-old white man with a broad ruddy face and strong jaw softened by deep smile lines, ruddy skin with visible pores and faint sun-freckles, silver-streaked brown hair combed to the side with individual strands catching light like wire filaments, calm grey eyes beneath heavy brows with patient crow's feet, weathered hands with raised veins and permanent calluses, wearing a thick brushed-cotton flannel shirt in muted sage and charcoal plaid with pearl snaps, sleeves rolled to mid-forearm, heather-grey cotton henley underneath, well-worn Levi's 501 jeans faded to powder blue at thighs with whiskering, scuffed oiled-brown leather Red Wing work boots with brass eyelets and worn lug soles, canvas web belt with brushed-steel buckle and matte multi-tool in leather sheath, standing with weight on one hip in a warm suburban basement workshop with cream-painted concrete walls, exposed ceiling joists, late-afternoon light through ground-level windows casting long parallelograms, scarred butcher-block workbench, vintage amber CRT test equipment, stacks of dot-matrix printouts tied with twine, wooden crates of manila folders, framed abstract circuit-board-inspired prints in deep blue and charcoal, cast-iron space heater glowing red, cartoonish but realistic digital illustration style, professional character design, clean lines, soft shading, Slackware blue (#1C5BA8) and grey (#808080) and warm cream (#F5F5DC) color palette, warm directional late-afternoon lighting with long shadows, nostalgic reliable steady mood
```

</details>

## Sources

Official documentation:

- [About Slackware](http://www.slackware.com/about/)
- [Slackware 1.0 announcement](http://www.slackware.com/announce/1.0.php)
- [What is Slackware Linux?](https://docs.slackware.com/slackware:slackware)
- [Slackware-current](https://docs.slackware.com/slackware:current)
- [FAQ](https://docs.slackware.com/slackware:faq)
- [Security advisories](http://www.slackware.com/security/)
