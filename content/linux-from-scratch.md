+++
title = "Linux From Scratch"
description = "The ultimate educational journey into Linux system construction."
+++

<div class="distro-header">
  <div class="distro-header-logo"><img src="../logos/linux-from-scratch.svg" alt="Linux From Scratch logo"></div>
  <div class="distro-header-phrase">"True understanding comes from building it yourself."</div>
</div>

<dl class="glance">
  <div><dt>Model</dt><dd>Versioned book, from a rolling development edition</dd></div>
  <div><dt>Cadence</dt><dd>Twice a year (March, September)</dd></div>
  <div><dt>Support</dt><dd>None: you maintain what you build</dd></div>
  <div><dt>Lineage</dt><dd>Independent; sister books BLFS, ALFS</dd></div>
</dl>

## Overview

Linux From Scratch is not a distribution but a book. It explains, step by step, how to compile a complete Linux system from source code, starting from a temporary toolchain and ending with a bootable system. There is no package manager and no installer: the reader types every command. Gerard Beekmans wrote the first version in 1999; it has taught generations of distribution builders how a Linux system fits together.

## Development model

<div class="distro-model">
  <div class="model-row">
    <div class="model-node rolling">Development book</div>
    <div class="model-arrow">→</div>
    <div class="model-node">test build</div>
    <div class="model-arrow">→</div>
    <div class="model-node lts">LFS 12.x</div>
    <div class="model-arrow">→</div>
    <div class="model-node dev">Your own system</div>
  </div>
</div>
<p class="model-caption">The book rolls in development and is released twice a year; the system you build is yours alone.</p>

The editors update the **development book** continuously as upstream projects release new versions; it is published in two variants, one with SysV init and one with systemd. Twice a year the book is frozen, built end to end, and released as a numbered version. The companion **Beyond LFS** book adds desktops, servers and applications. There are no updates to install: when you want newer software, you rebuild it yourself.

## Governance

A small group of editors maintains the books, led by Bruce Dubbs. Discussion and support happen on the project's mailing lists.

## Quality assurance

Before each release, the editors build the whole book from start to finish, largely automated with the ALFS tool jhalfs. Each package version is checked to compile and pass its own test suite.

## History

Gerard Beekmans built his own system by hand after finding existing distributions hard to understand, and wrote down the steps for others.

<div class="timeline">
  <div class="timeline-item"><span class="timeline-year">1999</span> Gerard Beekmans publishes the first LFS book.</div>
  <div class="timeline-item"><span class="timeline-year">2002</span> Beyond Linux From Scratch (BLFS) begins.</div>
  <div class="timeline-item"><span class="timeline-year">2015</span> A systemd edition is published alongside the SysV book.</div>
  <div class="timeline-item"><span class="timeline-year">2023</span> LFS 12.0 released.</div>
</div>

## Compared with

- **Gentoo:** both compile everything, but Gentoo automates it with Portage; LFS has you do it by hand.
- **Arch:** Arch's minimal install teaches the system; LFS goes further and has you build the system itself.
- **Slackware:** both are simple and traditional, but Slackware ships binaries and security updates.

## Personality

<div class="character-card">
  <div class="character-portrait">
    <img src="../pics/lfs.png" alt='Professor Marcus "Builder" Okafor'>
  </div>
  <div class="character-description">

### Professor Marcus "Builder" Okafor

A 48-year-old professor whose home office is a workshop full of half-assembled computers. He laughs easily, explains with open palms, and never gives the answer when a question will do. Marcus believes nobody really understands a machine until they have built one, and he has all the time in the world to show you how.

  </div>
</div>

<details class="prompt"><summary>Image prompt</summary>

```text
A 48-year-old Black man with broad face and deep brown skin with warm undertones, salt-and-pepper close-cropped beard with individual silver wire hairs catching light against black, shaved smooth dark scalp with faint sheen, rich warm brown eyes infinitely patient and crinkling deeply at corners, thick expressive eyebrows, wire-rimmed reading glasses on a cord around neck with tarnished thin metal frames, large calloused hands with fingers slightly stained with thermal paste and ink, wearing a well-worn chestnut brown wide-wale corduroy jacket with genuine dark brown leather elbow patches hand-stitched with visible cream thread and no logos, dusty blue chambray button-down shirt with softened collar slightly frayed and sleeves rolled to mid-forearm, simple woven earth-tone cord bracelet on right wrist, relaxed-fit warm tan cotton twill khakis with gentle drape, comfortable tan suede walking shoes with thick crepe rubber soles and natural hemp laces, standing in a teaching laboratory with exposed brick walls painted warm cream, late-afternoon golden sunlight through tall sash windows with dark wood frames casting long pools across worn hardwood floor, multiple computers in various stages of construction with colored tape dots, wheeled whiteboards with hand-drawn system architecture diagrams in blue and green marker, bookshelves with cloth-bound programming texts in burgundy forest green and navy, heavy oak teacher's desk with green leather blotter and transparent-case desktop computer, ceramic mug in solid warm brown with abstract geometric pattern on stack of documentation, trailing potted ivy, cartoonish but realistic digital illustration style, professional character design, clean lines, soft shading, warm academic browns and educational blues color palette with cream and forest green accents, warm directional golden-hour lighting, patient educator mood
```

</details>
