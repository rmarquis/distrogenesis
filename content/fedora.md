+++
title = "Fedora"
description = "Fedora is the community-driven upstream innovation platform where new open source technologies are developed, tested, and refined."
+++

<div class="distro-header">
  <div class="distro-header-logo"><img src="../logos/fedora.svg" alt="Fedora logo"></div>
  <div class="distro-header-phrase">"What if this crazy idea works?"</div>
</div>

<dl class="glance">
  <div><dt>Model</dt><dd>Time-based release, from rolling Rawhide</dd></div>
  <div><dt>Cadence</dt><dd>Every 6 months (April, October)</dd></div>
  <div><dt>Support</dt><dd>~13 months per release</dd></div>
  <div><dt>Lineage</dt><dd>Red Hat Linux → upstream of CentOS Stream and RHEL</dd></div>
</dl>

## Overview

Fedora is the community distribution sponsored by Red Hat, and the place where new Linux technologies reach users first: systemd, Wayland by default, PipeWire, Btrfs by default on desktops. It is free software only, tracks upstream closely, and ships several editions (Workstation, Server, CoreOS, Atomic desktops) from the same package base. Every few years, a Fedora release becomes the seed of the next RHEL.

## Development model

<div class="distro-model">
  <div class="model-row">
    <div class="model-node rolling">Rawhide</div>
    <div class="model-arrow">→</div>
    <div class="model-node">Branched</div>
    <div class="model-arrow">→</div>
    <div class="model-node">Beta</div>
    <div class="model-arrow">→</div>
    <div class="model-node lts">Fedora N</div>
  </div>
  <div class="model-label">Every ~3 years: Rawhide → CentOS Stream → RHEL</div>
</div>
<p class="model-caption">Rawhide rolls continuously; a release branches off every six months.</p>

All development lands in **Rawhide**, a rolling branch that never stops. About two months before each release, Rawhide is branched; the branch goes through Beta and a final freeze, then ships as **Fedora N**. Each release receives updates until about a month after release N+2 ships, roughly 13 months. Significant changes need an approved Change Proposal with an owner and a deadline. Every three years or so, a Fedora release is forked into **CentOS Stream**, which becomes the next **RHEL**: Fedora is RHEL's upstream.

## Governance

The Fedora Council sets direction and is led by the Fedora Project Leader, a Red Hat employee. FESCo, an elected engineering committee, approves technical changes. Most contributors are volunteers; Red Hat funds infrastructure and many core developers.

## Quality assurance

Every update passes through Bodhi, where testers give it karma before it reaches users, and automated tests including openQA. Releases have written release criteria; a public go/no-go meeting decides whether a release ships or slips.

## History

Fedora replaced the free Red Hat Linux in 2003, when Red Hat split its offering into a community distribution and the commercial RHEL.

<div class="timeline">
  <div class="timeline-item"><span class="timeline-year">2003</span> Fedora Core 1 released.</div>
  <div class="timeline-item"><span class="timeline-year">2007</span> Fedora 7 merges Core and Extras into one community repository.</div>
  <div class="timeline-item"><span class="timeline-year">2011</span> Fedora 15 is the first major distribution to ship systemd.</div>
  <div class="timeline-item"><span class="timeline-year">2014</span> Fedora 21 introduces Workstation, Server and Cloud editions.</div>
  <div class="timeline-item"><span class="timeline-year">2016</span> Fedora 25 makes Wayland the default session.</div>
  <div class="timeline-item"><span class="timeline-year">2024</span> Fedora 40 becomes the basis of CentOS Stream 10 and RHEL 10.</div>
</div>

## Compared with

- **RHEL:** the same code years later, frozen and supported for a decade.
- **Ubuntu:** the same six-month rhythm, but Ubuntu adds two-yearly LTS releases; Fedora has none.
- **Arch:** both ship new software early; Fedora batches it into versioned releases, Arch delivers it continuously.

## Personality

<div class="character-card">
  <div class="character-portrait">
    <img src="../pics/fedora.png" alt="Alex Rivera">
  </div>
  <div class="character-description">

### Alex Rivera

A 25-year-old prototyper who can't sit still: pacing on calls, spinning in their chair, sprinting to the whiteboard when an idea lands. Their desk is covered in half-built experiments. Most fail, a few change everything, and Alex is fine with those odds. Whatever they build today, someone else will polish for a decade.

  </div>
</div>

<details class="prompt"><summary>Image prompt</summary>

```text
A 25-year-old Latinx person with light olive skin and faint natural flush on high cheekbones, thick medium-length wavy brown hair slightly tousled with individual waves catching light, pushed back with a simple matte black hair clip, warm brown eyes wide and bright with idea-spark framed by dark lashes and slightly asymmetrical expressive eyebrows, narrow nose with slight bump, full mouth with a small gap between front teeth showing in a quick grin, lean wiry build with long fingers, faded acne scars across jaw, wearing a deep Fedora blue (#294172) technical mid-weight cotton-poly blend hoodie with smooth outer face and soft brushed interior, asymmetric matte gunmetal zipper angling from left shoulder to right hip, oversized structured hood brim, heather grey merino wool base layer visible at collar with fine ribbed texture, dark indigo raw selvedge denim jeans cuffed twice revealing charcoal wool socks with subtle geometric diamond patterns, charcoal knit running shoes with bright white soles and single electric blue accent line, simple black silicone smartwatch band with blank dark display showing abstract geometric data visualizations, standing in a trendy studio loft with polished concrete floors and natural tan woven jute rug, entire wall covered in whiteboards with overlapping architectural diagrams flowcharts and abstract schematic drawings in blue green and black marker shapes and connecting lines, matte black steel and reclaimed wood standing desk with ultrawide monitor, 3D-printed prototype drone frame in white PLA, breadboard with snaking wires, Raspberry Pi cluster in transparent acrylic case with blinking LEDs, cool blue-white LED ceiling strips mixed with warm adjustable architect's lamp, large industrial windows showing twilight campus scene outside with indigo sky, cartoonish but realistic digital illustration style, professional character design, clean lines, soft shading, Fedora blue (#294172) and white and electric blue color palette with charcoal and warm wood accents, high-contrast innovation mood
```

</details>
