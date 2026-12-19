+++
title = "Ubuntu"
description = "A distribution that helped bring Linux to mainstream users and built its own infrastructure and releases on top of Debian."
[extra]
logo = "ubuntu.svg"
logo_alt = "Ubuntu logo"
website = "https://www.ubuntu.com"
motto = "Technology should serve everyone, not just the experts."
first_release = "2004; built from Debian"
model = "Time-based release, with LTS"
cadence = "Every 6 months; LTS every 2 years"
support = "Interim 9 months; LTS 5 years, up to 15 with Pro"
reviewed = 2026-12-19
+++

## Overview

Mark Shuttleworth's company, Canonical, created Ubuntu in 2004 to make Debian easy to install and predictable to run. Ubuntu ships on a fixed calendar and names its releases by year and month (24.04 is April 2024). It is common on cloud servers and developer laptops, and it is the default in the Windows Subsystem for Linux (WSL). It started as a Debian derivative but now runs its own infrastructure, archive, and release process.

## Development model

{% set model = load_data(path="data/models/ubuntu.toml") %}
{{ <model m={model} /> }}
{{ <model_legend m={model} /> }}

Each cycle begins by importing packages from **Debian unstable**. Ubuntu developers add their own changes and stop importing at the Debian Import Freeze; feature, interface, and kernel freezes follow. The release ships in April or October, whether or not every feature made it. As in Debian, automated tests act as a gate: a package moves from the "proposed" pocket to the release only after it passes them. The April release of every even year is an **LTS**, with five years of standard support. Ubuntu Pro extends it to ten, and a paid add-on to fifteen. Interim releases last nine months.

## Governance

Canonical employs most core developers and has the final say; historically, Mark Shuttleworth held a tie-breaking role. A Technical Board oversees technical policy, and a Community Council oversees the community.

## Quality assurance

Updates to released versions follow the Stable Release Update process: each fix needs a test case and must be verified before it is published. Updates are then phased: they reach a growing share of users, so that a bad one can be stopped early.

## History

In 2004, Shuttleworth gathered a team of Debian developers to ship a desktop Linux that "just works", on time and for free.

<div class="timeline">
  <div class="timeline-item"><span class="timeline-year">2004</span> Ubuntu 4.10 "Warty Warthog" released.</div>
  <div class="timeline-item"><span class="timeline-year">2006</span> Ubuntu 6.06 is the first LTS release.</div>
  <div class="timeline-item"><span class="timeline-year">2011</span> Unity becomes the default desktop.</div>
  <div class="timeline-item"><span class="timeline-year">2016</span> Snap packages introduced; Ubuntu powers the first Windows Subsystem for Linux.</div>
  <div class="timeline-item"><span class="timeline-year">2017</span> Ubuntu drops Unity and returns to GNOME.</div>
  <div class="timeline-item"><span class="timeline-year">2023</span> Ubuntu Pro extends LTS support, free for personal use.</div>
</div>

## Lineage

- **Comes from:** Debian, whose unstable branch still supplies most of its packages.
- **Led to:** Linux Mint, Pop!_OS, elementary OS, and official flavors such as Kubuntu.

## Compared with

- **[Debian](@/debian.md):** both use the same packages and tools, but Ubuntu releases on a fixed calendar, Debian "when it's ready".
- **[Fedora](@/fedora.md):** both release every six months, but Fedora has no long-term releases.
- **[RHEL](@/rhel.md):** both promise about ten years of support, but the first five years of Ubuntu LTS updates are free for everyone.

## Personality

{{ <character slug="ubuntu" /> }}

<details class="prompt"><summary>Image prompt</summary>

```text
A 28-year-old Black woman with warm deep brown skin that glows under warm lighting, naturally tight curly hair in a neat professional afro with defined coils catching light at every angle like dark obsidian springs, large expressive dark brown eyes that crinkle when smiling, full lips in a genuine open smile with a slight gap between front teeth, energetic athletic build, wearing a structured soft orange blazer in brushed cotton twill with subtle geometric lapel pin in matte gold and purple enamel shaped as abstract interlocking form, crisp white organic-cotton t-shirt with relaxed crew neck underneath, dark indigo jeans with clean hem hitting above ankle, comfortable white leather sneakers with gum soles and perforated toe caps, canvas messenger bag with bold color-blocked panels in solid orange and deep purple and abstract geometric fabric patches sewn at seams, no text or logos, standing at a white standing desk in a vibrant co-working space converted from a 1920s warehouse with original soaring timber beams, floor-to-ceiling industrial windows flooding golden late-morning sunlight, abundant tropical plants in terracotta and ceramic pots, dual monitors showing colorful wireframes and calendars, solid-color sticky notes in orange and purple and cream on monitor bezels, framed community photographs on exposed brick, acoustic felt panels in warm ochre, pour-over coffee setup on walnut side table, cartoonish but realistic digital illustration style, professional character design, clean lines, soft shading, Ubuntu orange (#E95420) and purple (#772953) and cream (#FFF8E7) and white (#FFFFFF) and ochre (#CC7722) color palette, warm bright natural window lighting with golden sun rays and plant shadows, welcoming inclusive energetic optimistic mood
```

</details>

## Sources

Official documentation:

- [Release cycle and support](https://ubuntu.com/about/release-cycle)
- [How a release is made](https://ubuntu.com/project/docs/release-team/release-cycle/)
- [Proposed migration](https://ubuntu.com/project/docs/how-ubuntu-is-made/processes/proposed-migration/)
- [Stable Release Updates](https://ubuntu.com/project/docs/SRU/stable-release-updates/)
- [Governance](https://ubuntu.com/community/docs/governance)
