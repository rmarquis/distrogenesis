+++
title = "SUSE Linux Enterprise"
description = "Enterprise Linux stabilized through engineering excellence, rigorous quality assurance, and long-term commercial support."
+++

<div class="distro-header">
  <div class="distro-header-logo"><img src="../logos/suse.svg" alt="SUSE Linux Enterprise logo"></div>
  <div class="distro-header-phrase">"Engineering excellence is non-negotiable."</div>
</div>

<dl class="glance">
  <div><dt>Model</dt><dd>Enterprise major + service packs / minor releases</dd></div>
  <div><dt>Cadence</dt><dd>Major every several years, update yearly</dd></div>
  <div><dt>Support</dt><dd>10+ years, extended with LTSS</dd></div>
  <div><dt>Lineage</dt><dd>openSUSE Factory → SLE ↔ shares its codebase with Leap</dd></div>
</dl>

## Overview

SUSE Linux Enterprise (SLE) is SUSE's commercial distribution, with SUSE Linux Enterprise Server (SLES) as its main product. It is strong in Europe, on mainframes (IBM Z), and as the reference platform for SAP. Unlike most enterprise distributions, its base is shared openly: openSUSE Leap is built from the same binary packages.

## Development model

<div class="distro-model">
  <div class="model-row">
    <div class="model-node rolling">openSUSE Factory</div>
    <div class="model-arrow">→</div>
    <div class="model-node">snapshot</div>
    <div class="model-arrow">→</div>
    <div class="model-node lts">SLE N core</div>
    <div class="model-arrow">→</div>
    <div class="model-node lts">SLES N.x</div>
  </div>
  <div class="model-label">The same core also builds openSUSE Leap</div>
</div>
<p class="model-caption">SLE and Leap are two products built on one shared base.</p>

A new major version starts from a snapshot of **openSUSE Factory**, the same development tree that feeds Tumbleweed. SUSE stabilizes it into the **SLE core**, which then receives one feature update a year. SLE 15 called these service packs (SP1 to SP7); SLES 16, released in 2025, calls them minor releases (16.0, 16.1…). Each major version is supported for a decade or more, and Long Term Service Pack Support keeps an older update level alive. **openSUSE Leap** is built from the same core binaries, so a fix in SLE reaches Leap too.

## Governance

SLE is a product: SUSE product management and engineering decide its contents. SUSE has been owned by the investment firm EQT since 2019. Community input reaches SLE through openSUSE Factory and through upstream projects.

## Quality assurance

openQA, which SUSE created, tests every build. Releases are certified for SAP workloads, major hardware vendors, and security standards such as Common Criteria and FIPS 140. Maintenance updates go through the same automated testing before release.

## History

SUSE started in Nuremberg in 1992 and sold its first enterprise server product in 2000, two years before Red Hat.

<div class="timeline">
  <div class="timeline-item"><span class="timeline-year">1992</span> SUSE founded in Nuremberg.</div>
  <div class="timeline-item"><span class="timeline-year">2000</span> SUSE Linux Enterprise Server first released, initially for IBM mainframes.</div>
  <div class="timeline-item"><span class="timeline-year">2003</span> Novell acquires SUSE.</div>
  <div class="timeline-item"><span class="timeline-year">2018</span> SLE 15 shares its core with openSUSE Leap 15.</div>
  <div class="timeline-item"><span class="timeline-year">2019</span> EQT acquires SUSE; it becomes independent again.</div>
  <div class="timeline-item"><span class="timeline-year">2025</span> SLES 16 released, with yearly minor releases replacing service packs.</div>
</div>

## Compared with

- **RHEL:** the same enterprise model, but RHEL's free rebuilds come from outside companies; SLE's comes from its own community (Leap).
- **openSUSE Leap:** the same base binaries, community-supported and free.
- **Ubuntu LTS:** a similar ten-year horizon, but built from Debian on a fixed calendar.

## Personality

<div class="character-card">
  <div class="character-portrait">
    <img src="../pics/suse.png" alt="Ingrid Hoffmann">
  </div>
  <div class="character-description">

### Ingrid Hoffmann

A 45-year-old engineering director from Germany: composed, exact, and never in a hurry. She raises one finger when she makes a point, and the room goes quiet. Ingrid signs off on nothing she hasn't seen tested, and once she signs, it stays supported for longer than most companies last.

  </div>
</div>

<details class="prompt"><summary>Image prompt</summary>

```text
A 45-year-old German woman with fair cool-toned skin and faint experience lines at eye corners, precisely styled silver-blonde elegant chignon at nape with platinum and pale gold catching cool morning light like brushed metal, sharp blue eyes framed by precisely shaped ash-blonde brows assessing with strategic acuity, oval face with defined jawline, straight narrow nose, lips in muted rose-mauve, tall slender build with elongated neck and upright carriage, wearing an expertly tailored charcoal wool-silk blend suit with subtle lighter grey pinstripes and refined matte finish, single-breasted jacket with nipped waist and structured shoulders fastened with one dark mother-of-pearl button, muted sage silk blouse with soft liquid sheen and modern standing collar, straight-leg charcoal trousers breaking cleanly over designer black leather almond-toe pumps with slender 3.5-inch matte heel, small white gold hoop earrings and slim white gold bracelet on left wrist without engraving, thin rectangular silver titanium reading glasses resting on desk, standing in a glass-walled executive office in modern sustainable corporate campus with panoramic German countryside views of rolling green hills patchwork fields and distant forests under pale morning sky, cool clear northern European morning light with faint blue quality, massive tempered glass desk on brushed steel supports with dual monitors showing abstract data dashboards, matte black wireless keyboard, single perfect white orchid in cylindrical frosted glass vase, polished warm grey concrete floor, dark ash wood low cabinet with abstract geometric ceramic pieces in white and grey, precision pour-over coffee setup on side table, cartoonish but realistic digital illustration style, professional character design, clean lines, soft shading, SUSE green (#0C322C) and silver and charcoal color palette with muted sage and white accents, cool clear morning light, executive precision and authority mood
```

</details>
