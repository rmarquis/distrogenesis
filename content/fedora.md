+++
title = "Fedora"
description = "The community distribution, upstream of RHEL, where new open source technologies are developed, tested, and refined."
[extra]
logo = "fedora.svg"
logo_alt = "Fedora logo"
website = "https://www.fedoraproject.org"
motto = "What if this crazy idea works?"
first_release = "2003; Red Hat Linux: 1994"
model = "Time-based release, from rolling Rawhide"
cadence = "Every 6 months (April, October)"
support = "~13 months per release"
reviewed = 2026-12-19
+++

## Overview

Fedora is the community distribution sponsored by Red Hat, and often where new Linux technologies first reach users: systemd, Wayland by default, PipeWire, Btrfs by default on desktops. It ships free software, apart from some firmware, tracks upstream closely, and builds several editions (Workstation, Server, CoreOS, Atomic desktops) from the same packages. Every few years, a Fedora release becomes the seed of the next RHEL.

## Development model

{% set model = load_data(path="data/models/fedora-rhel.toml") %}
{{ <model m={model} focus="fedora" /> }}
{{ <model_legend m={model} /> }}

All development lands in **Rawhide**, a rolling branch that never stops. About two months before each release, a new branch is cut from Rawhide; it goes through a Beta and a final freeze, then ships as **Fedora N**. Each release receives updates until about a month after release N+2 ships, or roughly 13 months. Significant changes need an approved Change Proposal with an owner and a deadline. Every three years or so, a Fedora release is forked into **CentOS Stream**, which becomes the next **RHEL**. That makes Fedora RHEL's upstream.

## Governance

The Fedora Council sets the direction, led by the Fedora Project Leader, a Red Hat employee. FESCo, an elected engineering committee, approves technical changes. Most contributors are volunteers; Red Hat funds the infrastructure and many core developers.

## Quality assurance

Every update passes through Bodhi before it reaches users: testers vote on it by giving it "karma", and automated tests, including openQA, check it. Releases must meet written criteria, and a public go/no-go meeting decides whether each one ships or slips.

## History

Fedora replaced the free Red Hat Linux in 2003, when Red Hat split its offering in two: a community distribution and the commercial RHEL.

<div class="timeline">
  <div class="timeline-item"><span class="timeline-year">2003</span> Fedora Core 1 released.</div>
  <div class="timeline-item"><span class="timeline-year">2007</span> Fedora 7 merges Core and Extras into one community repository.</div>
  <div class="timeline-item"><span class="timeline-year">2011</span> Fedora 15 is among the first distributions to use systemd by default.</div>
  <div class="timeline-item"><span class="timeline-year">2014</span> Fedora 21 introduces Workstation, Server and Cloud editions.</div>
  <div class="timeline-item"><span class="timeline-year">2016</span> Fedora 25 makes Wayland the default session.</div>
  <div class="timeline-item"><span class="timeline-year">2024</span> Fedora 40 becomes the basis of CentOS Stream 10 and RHEL 10.</div>
</div>

## Lineage

- **Comes from:** Red Hat Linux, which it replaced in 2003.
- **Led to:** CentOS Stream and RHEL, Amazon Linux 2023, Bazzite (gaming), Fedora Asahi Remix (Macs with Apple chips).

## Compared with

- **[RHEL](@/rhel.md):** RHEL is Fedora code years later, frozen and supported for a decade.
- **[Ubuntu](@/ubuntu.md):** both release every six months, but Ubuntu adds an LTS release every two years; Fedora has none.
- **[Arch](@/arch.md):** both ship new software early, but Fedora batches it into versioned releases, while Arch delivers it continuously.

## Personality

{{ <character slug="fedora" /> }}

<details class="prompt"><summary>Image prompt</summary>

```text
A 25-year-old Latinx person with light olive skin and faint natural flush on high cheekbones, thick medium-length wavy brown hair slightly tousled with individual waves catching light, pushed back with a simple matte black hair clip, warm brown eyes wide and bright with idea-spark framed by dark lashes and slightly asymmetrical expressive eyebrows, narrow nose with slight bump, full mouth with a small gap between front teeth showing in a quick grin, lean wiry build with long fingers, faded acne scars across jaw, wearing a deep Fedora blue (#294172) technical mid-weight cotton-poly blend hoodie with smooth outer face and soft brushed interior, asymmetric matte gunmetal zipper angling from left shoulder to right hip, oversized structured hood brim, heather grey merino wool base layer visible at collar with fine ribbed texture, dark indigo raw selvedge denim jeans cuffed twice revealing charcoal wool socks with subtle geometric diamond patterns, charcoal knit running shoes with bright white soles and single electric blue accent line, simple black silicone smartwatch band with blank dark display showing abstract geometric data visualizations, standing in a trendy studio loft with polished concrete floors and natural tan woven jute rug, entire wall covered in whiteboards with overlapping architectural diagrams flowcharts and abstract schematic drawings in blue green and black marker shapes and connecting lines, matte black steel and reclaimed wood standing desk with ultrawide monitor, 3D-printed prototype drone frame in white PLA, breadboard with snaking wires, Raspberry Pi cluster in transparent acrylic case with blinking LEDs, cool blue-white LED ceiling strips mixed with warm adjustable architect's lamp, large industrial windows showing twilight campus scene outside with indigo sky, cartoonish but realistic digital illustration style, professional character design, clean lines, soft shading, Fedora blue (#294172) and white and electric blue color palette with charcoal and warm wood accents, high-contrast innovation mood
```

</details>

## Sources

Official documentation:

- [Release life cycle](https://docs.fedoraproject.org/en-US/releases/lifecycle/)
- [Submitting a Change](https://docs.fedoraproject.org/en-US/program_management/changes_guide/)
- [Updates policy](https://docs.fedoraproject.org/en-US/fesco/Updates_Policy/)
- [Release criteria](https://fedoraproject.org/wiki/Fedora_Release_Criteria)
- [Go/No-Go meeting](https://fedoraproject.org/wiki/Go_No_Go_Meeting)
- [Fedora Council](https://docs.fedoraproject.org/en-US/council/)
- [FESCo](https://docs.fedoraproject.org/en-US/fesco/)
- [Past release schedules](https://fedoraproject.org/wiki/Releases/HistoricalSchedules)
