+++
title = "Alpine Linux"
description = "A minimalist, security-first Linux distribution widely used as a base for container images."
[extra]
logo = "alpine.svg"
logo_alt = "Alpine Linux logo"
website = "https://www.alpinelinux.org"
motto = "Less surface area, fewer problems."
first_release = "2005"
model = "Point release, from rolling edge"
cadence = "Every 6 months (May, November)"
support = "2 years for main packages"
reviewed = 2026-12-19
+++

## Overview

Alpine is a small, security-minded distribution. It builds on musl libc and BusyBox instead of the usual glibc and GNU tools, manages packages with its own apk, and runs OpenRC instead of systemd. Natanael Copa started it in 2005 for routers and firewalls. Its base container image is only a few megabytes, which later made it a popular base for Docker images.

## Development model

{% set model = load_data(path="data/models/alpine.toml") %}
{{ <model m={model} /> }}
{{ <model_legend m={model} /> }}

All changes land in **edge**, a rolling branch built from the aports git repository. Every May and November, the project cuts a **stable branch** (3.21, 3.22…) from edge and releases it. From then on it receives only security and bug fixes, published as point releases. Packages in the main repository are supported for two years; those in the community repository, only until the next stable release.

## Governance

In 2021, the project set up an Alpine Council, its highest authority, which handles organization and donors, and a Technical Steering Committee for day-to-day technical decisions. Volunteers do most of the work, and sponsors donate the infrastructure.

## Quality assurance

CI builds and tests every merge request to aports on all supported architectures. Packages are compiled with hardening flags, and the small default install leaves less to attack.

## History

Alpine began as a fork of LEAF, a router distribution, and grew from embedded devices into a common base for containers.

<div class="timeline">
  <div class="timeline-item"><span class="timeline-year">2005</span> Natanael Copa starts Alpine as a fork of LEAF.</div>
  <div class="timeline-item"><span class="timeline-year">2010</span> Alpine 2.0 released.</div>
  <div class="timeline-item"><span class="timeline-year">2014</span> Alpine 3.0 switches from uClibc to musl.</div>
  <div class="timeline-item"><span class="timeline-year">2016</span> Docker moves its official images toward Alpine.</div>
  <div class="timeline-item"><span class="timeline-year">2017</span> postmarketOS builds a phone OS on Alpine.</div>
  <div class="timeline-item"><span class="timeline-year">2021</span> Technical Steering Committee and Council formed.</div>
</div>

## Lineage

- **Comes from:** LEAF, a distribution for routers and firewalls.
- **Led to:** postmarketOS (phones) and many container images.

## Compared with

- **[Debian](@/debian.md):** both cut stable releases from a rolling branch, but Alpine does so every six months, Debian about every two years.
- **[Fedora](@/fedora.md):** both release every six months, but Alpine supports its main packages about twice as long.
- **[Arch](@/arch.md):** Alpine's edge rolls as Arch does, but most Alpine users run the stable branches.

## Personality

{{ <character slug="alpine" /> }}

<details class="prompt"><summary>Image prompt</summary>

```text
A 27-year-old Indian woman with warm brown skin with golden undertone and faint freckles across her nose, short-cropped black hair buzzed close on the sides with textured length on top, large dark brown observant eyes constantly scanning, thick straight eyebrows, slightly upturned nose, wide expressive mouth in a knowing half-smile, compact wiry athletic build with strong forearms and narrow shoulders, thin silver helix piercing in left ear, wearing a plain white heavyweight organic cotton crew-neck t-shirt, unlined matte black nylon windbreaker with no branding, slim-fit black Japanese raw selvedge denim jeans with faint wear patterns, lightweight charcoal approach shoes with gum rubber soles, matte black digital watch with blank face, small olive-drab canvas crossbody bag with brass clasp, standing in a 180-square-foot tiny house interior with light vertical-grain pine walls and honey-toned glow, fold-out ash desk with matte-black laptop and bright blue coiled ethernet cable running to a ventilated server closet with blinking LED lights, stainless steel water bottle with geometric diamond texture, large window showing snow-capped mountain peaks in late afternoon light, warm wood-filtered daylight with 3000K LED ceiling strip, cartoonish but realistic digital illustration style, professional character design, clean lines, soft shading, Alpine Linux blue (#0D597F) and white and pine-wood color palette with charcoal and olive accents, warm natural cabin lighting, alert minimalist mood
```

</details>

## Sources

Official documentation:

- [About Alpine](https://alpinelinux.org/about/)
- [Release branches](https://alpinelinux.org/releases/)
- [Repositories](https://wiki.alpinelinux.org/wiki/Repositories)
- [Alpine Council](https://docs.alpinelinux.org/governance/0.1b/Teams/council.html)
- [Technical Steering Committee](https://docs.alpinelinux.org/governance/0.1b/Teams/tsc.html)
- [Alpine 3.0 announcement](https://alpinelinux.org/posts/alpine-3.0.0-released/)
