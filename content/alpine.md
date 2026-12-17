+++
title = "Alpine Linux"
description = "A minimalist, security-first Linux distribution that became the de facto standard for container base images."
+++

<div class="distro-header">
  <div class="distro-header-logo"><img src="../logos/alpine.svg" alt="Alpine Linux logo"></div>
  <div class="distro-header-phrase">"Less surface area, fewer problems."</div>
</div>

<dl class="glance">
  <div><dt>Model</dt><dd>Point release, from rolling edge</dd></div>
  <div><dt>Cadence</dt><dd>Every 6 months (May, November)</dd></div>
  <div><dt>Support</dt><dd>2 years for main packages</dd></div>
  <div><dt>Lineage</dt><dd>LEAF → Alpine → postmarketOS, most container images</dd></div>
</dl>

## Overview

Alpine is a small, security-minded distribution built on musl libc and BusyBox instead of the usual glibc and GNU tools. A base container image is only a few megabytes, which made Alpine the default base for Docker images. It uses its own package manager, apk, and OpenRC instead of systemd. Natanael Copa started it in 2005 for routers and firewalls.

## Development model

<div class="distro-model">
  <div class="model-row">
    <div class="model-node rolling">edge</div>
    <div class="model-arrow">→</div>
    <div class="model-node">branch</div>
    <div class="model-arrow">→</div>
    <div class="model-node lts">v3.N</div>
    <div class="model-arrow">→</div>
    <div class="model-node">3.N.1, 3.N.2…</div>
  </div>
</div>
<p class="model-caption">A rolling edge branch, with a stable branch cut from it twice a year.</p>

All changes land in **edge**, a rolling branch built from the aports git repository. Every May and November a **stable branch** (3.21, 3.22…) is cut from edge and released. Stable branches only receive security and bug fixes, published as point releases. Packages in the main repository are supported for two years; packages in the community repository only until the next stable release.

## Governance

Since 2021 a Technical Steering Committee makes technical decisions and an Alpine Council handles organization and finances. Most work is done by volunteers, with infrastructure donated by sponsors.

## Quality assurance

Every merge request to aports is built and tested in CI for all supported architectures. Packages are compiled with hardening flags, and the small default install keeps the attack surface low.

## History

Alpine began as a fork of LEAF, a router distribution, and grew from embedded devices into the default base of the container world.

<div class="timeline">
  <div class="timeline-item"><span class="timeline-year">2005</span> Natanael Copa starts Alpine as a fork of LEAF.</div>
  <div class="timeline-item"><span class="timeline-year">2010</span> Alpine 2.0 released.</div>
  <div class="timeline-item"><span class="timeline-year">2014</span> Alpine 3.0 switches from uClibc to musl.</div>
  <div class="timeline-item"><span class="timeline-year">2016</span> Docker moves its official images toward Alpine.</div>
  <div class="timeline-item"><span class="timeline-year">2017</span> postmarketOS builds a phone OS on Alpine.</div>
  <div class="timeline-item"><span class="timeline-year">2021</span> Technical Steering Committee and Council formed.</div>
</div>

## Compared with

- **Debian:** both cut stable releases from a rolling branch, but Alpine does it every six months, not every two years.
- **Fedora:** the same six-month rhythm, but Alpine's main packages are supported twice as long.
- **Arch:** Alpine's edge rolls like Arch, but most users run the stable branches.

## Personality

<div class="character-card">
  <div class="character-portrait">
    <img src="../pics/alpine.png" alt="River &quot;Compact&quot; Singh">
  </div>
  <div class="character-description">

### River "Compact" Singh

A 27-year-old security engineer who lives in a 180-square-foot tiny house in the mountains and climbs on weekends. She owns nothing she doesn't use, answers with a single nod, and checks every exit when she walks into a room. For River, everything you add is something else to defend.

  </div>
</div>

<details class="prompt"><summary>Image prompt</summary>

```text
A 27-year-old Indian woman with warm brown skin with golden undertone and faint freckles across her nose, short-cropped black hair buzzed close on the sides with textured length on top, large dark brown observant eyes constantly scanning, thick straight eyebrows, slightly upturned nose, wide expressive mouth in a knowing half-smile, compact wiry athletic build with strong forearms and narrow shoulders, thin silver helix piercing in left ear, wearing a plain white heavyweight organic cotton crew-neck t-shirt, unlined matte black nylon windbreaker with no branding, slim-fit black Japanese raw selvedge denim jeans with faint wear patterns, lightweight charcoal approach shoes with gum rubber soles, matte black digital watch with blank face, small olive-drab canvas crossbody bag with brass clasp, standing in a 180-square-foot tiny house interior with light vertical-grain pine walls and honey-toned glow, fold-out ash desk with matte-black laptop and bright blue coiled ethernet cable running to a ventilated server closet with blinking LED lights, stainless steel water bottle with geometric diamond texture, large window showing snow-capped mountain peaks in late afternoon light, warm wood-filtered daylight with 3000K LED ceiling strip, cartoonish but realistic digital illustration style, professional character design, clean lines, soft shading, Alpine Linux blue (#0D597F) and white and pine-wood color palette with charcoal and olive accents, warm natural cabin lighting, alert minimalist mood
```

</details>
