+++
title = "Red Hat Enterprise Linux (RHEL)"
description = "Red Hat's commercial distribution: Fedora, stabilized, certified, and supported for ten years."
[extra]
logo = "redhat.svg"
logo_alt = "Red Hat Enterprise Linux logo"
website = "https://www.redhat.com/en/technologies/linux-platforms/enterprise-linux"
motto = "Innovation means nothing if it can't ship."
first_release = "2002, from Red Hat Linux; built from Fedora since 2005"
model = "Enterprise major + minor releases"
cadence = "Major every ~3 years, minor every 6 months"
support = "10 years per major, more with add-ons"
security = "Red Hat, for subscribers"
limits = "Move to each new minor release, or pay for an add-on. Lower-severity issues may stay open. Excludes CodeReady Builder and EPEL."
coverage = [
  { what = "Most packages", time = "10 years, more with add-ons", solid = 10, more = true },
]
tracker = { name = "CVE database", url = "https://access.redhat.com/security/security-updates/cve" }
reviewed = 2026-12-21
+++

## Overview

RHEL is Red Hat's commercial distribution. The subscription pays for support, certifications, and a decade of updates. Red Hat starts from Fedora, freezes and hardens it, and then keeps it compatible for its entire life, so software certified on RHEL 9.0 still runs on RHEL 9.10. That is why so many enterprise software vendors use RHEL as a reference platform.

## Development model

{% set model = load_data(path="data/models/fedora-rhel.toml") %}
{{ <model m={model} focus="rhel" /> }}
{{ <model_legend m={model} /> }}

Every three years or so, Red Hat [forks](@/glossary.md#fork) a Fedora release into a new major version of **CentOS Stream**. RHEL 10, for example, came from Fedora 40. CentOS Stream is where Red Hat engineers and outside contributors land their changes, and it works as a running preview of the next **RHEL** minor release. Red Hat cuts one of those (N.1, N.2…) every six months.

Each major version gets five years of full support and five of maintenance. Customers who want to stay on certain minor releases for longer can add the Extended Life Cycle Premium.

## Governance

Red Hat, owned by IBM since 2019, decides what goes into RHEL. It is a product, not a community project. Outsiders can still influence it, either through Fedora, where the community governs, or by contributing to CentOS Stream.

## Quality assurance

No change lands in CentOS Stream until it passes [automated tests](@/glossary.md#automated-gate). Red Hat certifies each release with hardware and software vendors, and against security standards such as FIPS 140 and Common Criteria. The kernel ABI and core libraries stay stable for the whole of a major version.

## Security maintenance

Red Hat prepares the fixes and normally [backports](@/glossary.md#backport) them, so a package with an old version number may well be patched. During the ten years, its policy covers critical and important vulnerabilities, and moderate ones with a severity score (CVSS) of 7 or more. The others may stay unfixed.

Some Application Streams, the newer versions of languages and databases, are supported for less than ten years. Packages in CodeReady Linux Builder, a repository of development tools and libraries, are unsupported. EPEL, the popular repository of extra packages, is run by Fedora volunteers and is not covered by Red Hat support.

## History

Red Hat started selling boxed Linux in 1994. In 2002, it derived a paid enterprise edition from it, which became RHEL. A year later, it ended Red Hat Linux itself, and Fedora took over as the free distribution. Since RHEL 4, in 2005, each major version has been built from Fedora. Other enterprise vendors use the same model today.

<div class="timeline">
  <div class="timeline-item"><span class="timeline-year">1995</span> Red Hat Linux introduces the RPM package format.</div>
  <div class="timeline-item"><span class="timeline-year">2002</span> First enterprise release, Red Hat Linux Advanced Server 2.1.</div>
  <div class="timeline-item"><span class="timeline-year">2003</span> Red Hat Linux ends; Fedora and RHEL take its place.</div>
  <div class="timeline-item"><span class="timeline-year">2019</span> IBM acquires Red Hat.</div>
  <div class="timeline-item"><span class="timeline-year">2020</span> CentOS Stream, now upstream of RHEL, replaces CentOS Linux.</div>
  <div class="timeline-item"><span class="timeline-year">2025</span> RHEL 10 released, based on CentOS Stream 10.</div>
</div>

## Lineage

- **Comes from:** Fedora, through CentOS Stream. The first versions were built from Red Hat Linux.
- **Led to:** free rebuilds: formerly CentOS Linux, now Rocky Linux and AlmaLinux; also Oracle Linux.

## Compared with

- **[Fedora](@/fedora.md):** Fedora shows you what RHEL may look like in a few years. It moves every six months, and each release lasts about a year.
- **[SUSE Linux Enterprise](@/suse.md):** This is RHEL's closest counterpart. SUSE's community distribution, openSUSE Leap, ships the same binaries as the paid product; Fedora does not.
- **[Debian](@/debian.md):** Debian is just as serious about stability, but volunteers do the work and there is no subscription.

## Personality

{{ <character slug="rhel" /> }}

<details class="prompt"><summary>Image prompt</summary>

```text
A 38-year-old Caucasian woman with symmetrical refined face and warm ivory skin with subtle freckles across cheekbones, shoulder-length auburn hair in a sleek professional lob with deep side part moving as a single glossy unit reflecting copper and gold in sunset light, sharp green eyes framed by precisely groomed dark brows assessing and calculating, full lips in muted rose with composed neutral expression, nearly 5'10" tall with upright commanding posture, strong manicured hands, wearing an impeccably tailored charcoal Super 120s wool suit with fine lighter grey pinstripes and subtle sheen, jacket nipped at waist with structured shoulders and no vents, cream silk blouse with fluid drape and concealed button placket pooling at collarbone, wide-leg charcoal wool trousers breaking perfectly over conservative black leather pumps with modest 3-inch pointed toe polished to mirror finish, simple pearl stud earrings and slim brushed silver bangle on left wrist, structured deep burgundy leather tote bag with no monogram or text beside her, standing in a thirty-second-floor corner office with floor-to-ceiling windows wrapping two walls showing city skyline at golden hour with buildings in amber and rose and sky from peach to deep violet, polished cream marble floors with grey veining, massive dark walnut executive desk with leather inlay, dual monitors with abstract enterprise data visualizations in cool blues and greens, single abstract matte white ceramic sculpture, orchid in simple white ceramic pot, warm sunset light flooding through windows casting dramatic long shadows across marble supplemented by recessed halogen spot pools, low cognac brown leather sofa against inner wall, cartoonish but realistic digital illustration style, professional character design, clean lines, soft shading, Red Hat red (#CC0000) and charcoal and cream color palette with burgundy and gold accents, warm golden-hour directional lighting, authoritative executive excellence mood
```

</details>

## Sources

Official documentation:

- [Life cycle](https://access.redhat.com/support/policy/updates/errata)
- [Release dates](https://access.redhat.com/articles/3078)
- [Application compatibility](https://access.redhat.com/articles/rhel10-abi-compatibility)
- [Security certifications](https://access.redhat.com/articles/2918071)
- [About CentOS Stream](https://docs.centos.org/centos-stream-docs/)
- [CentOS Stream contributor's guide](https://docs.centos.org/centos-stream-docs/contributors-guide/)
- [Application Streams and CodeReady Linux Builder](https://access.redhat.com/node/5587261)
- [Backporting security fixes](https://access.redhat.com/security/updates/backporting)
- [EPEL FAQ](https://docs.fedoraproject.org/en-US/epel/epel-faq/)
- [CVE database](https://access.redhat.com/security/security-updates/cve)
