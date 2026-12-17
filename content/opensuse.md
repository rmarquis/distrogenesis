+++
title = "openSUSE"
description = "The community Linux distribution built around openQA, rolling Tumbleweed releases, and the stable Leap series."
+++

<div class="distro-header">
  <div class="distro-header-logo"><img src="../logos/opensuse.svg" alt="openSUSE logo"></div>
  <div class="distro-header-phrase">"Good tools should feel natural."</div>
</div>

<dl class="glance">
  <div><dt>Model</dt><dd>Rolling (Tumbleweed) + point release (Leap)</dd></div>
  <div><dt>Cadence</dt><dd>Daily snapshots; Leap minor yearly</dd></div>
  <div><dt>Support</dt><dd>Tumbleweed: current only; Leap: ~2 years</dd></div>
  <div><dt>Lineage</dt><dd>Slackware → SUSE → shares its codebase with SLE</dd></div>
</dl>

## Overview

openSUSE is the community project sponsored by SUSE. It ships two distributions from one development pipeline: **Tumbleweed**, a tested rolling release, and **Leap**, a stable release that shares its core with SUSE Linux Enterprise. Its tools are used far beyond openSUSE: the Open Build Service builds packages for many distributions, and openQA tests Fedora and Debian as well.

## Development model

<div class="distro-model">
  <div class="model-row">
    <div class="model-node rolling">Factory</div>
    <div class="model-arrow">→</div>
    <div class="model-node">openQA</div>
    <div class="model-arrow">→</div>
    <div class="model-node rolling">Tumbleweed</div>
  </div>
  <div class="model-label">↓ snapshot every few years</div>
  <div class="model-row">
    <div class="model-node lts">SUSE Linux Enterprise core</div>
    <div class="model-arrow">→</div>
    <div class="model-node">Leap = SLE core + community packages</div>
  </div>
</div>
<p class="model-caption">One pipeline, two products; Leap and SLE share the same base binaries.</p>

All development goes into **Factory**. Changes are grouped in staging projects, built on the Open Build Service, and tested by openQA; only snapshots that pass are published as **Tumbleweed**, several times a week. Every few years SUSE takes a Factory snapshot as the base of a new **SUSE Linux Enterprise** major version. **Leap** is built from that same SLE base, using the identical binary packages, plus thousands of community packages on top. Leap 16 follows SLES 16, with a new minor release each year.

## Governance

The openSUSE Board, elected by project members, handles community matters; its chair is appointed by SUSE. Technical decisions are made by package maintainers and the release managers for Tumbleweed and Leap.

## Quality assurance

openQA installs and exercises every Tumbleweed snapshot in virtual machines, clicking through screens like a user would; failing snapshots never ship. Btrfs snapshots let users roll back a bad update from the boot menu.

## History

SUSE began in 1992 in Nuremberg, selling a German edition of Slackware before building its own distribution. The community project opened in 2005.

<div class="timeline">
  <div class="timeline-item"><span class="timeline-year">1994</span> First S.u.S.E. Linux release, based on Slackware.</div>
  <div class="timeline-item"><span class="timeline-year">2005</span> Novell launches the openSUSE project.</div>
  <div class="timeline-item"><span class="timeline-year">2014</span> Tumbleweed becomes the tested rolling release of Factory.</div>
  <div class="timeline-item"><span class="timeline-year">2015</span> Leap 42.1, the first release built on an SLE base.</div>
  <div class="timeline-item"><span class="timeline-year">2021</span> Leap 15.3 ships the exact same binaries as SLE 15 SP3.</div>
  <div class="timeline-item"><span class="timeline-year">2025</span> Leap 16.0 released, based on SLES 16.</div>
</div>

## Compared with

- **Fedora:** both are corporate-sponsored community projects, but Fedora is *upstream* of RHEL, while Leap *shares* SLE's binaries.
- **Arch:** both roll, but Tumbleweed is gated by openQA, not by maintainers alone.
- **Debian:** Leap is stable like Debian, but takes its base from an enterprise product instead of freezing its own.

## Personality

<div class="character-card">
  <div class="character-portrait">
    <img src="../pics/opensuse.png" alt="Klaus &quot;Gecko&quot; Weber (openSUSE)">
  </div>
  <div class="character-description">

### Klaus "Gecko" Weber

A 31-year-old automation engineer from Bavaria who spends weekends in the Alps and weekdays making machines test other machines. He is friendly, unhurried, and hums folk tunes while he works. Klaus would rather automate a check than do it twice, and he shares every tool he builds.

  </div>
</div>

<details class="prompt"><summary>Image prompt</summary>

```text
A 31-year-old German man with fair skin and faint freckles across nose and cheekbones, thick tousled slightly wavy blonde hair in casual European style with platinum tips and darker honey roots falling across forehead, bright blue eyes framed by prominent radiating laugh lines crinkling into crescents, light unruly eyebrows, straight nose with slight pinkness, wide easy mouth with straight white teeth, medium athletic build with broad shoulders and tanned forearms, wearing a well-fitted rich forest green brushed cotton flannel shirt with subtle twill texture unbuttoned at collar over a heather grey fine jersey cotton tee, sleeves rolled to mid-forearm, dark raw indigo denim jeans slim cuffed to reveal weathered brown leather hiking boots with thick Vibram soles cracked into a beautiful patina and rawhide laces, simple leather cord bracelet with single wooden bead on right wrist, standing in a converted craftsman apartment top floor with exposed dark walnut wooden ceiling beams with visible grain and knotholes, warm white plaster walls with hanging pothos and spider plants in terracotta and ceramic pots, heavy oak worktable with dovetail joints and precision tools, mechanical keyboard with custom round earth-tone keycaps, widescreen monitor with green-on-black terminal, warm golden afternoon light through large dark-green-framed windows illuminating dust motes and casting long soft-edged shadows across wide-plank pine floor, half-finished woodworking project with shavings curling like wooden feathers, potted ferns crowding windowsill with lace-pattern fronds, cartoonish but realistic digital illustration style, professional character design, clean lines, soft shading, openSUSE green (#73BA25) and warm wood and forest green color palette with honey and sage accents, warm natural afternoon lighting, approachable craftsman warmth mood
```

</details>
