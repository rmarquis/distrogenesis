+++
title = "openSUSE"
description = "SUSE's community project, with a tested rolling release, Tumbleweed, and a stable one, Leap."
[extra]
logo = "opensuse.svg"
logo_alt = "openSUSE logo"
website = "https://www.opensuse.org"
motto = "Good tools should feel natural."
first_release = "1994 as S.u.S.E. Linux; openSUSE since 2005"
model = "Rolling (Tumbleweed) + point release (Leap)"
cadence = "Daily snapshots; Leap minor yearly"
support = "Tumbleweed: current only; Leap: ~2 years"
security = "SUSE for Leap's core, the community for the rest; package maintainers for Tumbleweed"
limits = "Move to a newer Leap release within two years."
coverage = [
  { what = "Leap", time = "2 years per minor release", solid = 2 },
  { what = "Tumbleweed", time = "while you update", rolling = true },
]
tracker = { name = "CVE database", url = "https://www.suse.com/security/cve/" }
reviewed = 2026-12-21
+++

## Overview

SUSE sponsors openSUSE, a community project that ships two distributions from one development pipeline. **Tumbleweed** is a [rolling release](@/glossary.md#rolling-release) that is tested before it reaches you. **Leap** is the stable one, and it shares its core with SUSE Linux Enterprise.

Other projects use its tools too. The Open Build Service builds packages for many distributions, and openQA also tests Fedora and Debian.

## Development model

{% set model = load_data(path="data/models/opensuse-sle.toml") %}
{{ <model m={model} focus="opensuse" /> }}
{{ <model_legend m={model} /> }}

All development goes into **Factory**. Changes are grouped in staging projects, built by the Open Build Service, and tested by openQA. The snapshots that pass become **Tumbleweed**, several times a week.

Every few years, SUSE takes a Factory snapshot as the base of a new major version of **SUSE Linux Enterprise**. **Leap** is built on that same base, with identical binary packages, plus thousands of community packages on top. Leap 16 follows SLES 16, with a new minor release each year.

## Governance

Project members elect the openSUSE Board, except for its chair, whom SUSE appoints. The Board handles community matters. Technical decisions are left to the package maintainers and to the release managers for Tumbleweed and Leap.

## Quality assurance

openQA installs every Tumbleweed snapshot in virtual machines and clicks through the screens as a user would. A snapshot that fails is not published. If a bad update gets through anyway, you can roll back to an earlier Btrfs snapshot from the boot menu.

## Security maintenance

In Leap, the core comes from SUSE Linux Enterprise, and SUSE's engineers maintain it. The community looks after the other packages. Each minor release gets updates for 24 months.

Tumbleweed has no old versions to maintain. Fixes arrive with the next snapshots, usually as new upstream versions, so you are only covered if you keep updating.

## History

SUSE began in Nuremberg in 1992 by selling a German edition of Slackware, which grew into a distribution of its own. The name changed several times: S.u.S.E. Linux (1994), SuSE Linux (1998), SUSE Linux (2003), and finally openSUSE (2005), when the community project opened.

<div class="timeline">
  <div class="timeline-item"><span class="timeline-year">1994</span> First S.u.S.E. Linux release, based on Slackware.</div>
  <div class="timeline-item"><span class="timeline-year">2005</span> Novell launches the openSUSE project.</div>
  <div class="timeline-item"><span class="timeline-year">2014</span> Tumbleweed becomes the tested rolling release of Factory.</div>
  <div class="timeline-item"><span class="timeline-year">2015</span> Leap 42.1, the first release built on an SLE base.</div>
  <div class="timeline-item"><span class="timeline-year">2021</span> Leap 15.3 ships the same binaries as SLE 15 SP3.</div>
  <div class="timeline-item"><span class="timeline-year">2025</span> Leap 16.0 released, based on SLES 16.</div>
</div>

## Lineage

- **Comes from:** S.u.S.E. Linux, which began as a German edition of Slackware but soon became independent.
- **Led to:** SUSE Linux Enterprise, Aeon and Kalpa (read-only desktops), GeckoLinux.

## Compared with

- **[Fedora](@/fedora.md):** Each is a community project with a company behind it. Fedora comes before RHEL and feeds it, whereas Leap is built from the same binaries as SLE.
- **[Arch](@/arch.md):** If you want a rolling release, the question is who checks it. Arch relies on its maintainers and testers. Tumbleweed also has to get past openQA.
- **[Debian](@/debian.md):** Debian builds its stable release by freezing its own testing branch. Leap starts from an enterprise product that SUSE has already stabilized.

## Personality

{{ <character slug="opensuse" /> }}

<details class="prompt"><summary>Image prompt</summary>

```text
A 31-year-old German man with fair skin and faint freckles across nose and cheekbones, thick tousled slightly wavy blonde hair in casual European style with platinum tips and darker honey roots falling across forehead, bright blue eyes framed by prominent radiating laugh lines crinkling into crescents, light unruly eyebrows, straight nose with slight pinkness, wide easy mouth with straight white teeth, medium athletic build with broad shoulders and tanned forearms, wearing a well-fitted rich forest green brushed cotton flannel shirt with subtle twill texture unbuttoned at collar over a heather grey fine jersey cotton tee, sleeves rolled to mid-forearm, dark raw indigo denim jeans slim cuffed to reveal weathered brown leather hiking boots with thick Vibram soles cracked into a beautiful patina and rawhide laces, simple leather cord bracelet with single wooden bead on right wrist, standing in a converted craftsman apartment top floor with exposed dark walnut wooden ceiling beams with visible grain and knotholes, warm white plaster walls with hanging pothos and spider plants in terracotta and ceramic pots, heavy oak worktable with dovetail joints and precision tools, mechanical keyboard with custom round earth-tone keycaps, widescreen monitor with green-on-black terminal, warm golden afternoon light through large dark-green-framed windows illuminating dust motes and casting long soft-edged shadows across wide-plank pine floor, half-finished woodworking project with shavings curling like wooden feathers, potted ferns crowding windowsill with lace-pattern fronds, cartoonish but realistic digital illustration style, professional character design, clean lines, soft shading, openSUSE green (#73BA25) and warm wood and forest green color palette with honey and sage accents, warm natural afternoon lighting, approachable craftsman warmth mood
```

</details>

## Sources

Official documentation:

- [Factory development model](https://en.opensuse.org/openSUSE:Factory_development_model)
- [Lifetime](https://en.opensuse.org/Lifetime)
- [Testing](https://en.opensuse.org/openSUSE:Testing)
- [Board](https://en.opensuse.org/openSUSE:Board)
- [Board election rules](https://en.opensuse.org/openSUSE:Board_election_rules)
- [Snapper and Btrfs](https://doc.opensuse.org/documentation/tumbleweed/snapper/)
- [Leap](https://en.opensuse.org/Portal:Leap)
- [CVE database](https://www.suse.com/security/cve/)
