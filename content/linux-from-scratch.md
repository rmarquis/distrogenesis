+++
title = "Linux From Scratch"
description = "A book that teaches how a Linux system works by having you build one from source."
[extra]
logo = "linux-from-scratch.svg"
logo_alt = "Linux From Scratch logo"
website = "https://www.linuxfromscratch.org"
motto = "True understanding comes from building it yourself."
first_release = "1999"
model = "Versioned book, from a rolling development edition"
cadence = "Twice a year (March, September)"
support = "None: you maintain what you build"
reviewed = 2026-12-19
+++

## Overview

Linux From Scratch is not a distribution but a book. It explains, step by step, how to compile a complete Linux system from source code, beginning with a temporary toolchain and ending with a system that boots. There is no package manager and no installer: the reader types every command. Gerard Beekmans wrote the first version in 1999, and the book has since taught many readers how a Linux system fits together.

## Development model

{% set model = load_data(path="data/models/linux-from-scratch.toml") %}
{{ <model m={model} /> }}
{{ <model_legend m={model} /> }}

The editors update the **development book** continuously as upstream projects release new versions. Since version 13.0, it covers systemd only; the variant with SysV init remains at 12.4. Twice a year, they freeze the book, build it end to end, and release it as a numbered version. A companion book, **Beyond LFS**, adds desktops, servers, and applications. There are no updates to install: when you want newer software, you rebuild it yourself.

## Governance

A small group of editors, led by Bruce Dubbs, maintains the books. Discussion and support happen on the project's mailing lists.

## Quality assurance

Before each release, the editors build the whole book from start to finish, largely automating the work with the ALFS tool jhalfs. They check that each package version compiles and passes its own test suite.

## History

Gerard Beekmans found existing distributions hard to understand, so he built his own system by hand and wrote down the steps for others.

<div class="timeline">
  <div class="timeline-item"><span class="timeline-year">1999</span> Gerard Beekmans publishes the first LFS book.</div>
  <div class="timeline-item"><span class="timeline-year">2002</span> Beyond Linux From Scratch (BLFS) begins.</div>
  <div class="timeline-item"><span class="timeline-year">2015</span> A systemd edition is published alongside the SysV book.</div>
  <div class="timeline-item"><span class="timeline-year">2023</span> LFS 12.0 released.</div>
  <div class="timeline-item"><span class="timeline-year">2026</span> LFS 13.0 is published for systemd only.</div>
</div>

## Lineage

- **Comes from:** no distribution; Gerard Beekmans wrote down how he built his own system.
- **Led to:** companion books rather than distributions: Beyond LFS (desktops and servers) and Automated LFS (scripted builds).

## Compared with

- **[Gentoo](@/gentoo.md):** both compile everything, but Gentoo automates the work with Portage, while LFS has you do it by hand.
- **[Arch](@/arch.md):** Arch's minimal install teaches you the system; LFS goes further and has you build the system itself.
- **[Slackware](@/slackware.md):** both are simple and traditional, but Slackware gives you binaries and security updates.

## Personality

{{ <character slug="linux-from-scratch" /> }}

<details class="prompt"><summary>Image prompt</summary>

```text
A 48-year-old Black man with broad face and deep brown skin with warm undertones, salt-and-pepper close-cropped beard with individual silver wire hairs catching light against black, shaved smooth dark scalp with faint sheen, rich warm brown eyes infinitely patient and crinkling deeply at corners, thick expressive eyebrows, wire-rimmed reading glasses on a cord around neck with tarnished thin metal frames, large calloused hands with fingers slightly stained with thermal paste and ink, wearing a well-worn chestnut brown wide-wale corduroy jacket with genuine dark brown leather elbow patches hand-stitched with visible cream thread and no logos, dusty blue chambray button-down shirt with softened collar slightly frayed and sleeves rolled to mid-forearm, simple woven earth-tone cord bracelet on right wrist, relaxed-fit warm tan cotton twill khakis with gentle drape, comfortable tan suede walking shoes with thick crepe rubber soles and natural hemp laces, standing in a teaching laboratory with exposed brick walls painted warm cream, late-afternoon golden sunlight through tall sash windows with dark wood frames casting long pools across worn hardwood floor, multiple computers in various stages of construction with colored tape dots, wheeled whiteboards with hand-drawn system architecture diagrams in blue and green marker, bookshelves with cloth-bound programming texts in burgundy forest green and navy, heavy oak teacher's desk with green leather blotter and transparent-case desktop computer, ceramic mug in solid warm brown with abstract geometric pattern on stack of documentation, trailing potted ivy, cartoonish but realistic digital illustration style, professional character design, clean lines, soft shading, warm academic browns and educational blues color palette with cream and forest green accents, warm directional golden-hour lighting, patient educator mood
```

</details>

## Sources

Official documentation:

- [About LFS](https://www.linuxfromscratch.org/lfs/)
- [The book](https://www.linuxfromscratch.org/lfs/view/stable-systemd/)
- [Foreword: how LFS began](https://www.linuxfromscratch.org/lfs/view/stable/prologue/foreword.html)
- [Release news](https://www.linuxfromscratch.org/news.html)
- [Beyond LFS](https://www.linuxfromscratch.org/blfs/)
- [Automated LFS and jhalfs](https://www.linuxfromscratch.org/alfs/)
