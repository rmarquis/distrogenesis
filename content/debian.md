+++
title = "Debian"
description = "The volunteer-run distribution behind much of the Linux world, governed by its own constitution since 1998."
[extra]
logo = "debian.svg"
logo_alt = "Debian logo"
website = "https://www.debian.org"
motto = "Democracy requires transparency, and transparency requires trust."
first_release = "1993"
model = "Point release, fed by rolling branches"
cadence = "About every 2 years, \"when it's ready\""
support = "~3 years, 5 with LTS"
security = "Security team, then a separate LTS team"
limits = "Excludes some packages; minor issues may wait or stay open."
coverage = [
  { what = "main", time = "3 years, 5 with LTS", solid = 3, light = 5 },
]
tracker = { name = "Tracker", url = "https://security-tracker.debian.org/tracker/" }
reviewed = 2026-12-21
+++

## Overview

Debian is run by volunteers. Ian Murdock founded it in 1993, and two documents still bind it: the Social Contract and the Debian Free Software Guidelines. The project created the .deb format and APT, supports many hardware architectures, and underlies a large share of the Linux world.

Its stable release is conservative on purpose. Once published, it changes as little as possible.

## Development model

{% set model = load_data(path="data/models/debian.toml") %}
{{ <model m={model} /> }}
{{ <model_legend m={model} /> }}

Developers upload packages to **unstable**, nicknamed sid, which is never released. Work they are unsure about goes to **experimental** first. After a few days, a package moves from unstable to **testing** on its own, provided it builds on every release architecture, passes its [automated tests](@/glossary.md#automated-gate), and has no new release-critical bugs.

Roughly every two years, testing is [frozen](@/glossary.md#freeze) in stages while developers fix bugs, and then it becomes the new **stable**. From that point, stable gets only security updates and fixes for serious bugs, collected into a [point release](@/glossary.md#point-release) (13.1, 13.2…) every couple of months.

## Governance

Debian has had a Constitution since 1998. Members elect a Project Leader every year, and a Technical Committee settles technical disputes. Any developer can also propose a General Resolution, which goes to a vote of all members.

## Quality assurance

Testing must have no release-critical bugs: that is the release team's one rule. Several tools help to enforce it, including automated package tests (autopkgtest) and install and upgrade checks (piuparts). The [reproducible-builds](@/glossary.md#reproducible-build) effort adds another check.

## Security maintenance

The Debian Security Team supports each stable release for three years, and usually [backports](@/glossary.md#backport) fixes instead of shipping new versions. A separate group of volunteers and companies, the LTS team, then takes it to five years on the most common architectures. How many packages get proper support in that phase depends on the help the team receives.

Not every known vulnerability gets fixed. The team issues an advisory for the serious ones. Minor ones may wait for a [point release](@/glossary.md#point-release), or stay open if a fix isn't worth the risk or the effort.

Only the `main` archive is covered: `contrib` and `non-free` are not. Even in `main` there are exceptions. Programs built on QtWebEngine get no security support, and Go and Rust packages get only limited support, through point releases. To list the installed packages with limited or no support, install `debian-security-support` and run `check-support-status`.

In unstable, fixes come from each package's maintainer, and testing can get them later.

## History

Ian Murdock announced Debian as a distribution to be built "openly, in the spirit of Linux and GNU". The project has outlived its founder.

<div class="timeline">
  <div class="timeline-item"><span class="timeline-year">1993</span> Ian Murdock announces Debian.</div>
  <div class="timeline-item"><span class="timeline-year">1997</span> Social Contract and Free Software Guidelines adopted.</div>
  <div class="timeline-item"><span class="timeline-year">1999</span> Debian 2.1 "slink" ships APT.</div>
  <div class="timeline-item"><span class="timeline-year">2004</span> Ubuntu is created from Debian unstable.</div>
  <div class="timeline-item"><span class="timeline-year">2015</span> Debian 8 "jessie" switches to systemd.</div>
  <div class="timeline-item"><span class="timeline-year">2025</span> Debian 13 "trixie" released.</div>
</div>

## Lineage

- **Comes from:** no other distribution; Ian Murdock started it from scratch in 1993.
- **Led to:** Ubuntu, Raspberry Pi OS, Kali (security testing), Tails (privacy), Proxmox VE (virtualization).

## Compared with

- **[Ubuntu](@/ubuntu.md):** Ubuntu takes its packages from sid and releases them every six months, on a fixed date. Debian waits until testing is ready.
- **[Fedora](@/fedora.md):** You would go through several Fedora releases in the lifetime of one Debian stable. Fedora's software is newer; Debian leaves you alone for longer.
- **[Arch](@/arch.md):** sid rolls much like Arch, but it is where Debian does its development, not a release it supports.

## Personality

{{ <character slug="debian" /> }}

<details class="prompt"><summary>Image prompt</summary>

```text
A 42-year-old Latina woman with an oval face and high cheekbones, warm olive skin with faint natural melasma, salt-and-pepper hair in a practical low bun with wispy grey temple strands escaping, deep brown eyes behind vintage rectangular tortoiseshell glasses with micro-scratches on the lenses, full lower lip pressed in concentration, short unpolished nails with calloused fingertips, wearing a fine-gauge merino wool cardigan in dusty burgundy with horn buttons over a cream silk blouse with mother-of-pearl collar buttons and pintuck pleats, well-worn khaki chinos faded at the knees, chestnut leather Clarks loafers with visible creasing and worn rubber heels, heavy canvas tote bag with geometric quilted patches in red and silver thread and leather bottom reinforcements, no text or logos, standing beside a solid walnut desk in a Victorian house office with original oak wainscoting, floor-to-ceiling built-in bookshelves with brass ladder rail, bay window with leaded glass filtering overcast morning light, brass banker lamp with green glass shade, ceramic celadon teapot, potted ferns and pothos on windowsill, cartoonish but realistic digital illustration style, professional character design, clean lines, soft shading, Debian red (#D70A53) and silver (#C0C0C0) and cream (#FFFDD0) and burgundy (#800020) color palette, warm diffused morning lighting with cool window light mixed with brass lamp glow, scholarly democratic trustworthy mood
```

</details>

## Sources

Official documentation:

- [Releases](https://www.debian.org/releases/)
- [Long Term Support](https://wiki.debian.org/LTS/)
- [The testing distribution](https://www.debian.org/devel/testing)
- [Constitution](https://www.debian.org/devel/constitution)
- [Social Contract](https://www.debian.org/social_contract)
- [A Brief History of Debian](https://www.debian.org/doc/manuals/project-history/)
- [Security FAQ](https://www.debian.org/security/faq)
- [How vulnerabilities are triaged](https://security-team.debian.org/triage.html)
- [Limits of security support in Debian 13](https://www.debian.org/releases/trixie/release-notes/issues.en.html)
- [check-support-status](https://manpages.debian.org/trixie/debian-security-support/check-support-status.1.en.html)
- [Security tracker](https://security-tracker.debian.org/tracker/)
