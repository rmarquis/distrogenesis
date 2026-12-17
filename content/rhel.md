+++
title = "Red Hat Enterprise Linux (RHEL)"
description = "Red Hat Enterprise Linux (RHEL) is the commercial, stabilized enterprise Linux platform designed for mission-critical workloads, long-term support, and certified ecosystems."
+++

<div class="distro-header">
  <div class="distro-header-logo"><img src="../logos/redhat.svg" alt="Red Hat Enterprise Linux logo"></div>
  <div class="distro-header-phrase">"Innovation means nothing if it can't ship."</div>
</div>

<dl class="glance">
  <div><dt>Model</dt><dd>Enterprise major + minor releases</dd></div>
  <div><dt>Cadence</dt><dd>Major every ~3 years, minor every 6 months</dd></div>
  <div><dt>Support</dt><dd>10 years per major, more with add-ons</dd></div>
  <div><dt>Lineage</dt><dd>Fedora → CentOS Stream → RHEL → AlmaLinux, Rocky, Oracle Linux</dd></div>
</dl>

## Overview

RHEL is Red Hat's commercial distribution, sold as a subscription that includes support, certifications, and a decade of updates. It is built from Fedora, frozen and hardened, and kept compatible for its entire life: software certified on RHEL 9.0 still runs on RHEL 9.10. That predictability made it the reference platform for enterprise software vendors.

## Development model

<div class="distro-model">
  <div class="model-row">
    <div class="model-node rolling">Fedora Rawhide</div>
    <div class="model-arrow">→</div>
    <div class="model-node">Fedora N</div>
    <div class="model-arrow">→</div>
    <div class="model-node rolling">CentOS Stream N</div>
    <div class="model-arrow">→</div>
    <div class="model-node lts">RHEL N.0, N.1, N.2…</div>
  </div>
</div>
<p class="model-caption">Fedora is the upstream; CentOS Stream is where the next RHEL minor release is developed in public.</p>

Every three years or so, Red Hat forks a Fedora release into a new **CentOS Stream** major version: RHEL 10 came from Fedora 40. CentOS Stream is a continuously updated preview of the next **RHEL** minor release, and that is where Red Hat engineers and outside contributors land changes. A new minor release (N.1, N.2…) is cut from it every six months. Each major version gets five years of full support and five of maintenance; Extended Update Support lets customers stay on one minor release longer.

## Governance

RHEL is a product, not a community project: Red Hat, owned by IBM since 2019, decides what goes in. Outside input arrives through Fedora, where the community governs, and through contributions to CentOS Stream.

## Quality assurance

Changes to CentOS Stream are gated by automated tests before they land. Each release is certified with hardware and software vendors and against security standards such as FIPS 140 and Common Criteria. The kernel ABI and core libraries stay stable within a major version.

## History

Red Hat started selling boxed Linux in 1994. In 2003 it split its free distribution into the community Fedora and the paid RHEL, a model most enterprise vendors later followed.

<div class="timeline">
  <div class="timeline-item"><span class="timeline-year">1995</span> Red Hat Linux introduces the RPM package format.</div>
  <div class="timeline-item"><span class="timeline-year">2002</span> First enterprise release, Red Hat Linux Advanced Server 2.1.</div>
  <div class="timeline-item"><span class="timeline-year">2003</span> Red Hat Linux ends; Fedora and RHEL take its place.</div>
  <div class="timeline-item"><span class="timeline-year">2019</span> IBM acquires Red Hat.</div>
  <div class="timeline-item"><span class="timeline-year">2020</span> CentOS Linux is replaced by CentOS Stream, now upstream of RHEL.</div>
  <div class="timeline-item"><span class="timeline-year">2025</span> RHEL 10 released, based on CentOS Stream 10.</div>
</div>

## Compared with

- **Fedora:** the same code years earlier, released every six months and supported for about a year.
- **SUSE Linux Enterprise:** the same enterprise model, but its community sibling openSUSE Leap ships the same binaries.
- **Debian:** a similar promise of stability, delivered by volunteers with no subscription.

## Personality

<div class="character-card">
  <div class="character-portrait">
    <img src="../pics/redhat.png" alt="Victoria 'Vic' Thompson">
  </div>
  <div class="character-description">

### Victoria "Vic" Thompson

A 38-year-old executive who walks into boardrooms as if she owns them, because some of them she does. She is polished, unhurried, and impossible to bluff. Vic doesn't invent things; she decides which inventions are ready, signs her name under them, and guarantees them for ten years.

  </div>
</div>

<details class="prompt"><summary>Image prompt</summary>

```text
A 38-year-old Caucasian woman with symmetrical refined face and warm ivory skin with subtle freckles across cheekbones, shoulder-length auburn hair in a sleek professional lob with deep side part moving as a single glossy unit reflecting copper and gold in sunset light, sharp green eyes framed by precisely groomed dark brows assessing and calculating, full lips in muted rose with composed neutral expression, nearly 5'10" tall with upright commanding posture, strong manicured hands, wearing an impeccably tailored charcoal Super 120s wool suit with fine lighter grey pinstripes and subtle sheen, jacket nipped at waist with structured shoulders and no vents, cream silk blouse with fluid drape and concealed button placket pooling at collarbone, wide-leg charcoal wool trousers breaking perfectly over conservative black leather pumps with modest 3-inch pointed toe polished to mirror finish, simple pearl stud earrings and slim brushed silver bangle on left wrist, structured deep burgundy leather tote bag with no monogram or text beside her, standing in a thirty-second-floor corner office with floor-to-ceiling windows wrapping two walls showing city skyline at golden hour with buildings in amber and rose and sky from peach to deep violet, polished cream marble floors with grey veining, massive dark walnut executive desk with leather inlay, dual monitors with abstract enterprise data visualizations in cool blues and greens, single abstract matte white ceramic sculpture, orchid in simple white ceramic pot, warm sunset light flooding through windows casting dramatic long shadows across marble supplemented by recessed halogen spot pools, low cognac brown leather sofa against inner wall, cartoonish but realistic digital illustration style, professional character design, clean lines, soft shading, Red Hat red (#CC0000) and charcoal and cream color palette with burgundy and gold accents, warm golden-hour directional lighting, authoritative executive excellence mood
```

</details>
