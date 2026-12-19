+++
title = "Debian"
description = "The model of community-driven Linux development, built on democratic governance and free software principles since 1993."
[extra]
logo = "debian.svg"
logo_alt = "Debian logo"
website = "https://www.debian.org"
motto = "Democracy requires transparency, and transparency requires trust."
first_release = "1993"
model = "Point release, fed by rolling branches"
cadence = "About every 2 years, \"when it's ready\""
support = "~3 years, 5 with LTS"
+++

## Overview

Debian is a volunteer-run distribution that Ian Murdock founded in 1993. Two documents bind it: its Social Contract and the Debian Free Software Guidelines. The project created the .deb format and APT, supports more hardware architectures than almost any other distribution, and underlies a large share of the Linux world. Its stable release is conservative by design: once published, it changes as little as possible.

## Development model

{% set model = load_data(path="data/models/debian.toml") %}
{{ <model m={model} /> }}
{{ <model_legend m={model} /> }}

Developers upload packages to **unstable**, nicknamed sid, which is never released; uncertain work goes to **experimental** first. After a few days, a package migrates automatically from unstable to **testing** if it builds on every release architecture, passes its automated tests, and has no new release-critical bugs. Roughly every two years, testing is frozen in stages while developers fix bugs, and it then becomes the new **stable**. From then on, stable receives only security updates and fixes for serious bugs, bundled into point releases (13.1, 13.2…) every couple of months.

## Governance

A Constitution, adopted in 1998, sets the rules. Members elect a Project Leader every year, a Technical Committee settles technical disputes, and any developer can propose a General Resolution for all members to vote on.

## Quality assurance

The release team's rule is simple: no release-critical bugs in testing. Automated package tests (autopkgtest), install and upgrade checks (piuparts), and the reproducible-builds effort support it.

## History

Ian Murdock announced Debian as a distribution to be built "openly, in the spirit of Linux and GNU". The project has outlived its founder and every commercial sponsor that has used it.

<div class="timeline">
  <div class="timeline-item"><span class="timeline-year">1993</span> Ian Murdock announces Debian.</div>
  <div class="timeline-item"><span class="timeline-year">1997</span> Social Contract and Free Software Guidelines adopted.</div>
  <div class="timeline-item"><span class="timeline-year">1999</span> Debian 2.1 "slink" ships APT.</div>
  <div class="timeline-item"><span class="timeline-year">2004</span> Ubuntu is created from Debian unstable.</div>
  <div class="timeline-item"><span class="timeline-year">2015</span> Debian 8 "jessie" switches to systemd.</div>
  <div class="timeline-item"><span class="timeline-year">2025</span> Debian 13 "trixie" released.</div>
</div>

## Lineage

- **Comes from:** no other distribution; it was started from scratch in 1993.
- **Led to:** Ubuntu, and through it Linux Mint and many others; Raspberry Pi OS, the official system of the Raspberry Pi; Kali, for security testing; Tails, for privacy; and Proxmox VE, for virtualization.

## Compared with

- **Ubuntu:** Ubuntu imports its packages from sid, but releases on a fixed six-month calendar instead of "when it's ready".
- **Fedora:** Fedora releases every six months and supports each release for about a year; Debian supports each release for years.
- **Arch:** sid rolls as Arch does, but it is a development branch, not a release that Debian supports.

## Personality

<div class="character-card">
  <div class="character-portrait">
    <img src="../pics/debian.png" alt="Eleanor 'Ellie' Martinez">
  </div>
  <div class="character-description">

### Eleanor "Ellie" Martinez

<p class="trait">Principle first: the Social Contract is a conviction, not a policy.</p>

A 42-year-old systems librarian and digital archivist who works from a Victorian house office full of oak shelves and catalogue cards. She is patient, precise, and allergic to shortcuts. She reads every proposal to the end, votes in every election, and believes something built carefully by many hands will outlast anything built quickly by one.

  </div>
</div>

<details class="prompt"><summary>Image prompt</summary>

```text
A 42-year-old Latina woman with an oval face and high cheekbones, warm olive skin with faint natural melasma, salt-and-pepper hair in a practical low bun with wispy grey temple strands escaping, deep brown eyes behind vintage rectangular tortoiseshell glasses with micro-scratches on the lenses, full lower lip pressed in concentration, short unpolished nails with calloused fingertips, wearing a fine-gauge merino wool cardigan in dusty burgundy with horn buttons over a cream silk blouse with mother-of-pearl collar buttons and pintuck pleats, well-worn khaki chinos faded at the knees, chestnut leather Clarks loafers with visible creasing and worn rubber heels, heavy canvas tote bag with geometric quilted patches in red and silver thread and leather bottom reinforcements, no text or logos, standing beside a solid walnut desk in a Victorian house office with original oak wainscoting, floor-to-ceiling built-in bookshelves with brass ladder rail, bay window with leaded glass filtering overcast morning light, brass banker lamp with green glass shade, ceramic celadon teapot, potted ferns and pothos on windowsill, cartoonish but realistic digital illustration style, professional character design, clean lines, soft shading, Debian red (#D70A53) and silver (#C0C0C0) and cream (#FFFDD0) and burgundy (#800020) color palette, warm diffused morning lighting with cool window light mixed with brass lamp glow, scholarly democratic trustworthy mood
```

</details>
