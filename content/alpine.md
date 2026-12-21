+++
title = "Alpine Linux"
description = "A small, security-minded distribution, best known as a base for container images."
[extra]
logo = "alpine.svg"
logo_alt = "Alpine Linux logo"
website = "https://www.alpinelinux.org"
motto = "Less surface area, fewer problems."
first_release = "2005"
model = "Point release, from rolling edge"
cadence = "Every 6 months (May, November)"
support = "2 years for main packages"
security = "Package maintainers"
limits = "With community packages, upgrade every six months."
coverage = [
  { what = "main", time = "2 years", solid = 2 },
  { what = "community", time = "6 months", solid = 0.5 },
]
tracker = { name = "Tracker", url = "https://security.alpinelinux.org/" }
reviewed = 2026-12-21
+++

## Overview

Alpine is tiny: its base container image is only a few megabytes, which made it a popular base for Docker images. That came later, though. Natanael Copa started it in 2005 for routers and firewalls.

It also leaves out some of the usual parts. Alpine uses musl libc and BusyBox instead of glibc and the GNU tools, and [OpenRC instead of systemd](@/glossary.md#init-system). Its [package manager](@/glossary.md#package-manager), apk, is its own.

## Development model

{% set model = load_data(path="data/models/alpine.toml") %}
{{ <model m={model} /> }}
{{ <model_legend m={model} /> }}

All changes land in **edge**, a [rolling branch](@/glossary.md#rolling-release) built from the aports git repository. Every May and November, the project cuts a [**stable branch**](@/glossary.md#branch) (3.21, 3.22…) from edge and releases it. After that, the branch gets only security and bug fixes, published as [point releases](@/glossary.md#point-release).

How long a package is supported depends on its repository. Those in main get two years. Those in community are supported only until the next stable release.

## Governance

The project set up two bodies in 2021. The Alpine Council is the highest authority and handles organization and donors. The Technical Steering Committee makes the day-to-day technical decisions. Volunteers do most of the work, and sponsors donate the infrastructure.

## Quality assurance

CI builds and tests every merge request to aports on all supported architectures. For security, packages are compiled with hardening flags, and the small default install leaves less to attack.

## Security maintenance

Support depends on the repository. Packages in `main` get fixes for about two years. Those in `community`, the larger one, get them only until the next stable release, about six months later. If you use `community`, plan to upgrade every time.

After that, a fix may still be made on request if a patch exists. A public tracker lists the known vulnerabilities in each branch.

## History

Alpine began as a fork of LEAF, a router distribution. From embedded devices, it grew into a common base for containers.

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

- **[Debian](@/debian.md):** Alpine cuts a stable release from its rolling branch every six months. Debian does it about every two years, after a long freeze.
- **[Fedora](@/fedora.md):** They release at the same pace, but Alpine supports the packages in its main repository for about twice as long.
- **[Arch](@/arch.md):** edge is Alpine's answer to Arch, a branch that always rolls. Most Alpine users run a stable branch instead.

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
- [Security tracker](https://security.alpinelinux.org/)
