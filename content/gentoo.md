+++
title = "Gentoo Linux"
description = "A rolling distribution you compile yourself, with Portage and a say in which features each package includes."
[extra]
logo = "gentoo.svg"
logo_alt = "Gentoo Linux logo"
website = "https://www.gentoo.org"
motto = "Build it yourself to truly understand it."
first_release = "1999 as Enoch; Gentoo since 2002"
model = "Rolling release, source-based"
cadence = "Continuous; weekly install tarballs"
support = "Current packages only"
security = "Security team and package maintainers"
limits = "Advisories cover only stable packages and omit the kernel."
coverage = [
  { what = "Current packages", time = "while you update", rolling = true },
]
tracker = { name = "Advisories", url = "https://security.gentoo.org/glsa" }
reviewed = 2026-12-21
+++

## Overview

On Gentoo, you normally [compile your software](@/glossary.md#building-from-source) on your own machine. The Portage [package manager](@/glossary.md#package-manager) does the work, and USE flags let you turn optional features on or off in every package. Two systems built from the same tree can end up very different. If you would rather not compile, Gentoo has also offered prebuilt binary packages since 2023.

Daniel Robbins created the project in 1999. ChromeOS still builds with Portage today.

## Development model

{% set model = load_data(path="data/models/gentoo.toml") %}
{{ <model m={model} /> }}
{{ <model_legend m={model} /> }}

Each package is described by an **ebuild**, a build recipe in the shared Gentoo git repository. A new version first enters as **testing** (keyworded <code>~amd64</code>, <code>~arm64</code>…). If about 30 days go by without serious bugs, the maintainer asks the architecture team to mark it **stable**. Most users run stable and opt into testing for individual packages.

Gentoo has no releases. Install media are fresh snapshots of the tree, and system-wide changes arrive as new profiles, such as the 23.0 profiles.

## Governance

The developers elect a seven-member Council every year, and it makes the technical decisions. Legal and financial matters are moving from the Gentoo Foundation to Software in the Public Interest (SPI).

## Quality assurance

A QA team enforces the packaging policy, helped by automated tools that scan the tree (pkgcheck, CI on pull requests). Before a package is marked stable, arch testers build it and try it out.

## Security maintenance

The security team tracks vulnerabilities, and package maintainers commit the fixes, usually as a new version. The team sets itself deadlines by severity, from 3 days for the most critical to 40 for trivial ones, and then publishes an advisory (GLSA).

Advisories cover stable packages on the main architectures. They don't cover the kernel, or packages that exist only in the testing branch. You also have to install the update, which often means compiling it.

## History

The project began in 1999 as Enoch Linux. Daniel Robbins later renamed it after the gentoo penguin and released version 1.0 in 2002.

<div class="timeline">
  <div class="timeline-item"><span class="timeline-year">1999</span> Daniel Robbins starts Enoch Linux.</div>
  <div class="timeline-item"><span class="timeline-year">2002</span> Gentoo 1.0 released.</div>
  <div class="timeline-item"><span class="timeline-year">2004</span> Robbins leaves; the non-profit Gentoo Foundation is formed.</div>
  <div class="timeline-item"><span class="timeline-year">2009</span> Google releases Chromium OS, built with Portage.</div>
  <div class="timeline-item"><span class="timeline-year">2015</span> The package tree moves from CVS to git.</div>
  <div class="timeline-item"><span class="timeline-year">2023</span> Official binary packages for amd64 and arm64.</div>
</div>

## Lineage

- **Comes from:** Enoch Linux, its own earlier name.
- **Led to:** ChromeOS, Flatcar Container Linux (container servers), Calculate Linux.

## Compared with

- **[Arch](@/arch.md):** Arch sends everyone the same binaries at the same time. Gentoo marks packages stable one by one, and you choose how each is built.
- **[NixOS](@/nixos.md):** NixOS also builds from recipes, but the aim is to get the same result every time, so one build can be cached for everyone. Gentoo is more about building it your way.
- **[Linux From Scratch](@/linux-from-scratch.md):** LFS teaches you to build a system by hand. Gentoo automates those steps, so you can live with the result.

## Personality

{{ <character slug="gentoo" /> }}

<details class="prompt"><summary>Image prompt</summary>

```text
A 29-year-old man of mixed Central Asian and Slavic heritage with prominent cheekbones and a determined jaw, warm bronze skin, shoulder-length black hair tied in a loose practical ponytail with escaped framing strands, intense steel-grey eyes tracking with calculating precision, lean wiry build, fingers with faint thermal paste residue worked into cuticles, wearing a fitted black softshell jacket with articulated elbows and matte black waterproof zippers over a seamless merino wool quarter-zip base layer, black ripstop nylon cargo pants with organized tool pockets, matte black leather steel-toed boots with Vibram soles and speed-lace eyelets, heavy-duty canvas apron with geometric purple-stitched reinforcement panels forming angular abstract patterns, no text or logos, standing in an immaculate converted garage workshop with white epoxy resin floor, royal purple anti-fatigue mats, aluminum workbenches with purple ESD-safe matting, custom liquid cooling systems with transparent acrylic reservoirs filled with vivid violet coolant, wall-mounted server rack with tidy blinking indicator lights, color-coded foam tool organizers in pegboard with exact silhouette cutouts, multiple high-end graphics cards on open test benches, bright full-spectrum LED panel lighting overhead, cartoonish but realistic digital illustration style, professional character design, clean lines, soft shading, Gentoo purple (#54487A) and black (#0D0D0D) and violet (#8A2BE2) and white (#FFFFFF) color palette, bright even laboratory lighting with crisp shadows and purple accent reflections, focused perfectionist craftsman mood
```

</details>

## Sources

Official documentation:

- [About Gentoo](https://www.gentoo.org/get-started/about/)
- [USE flags](https://wiki.gentoo.org/wiki/USE_flag)
- [Stable requests](https://wiki.gentoo.org/wiki/Stable_request)
- [Council (GLEP 39)](https://www.gentoo.org/glep/glep-0039.html)
- [Quality Assurance project](https://wiki.gentoo.org/wiki/Project:Quality_Assurance)
- [Gentoo and SPI](https://www.gentoo.org/news/2024/04/10/SPI-associated-project.html)
- [Binary packages](https://www.gentoo.org/news/2023/12/29/Gentoo-binary.html)
- [Vulnerability treatment policy](https://www.gentoo.org/support/security/vulnerability-treatment-policy.html)
- [Security advisories](https://security.gentoo.org/glsa)
