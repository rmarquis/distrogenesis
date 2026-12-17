+++
title = "Debian"
description = "The gold standard of community-driven Linux development, built on democratic governance and free software principles since 1993."
+++

<div class="distro-header">
  <div class="distro-header-logo"><img src="../logos/debian.svg" alt="Debian logo"></div>
  <div class="distro-header-phrase">"Democracy requires transparency, and transparency requires trust."</div>
</div>

<dl class="glance">
  <div><dt>Model</dt><dd>Point release, fed by rolling branches</dd></div>
  <div><dt>Cadence</dt><dd>About every 2 years, "when it's ready"</dd></div>
  <div><dt>Support</dt><dd>~3 years, 5 with LTS</dd></div>
  <div><dt>Lineage</dt><dd>Independent → Ubuntu, Raspberry Pi OS, Kali</dd></div>
</dl>

## Overview

Debian is a volunteer-run distribution founded by Ian Murdock in 1993, bound by its Social Contract and the Debian Free Software Guidelines. It created the .deb format and APT, supports more hardware architectures than almost any other distribution, and is the base of a large share of the Linux world. Its stable release is conservative by design: it changes as little as possible once published.

## Development model

<div class="distro-model">
  <div class="model-row">
    <div class="model-node dev">experimental</div>
    <div class="model-arrow">→</div>
    <div class="model-node rolling">unstable (sid)</div>
    <div class="model-arrow">→</div>
    <div class="model-node rolling">testing</div>
    <div class="model-arrow">→</div>
    <div class="model-node">freeze</div>
    <div class="model-arrow">→</div>
    <div class="model-node lts">stable 13.x</div>
  </div>
</div>
<p class="model-caption">Three branches run in parallel: sid and testing roll continuously while stable stays fixed.</p>

Developers upload to **unstable**, nicknamed sid, which never releases. A package migrates automatically to **testing** after a few days if it builds on every release architecture, passes its automated tests, and has no new release-critical bugs. Roughly every two years testing is frozen in stages, bugs are fixed, and it becomes the new **stable**. Stable then receives only security and serious fixes, bundled in point releases (13.1, 13.2…) every couple of months. Uncertain work goes to **experimental** first.

## Governance

A Constitution (1998) defines the rules. Members elect a Project Leader every year, a Technical Committee settles technical disputes, and any developer can propose a General Resolution that all members vote on.

## Quality assurance

The release team's rule is simple: no release-critical bugs in testing. Automated package tests (autopkgtest), install and upgrade checks (piuparts), and the reproducible-builds effort back it up.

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

## Compared with

- **Ubuntu:** imports from the same sid, but releases on a fixed six-month calendar instead of "when it's ready".
- **Fedora:** releases every six months and supports each for about a year; Debian supports each release for years.
- **Arch:** sid looks like a rolling release, but it is a development branch, not something Debian supports.

## Personality

<div class="character-card">
  <div class="character-portrait">
    <img src="../pics/debian.png" alt="Eleanor 'Ellie' Martinez">
  </div>
  <div class="character-description">

### Eleanor "Ellie" Martinez

A 42-year-old systems librarian and digital archivist who works from a Victorian house office full of oak shelves and catalogue cards. She is patient, precise, and allergic to shortcuts. She reads every proposal to the end, votes in every election, and believes something built carefully by many hands will outlast anything built quickly by one.

  </div>
</div>

<details class="prompt"><summary>Image prompt</summary>

```text
A 42-year-old Latina woman with an oval face and high cheekbones, warm olive skin with faint natural melasma, salt-and-pepper hair in a practical low bun with wispy grey temple strands escaping, deep brown eyes behind vintage rectangular tortoiseshell glasses with micro-scratches on the lenses, full lower lip pressed in concentration, short unpolished nails with calloused fingertips, wearing a fine-gauge merino wool cardigan in dusty burgundy with horn buttons over a cream silk blouse with mother-of-pearl collar buttons and pintuck pleats, well-worn khaki chinos faded at the knees, chestnut leather Clarks loafers with visible creasing and worn rubber heels, heavy canvas tote bag with geometric quilted patches in red and silver thread and leather bottom reinforcements, no text or logos, standing beside a solid walnut desk in a Victorian house office with original oak wainscoting, floor-to-ceiling built-in bookshelves with brass ladder rail, bay window with leaded glass filtering overcast morning light, brass banker lamp with green glass shade, ceramic celadon teapot, potted ferns and pothos on windowsill, cartoonish but realistic digital illustration style, professional character design, clean lines, soft shading, Debian red (#D70A53) and silver (#C0C0C0) and cream (#FFFDD0) and burgundy (#800020) color palette, warm diffused morning lighting with cool window light mixed with brass lamp glow, scholarly democratic trustworthy mood
```

</details>
