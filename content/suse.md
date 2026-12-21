+++
title = "SUSE Linux Enterprise (SLE)"
description = "SUSE's commercial distribution, built from openSUSE Factory and supported for a decade or more."
[extra]
logo = "suse.svg"
logo_alt = "SUSE Linux Enterprise logo"
website = "https://www.suse.com/products/server/"
motto = "Engineering excellence is non-negotiable."
first_release = "2000; built from openSUSE"
model = "Enterprise major + service packs / minor releases"
cadence = "Major every several years, update yearly"
support = "10+ years, extended with LTSS/LTS"
security = "SUSE, for subscribers"
limits = "Move to a newer minor release within two years, or pay for LTS. In Package Hub, SUSE covers only critical issues."
coverage = [
  { what = "Major release", time = "10 years, more with LTS", solid = 10, more = true },
]
tracker = { name = "CVE database", url = "https://www.suse.com/security/cve/" }
reviewed = 2026-12-21
+++

## Overview

SUSE Linux Enterprise (SLE) is what SUSE sells, mainly as SUSE Linux Enterprise Server (SLES). It is strong in Europe, on mainframes (IBM Z), and as a platform for SAP.

Most enterprise distributions keep their base to themselves. SLE shares it: openSUSE Leap is built from the same binary packages.

## Development model

{% set model = load_data(path="data/models/opensuse-sle.toml") %}
{{ <model m={model} focus="sle" /> }}
{{ <model_legend m={model} /> }}

A new major version starts from a snapshot of **openSUSE Factory**, the tree that also feeds Tumbleweed. SUSE stabilizes it into the **SLE core**, which then gets one feature update a year. In SLE 15, these updates were called service packs (SP1 to SP7). Since SLES 16, released in 2025, they are minor releases (16.0, 16.1…).

SUSE supports each major version for a decade or more. Customers who need to stay on an older update level can pay for [long-term support](@/glossary.md#lts) (LTSS, called LTS since SLES 16). **openSUSE Leap** uses the same core binaries, so a fix in SLE reaches Leap too.

## Governance

SLE is a product, and SUSE's product managers and engineers decide what goes in. SUSE itself has belonged to the investment firm EQT since 2019. The community has its say earlier, in openSUSE Factory and in the [upstream projects](@/glossary.md#upstream-and-downstream).

## Quality assurance

SUSE created openQA and uses it to test every build. Maintenance updates go through the same [automated tests](@/glossary.md#automated-gate) before they are released. Releases are also certified for SAP workloads, for major vendors' hardware, and against security standards such as Common Criteria and FIPS 140.

## Security maintenance

SUSE's own security team handles vulnerabilities, and the fixes come with the subscription. They are mostly [backported](@/glossary.md#backport), so an update rarely changes how a program behaves. Each minor release has its own end date, so you have to move to the next one or pay for longer support.

Package Hub, which adds community packages, is separate from the product. SUSE undertakes to see that known critical security issues are addressed there, but other updates are up to the community.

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
- **Led to:** openSUSE Leap, which reuses its binaries, and SUSE Linux Micro (containers and edge devices).

## Compared with

- **[RHEL](@/rhel.md):** The business model is the same. If you want the system without paying, RHEL's free rebuilds come from outside companies, while SLE's counterpart, Leap, comes from its own community.
- **[openSUSE Leap](@/opensuse.md):** The base binaries are identical. With SLE you pay for SUSE's support; with Leap you rely on the community.
- **[Ubuntu LTS](@/ubuntu.md):** Ubuntu can also be supported for ten years or more. It is built from Debian, though, and you know the date of the next LTS in advance.

## Personality

{{ <character slug="suse" /> }}

<details class="prompt"><summary>Image prompt</summary>

```text
A 45-year-old German woman with fair cool-toned skin and faint experience lines at eye corners, precisely styled silver-blonde elegant chignon at nape with platinum and pale gold catching cool morning light like brushed metal, sharp blue eyes framed by precisely shaped ash-blonde brows assessing with strategic acuity, oval face with defined jawline, straight narrow nose, lips in muted rose-mauve, tall slender build with elongated neck and upright carriage, wearing an expertly tailored charcoal wool-silk blend suit with subtle lighter grey pinstripes and refined matte finish, single-breasted jacket with nipped waist and structured shoulders fastened with one dark mother-of-pearl button, muted sage silk blouse with soft liquid sheen and modern standing collar, straight-leg charcoal trousers breaking cleanly over designer black leather almond-toe pumps with slender 3.5-inch matte heel, small white gold hoop earrings and slim white gold bracelet on left wrist without engraving, thin rectangular silver titanium reading glasses resting on desk, standing in a glass-walled executive office in modern sustainable corporate campus with panoramic German countryside views of rolling green hills patchwork fields and distant forests under pale morning sky, cool clear northern European morning light with faint blue quality, massive tempered glass desk on brushed steel supports with dual monitors showing abstract data dashboards, matte black wireless keyboard, single perfect white orchid in cylindrical frosted glass vase, polished warm grey concrete floor, dark ash wood low cabinet with abstract geometric ceramic pieces in white and grey, precision pour-over coffee setup on side table, cartoonish but realistic digital illustration style, professional character design, clean lines, soft shading, SUSE green (#0C322C) and silver and charcoal color palette with muted sage and white accents, cool clear morning light, executive precision and authority mood
```

</details>

## Sources

Official documentation:

- [SLES 16.0 release notes](https://documentation.suse.com/releasenotes/sles/html/releasenotes_sles_16.0/index.html)
- [Product lifecycle](https://www.suse.com/lifecycle/)
- [Support policy](https://www.suse.com/support/policy-products/)
- [Security certifications](https://www.suse.com/support/security/certifications/)
- [Package Hub support](https://packagehub.suse.com/support/)
- [Product security](https://www.suse.com/support/security/)
- [CVE database](https://www.suse.com/security/cve/)
