+++
title = "SUSE Linux Enterprise"
description = "SUSE's commercial Linux distribution, built from openSUSE Factory, rigorously tested, and supported for the long term."
[extra]
logo = "suse.svg"
logo_alt = "SUSE Linux Enterprise logo"
website = "https://www.suse.com/products/server/"
motto = "Engineering excellence is non-negotiable."
first_release = "2000; built from openSUSE"
model = "Enterprise major + service packs / minor releases"
cadence = "Major every several years, update yearly"
support = "10+ years, extended with LTSS"
+++

## Overview

SUSE Linux Enterprise (SLE) is SUSE's commercial distribution; its main product is SUSE Linux Enterprise Server (SLES). It is strong in Europe, on mainframes (IBM Z), and as the reference platform for SAP. Unlike most enterprise distributions, SLE shares its base openly: openSUSE Leap is built from the same binary packages.

## Development model

{% set model = load_data(path="data/models/opensuse-sle.toml") %}
{{ <model m={model} focus="sle" /> }}
{{ <model_legend m={model} /> }}

A new major version starts from a snapshot of **openSUSE Factory**, the same development tree that feeds Tumbleweed. SUSE stabilizes the snapshot into the **SLE core**, which then receives one feature update a year. SLE 15 called these updates service packs (SP1 to SP7); SLES 16, released in 2025, calls them minor releases (16.0, 16.1…). SUSE supports each major version for a decade or more, and Long Term Service Pack Support (LTSS) keeps an older update level alive. **openSUSE Leap** is built from the same core binaries, so a fix in SLE reaches Leap too.

## Governance

SLE is a product: SUSE's product managers and engineers decide what goes in. The investment firm EQT has owned SUSE since 2019. The community influences SLE through openSUSE Factory and through upstream projects.

## Quality assurance

openQA, which SUSE created, tests every build, and maintenance updates go through the same automated testing before release. Releases are certified for SAP workloads, for major vendors' hardware, and against security standards such as Common Criteria and FIPS 140.

## History

SUSE started in Nuremberg in 1992. It sold its first enterprise server product in 2000, two years before Red Hat did.

<div class="timeline">
  <div class="timeline-item"><span class="timeline-year">1992</span> SUSE founded in Nuremberg.</div>
  <div class="timeline-item"><span class="timeline-year">2000</span> SUSE Linux Enterprise Server first released, initially for IBM mainframes.</div>
  <div class="timeline-item"><span class="timeline-year">2003</span> Novell acquires SUSE.</div>
  <div class="timeline-item"><span class="timeline-year">2018</span> SLE 15 shares its core with openSUSE Leap 15.</div>
  <div class="timeline-item"><span class="timeline-year">2019</span> EQT acquires SUSE; it becomes independent again.</div>
  <div class="timeline-item"><span class="timeline-year">2025</span> SLES 16 released, with yearly minor releases replacing service packs.</div>
</div>

## Lineage

- **Comes from:** openSUSE Factory, from which each major version is built.
- **Led to:** openSUSE Leap, which reuses its binaries; and SUSE Linux Micro, a small, read-only system for containers and edge devices.

## Compared with

- **RHEL:** both follow the same enterprise model, but RHEL's free rebuilds come from outside companies, while SLE's free counterpart, Leap, comes from its own community.
- **openSUSE Leap:** both use the same base binaries, but Leap is free and supported by its community.
- **Ubuntu LTS:** both offer support for about ten years, but Ubuntu is built from Debian and releases on a fixed calendar.

## Personality

<div class="character-card">
  <div class="character-portrait">
    <img src="../pics/suse.png" alt="Ingrid Hoffmann">
  </div>
  <div class="character-description">

### Ingrid Hoffmann

<p class="trait">Trusts procedure: nothing ships untested, everything is certified.</p>

A 45-year-old engineering director from Germany: composed, exact, and never in a hurry. She raises one finger when she makes a point, and the room goes quiet. Ingrid signs off on nothing she hasn't seen tested, and once she signs, it stays supported for longer than most companies last.

  </div>
</div>

<details class="prompt"><summary>Image prompt</summary>

```text
A 45-year-old German woman with fair cool-toned skin and faint experience lines at eye corners, precisely styled silver-blonde elegant chignon at nape with platinum and pale gold catching cool morning light like brushed metal, sharp blue eyes framed by precisely shaped ash-blonde brows assessing with strategic acuity, oval face with defined jawline, straight narrow nose, lips in muted rose-mauve, tall slender build with elongated neck and upright carriage, wearing an expertly tailored charcoal wool-silk blend suit with subtle lighter grey pinstripes and refined matte finish, single-breasted jacket with nipped waist and structured shoulders fastened with one dark mother-of-pearl button, muted sage silk blouse with soft liquid sheen and modern standing collar, straight-leg charcoal trousers breaking cleanly over designer black leather almond-toe pumps with slender 3.5-inch matte heel, small white gold hoop earrings and slim white gold bracelet on left wrist without engraving, thin rectangular silver titanium reading glasses resting on desk, standing in a glass-walled executive office in modern sustainable corporate campus with panoramic German countryside views of rolling green hills patchwork fields and distant forests under pale morning sky, cool clear northern European morning light with faint blue quality, massive tempered glass desk on brushed steel supports with dual monitors showing abstract data dashboards, matte black wireless keyboard, single perfect white orchid in cylindrical frosted glass vase, polished warm grey concrete floor, dark ash wood low cabinet with abstract geometric ceramic pieces in white and grey, precision pour-over coffee setup on side table, cartoonish but realistic digital illustration style, professional character design, clean lines, soft shading, SUSE green (#0C322C) and silver and charcoal color palette with muted sage and white accents, cool clear morning light, executive precision and authority mood
```

</details>
