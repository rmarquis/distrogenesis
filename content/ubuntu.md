+++
title = "Ubuntu"
description = "Debian's packages on a fixed calendar, with Canonical's own infrastructure, releases, and long-term support."
[extra]
logo = "ubuntu.svg"
logo_alt = "Ubuntu logo"
website = "https://www.ubuntu.com"
motto = "Technology should serve everyone, not just the experts."
first_release = "2004; built from Debian"
model = "Time-based release, with LTS"
cadence = "Every 6 months; LTS every 2 years"
support = "Interim 9 months; LTS 5 years, up to 15 with Pro"
security = "Canonical for main; the community for universe, or Canonical with Pro"
limits = "Pro is free for personal use on up to five machines."
coverage = [
  { what = "LTS, main", time = "5 years, 10 with Pro", solid = 5, light = 10, more = true },
  { what = "LTS, universe", time = "best effort, 10 years with Pro", light = 10 },
  { what = "Interim, main", time = "9 months", solid = 0.75 },
]
tracker = { name = "Tracker", url = "https://ubuntu.com/security/cves" }
reviewed = 2026-12-21
+++

## Overview

Mark Shuttleworth's company, Canonical, created Ubuntu in 2004 to make Debian easy to install and predictable to run. Releases follow a fixed calendar and are named after their year and month, so 24.04 came out in April 2024.

You will find it on cloud servers and developer laptops, and it is what the Windows Subsystem for Linux (WSL) installs by default. It began as a Debian [derivative](@/glossary.md#fork), but the infrastructure, the archive, and the release process are now its own.

## Development model

{% set model = load_data(path="data/models/ubuntu.toml") %}
{{ <model m={model} /> }}
{{ <model_legend m={model} /> }}

Each cycle begins by importing packages from **Debian unstable**. Ubuntu developers add their own changes until the Debian Import Freeze stops the flow, and feature, interface, and kernel [freezes follow](@/glossary.md#freeze). The release then ships in April or October, even if some features have to wait. As in Debian, a package leaves the "proposed" pocket only after it passes [automated tests](@/glossary.md#automated-gate).

In even years, the April release is an [**LTS**](@/glossary.md#lts), with five years of standard support. Ubuntu Pro extends that to ten, and a paid add-on to fifteen. The interim releases last nine months.

## Governance

Canonical employs most of the core developers and has the final say. Historically, Mark Shuttleworth held a tie-breaking role. A Technical Board oversees technical policy, and a Community Council looks after the community.

## Quality assurance

Once a version is out, fixes follow the Stable Release Update process: each one needs a test case, and someone must verify it before it is published. Even then, it reaches only some users at first. The share grows over time, so a bad update can be stopped before everyone has it.

## Security maintenance

What you get depends on where a package comes from. Canonical's security team maintains `main`, the smaller set at the core of the system, free for the five years of an LTS. The much larger `universe` is left to the community, unless you use Ubuntu Pro, which extends Canonical's work to it. Pro is free for personal use on up to five machines.

Most fixes are [backported](@/glossary.md#backport). A few packages, such as Firefox and PostgreSQL, get new versions instead.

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

- **[Debian](@/debian.md):** The packages and tools will look familiar. What changes is the calendar: Ubuntu's release dates are fixed, and Debian's are not.
- **[Fedora](@/fedora.md):** Fedora also releases every six months, but it has nothing like an LTS. Ubuntu lets you stay on one release for five years.
- **[RHEL](@/rhel.md):** With either one, you can keep the same release for about ten years. RHEL sells that as a subscription; Ubuntu LTS gives everyone the first five years free, for the packages in `main`.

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
- [Security team FAQ](https://wiki.ubuntu.com/SecurityTeam/FAQ)
- [Expanded Security Maintenance](https://ubuntu.com/security/esm)
- [Security tracker](https://ubuntu.com/security/cves)
