+++
title = "Fedora"
description = "Red Hat's community distribution: new Linux technology early, a release every six months, and the starting point for RHEL."
[extra]
logo = "fedora.svg"
logo_alt = "Fedora logo"
website = "https://www.fedoraproject.org"
motto = "What if this crazy idea works?"
first_release = "1994 as Red Hat Linux; Fedora since 2003"
model = "Time-based release, from rolling Rawhide"
cadence = "Every 6 months (April, October)"
support = "~13 months per release"
security = "Package maintainers"
limits = "Upgrade at least once a year."
coverage = [
  { what = "All packages", time = "13 months", solid = 1.08 },
]
tracker = { name = "Security updates", url = "https://bodhi.fedoraproject.org/updates/?type=security" }
reviewed = 2026-12-21
+++

## Overview

New Linux technology often reaches users through Fedora first. That was the case for [systemd](@/glossary.md#init-system), Wayland by default, PipeWire, and Btrfs by default on desktops. Red Hat sponsors the project and, every few years, starts the next RHEL from a Fedora release.

Fedora follows [upstream](@/glossary.md#upstream-and-downstream) closely and ships free software, apart from some firmware. Its editions, including Workstation, Server, CoreOS, and the [Atomic desktops](@/glossary.md#atomic), are all built from the same packages.

## Development model

{% set model = load_data(path="data/models/fedora-rhel.toml") %}
{{ <model m={model} focus="fedora" /> }}
{{ <model_legend m={model} /> }}

All development lands in **Rawhide**, a branch that never stops [rolling](@/glossary.md#rolling-release). About two months before a release, a [new branch](@/glossary.md#branch) is cut from it. That branch goes through a Beta and a [final freeze](@/glossary.md#freeze), then ships as **Fedora N**. It gets updates until about a month after release N+2, which works out to roughly 13 months.

Anyone who wants to make a significant change has to file a Change Proposal, with an owner and a deadline, and get it approved.

Every three years or so, Red Hat forks a Fedora release into **CentOS Stream**, where the next **RHEL** takes shape.

## Governance

The Fedora Council sets the direction. The Fedora Project Leader, who heads it, is a Red Hat employee. Technical changes are approved by FESCo, an elected engineering committee. Most contributors are volunteers, but Red Hat pays for the infrastructure and funds many of the core developers.

## Quality assurance

Updates go through a system called Bodhi before they reach users. Testers try them and vote with "karma", while openQA and other [automated tests](@/glossary.md#automated-gate) check them too. For a whole release, the project works through a written list of criteria and then holds a public go/no-go meeting. If the answer is no-go, the release slips.

## Security maintenance

Each package's maintainer prepares its fixes, either as a [backport](@/glossary.md#backport) or as a new upstream version. Security updates go through Bodhi like any other. Because releases are short-lived, most of the software is still maintained upstream, which leaves Fedora less to patch by itself.

The fixes stop when the release does, after about 13 months. Upgrading on time is part of staying secure.

## History

In 2003, Red Hat ended its free distribution, Red Hat Linux. Fedora took its place for the community, while paying customers were steered to RHEL, which had branched from Red Hat Linux a year earlier.

<div class="timeline">
  <div class="timeline-item"><span class="timeline-year">2003</span> Fedora Core 1 released.</div>
  <div class="timeline-item"><span class="timeline-year">2007</span> Fedora 7 merges Core and Extras into one community repository.</div>
  <div class="timeline-item"><span class="timeline-year">2011</span> Fedora 15 is among the first distributions to use systemd by default.</div>
  <div class="timeline-item"><span class="timeline-year">2014</span> Fedora 21 introduces Workstation, Server, and Cloud editions.</div>
  <div class="timeline-item"><span class="timeline-year">2016</span> Fedora 25 makes Wayland the default session.</div>
  <div class="timeline-item"><span class="timeline-year">2024</span> Fedora 40 becomes the basis of CentOS Stream 10 and RHEL 10.</div>
</div>

## Lineage

- **Comes from:** Red Hat Linux, which it replaced in 2003.
- **Led to:** CentOS Stream and RHEL, Amazon Linux 2023, Bazzite (gaming), Fedora Asahi Remix (Macs with Apple chips).

## Compared with

- **[RHEL](@/rhel.md):** RHEL starts as Fedora code, then Red Hat freezes it and supports it for a decade. A Fedora release lasts about 13 months.
- **[Ubuntu](@/ubuntu.md):** The six-month schedule is the same, but every two years Ubuntu also has an LTS release to settle on. Fedora has none, so plan to upgrade about once a year.
- **[Arch](@/arch.md):** Arch delivers new versions continuously, once they are packaged and tested. Fedora saves the big changes for its next release.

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
- [Security updates](https://bodhi.fedoraproject.org/updates/?type=security)
