+++
description = "A guide to the Linux distributions that shaped the others, and how they are built, governed, and tested."
[extra]
reviewed = 2026-12-19
+++

There are hundreds of Linux distributions, and most of them are built on a few *foundational* ones. This guide covers twelve projects that shaped the rest.

{{ <logo_row /> }}

{{ <nav_cards /> }}

## What sets them apart

A distribution takes software from [upstream projects](@/glossary.md#upstream-and-downstream) and gets it to its users. How it does that comes down to three questions, and every page here answers them in the same order. Each page also has a [character](characters/), an imagined person who stands for the distribution. If a term is new to you, look it up in the [glossary](@/glossary.md).

{{ <schematic /> }}

## Distributions

By family, oldest first.

<div class="distro-grid">
  <a class="distro-card" href="slackware/">
    <div class="distro-logo"><svg class="brand brand-slackware" viewBox="0 0 24 24" role="img" aria-label="Slackware logo"><use href="logos/slackware.svg#logo"/></svg></div>
    <div class="distro-name">Slackware</div>
    <div class="distro-tag">The oldest one still maintained, run by its founder</div>
    <span class="distro-category">Independent Foundation</span>
  </a>
  <a class="distro-card" href="debian/">
    <div class="distro-logo"><svg class="brand brand-debian" viewBox="0 0 24 24" role="img" aria-label="Debian logo"><use href="logos/debian.svg#logo"/></svg></div>
    <div class="distro-name">Debian</div>
    <div class="distro-tag">Run by volunteers, who release it when it’s ready</div>
    <span class="distro-category">Independent Foundation</span>
  </a>
  <a class="distro-card" href="ubuntu/">
    <div class="distro-logo"><svg class="brand brand-ubuntu" viewBox="0 0 24 24" role="img" aria-label="Ubuntu logo"><use href="logos/ubuntu.svg#logo"/></svg></div>
    <div class="distro-name">Ubuntu</div>
    <div class="distro-tag">Built from Debian, on a fixed calendar</div>
    <span class="distro-category">Major Hard Fork</span>
  </a>
  <a class="distro-card" href="opensuse/">
    <div class="distro-logo"><svg class="brand brand-opensuse" viewBox="0 0 24 24" role="img" aria-label="openSUSE logo"><use href="logos/opensuse.svg#logo"/></svg></div>
    <div class="distro-name">openSUSE</div>
    <div class="distro-tag">Comes as rolling Tumbleweed or stable Leap</div>
    <span class="distro-category">Independent Foundation</span>
  </a>
  <a class="distro-card" href="suse/">
    <div class="distro-logo"><svg class="brand brand-suse" viewBox="0 0 24 24" role="img" aria-label="SUSE logo"><use href="logos/suse.svg#logo"/></svg></div>
    <div class="distro-name">SUSE Linux Enterprise</div>
    <div class="distro-tag">The paid sibling of openSUSE Leap</div>
    <span class="distro-category">Enterprise Branch</span>
  </a>
  <a class="distro-card" href="fedora/">
    <div class="distro-logo"><svg class="brand brand-fedora" viewBox="0 0 24 24" role="img" aria-label="Fedora logo"><use href="logos/fedora.svg#logo"/></svg></div>
    <div class="distro-name">Fedora</div>
    <div class="distro-tag">Gets new technology early and feeds RHEL</div>
    <span class="distro-category">Independent Foundation</span>
  </a>
  <a class="distro-card" href="rhel/">
    <div class="distro-logo"><svg class="brand brand-redhat" viewBox="0 0 24 24" role="img" aria-label="Red Hat logo"><use href="logos/redhat.svg#logo"/></svg></div>
    <div class="distro-name">Red Hat Enterprise Linux</div>
    <div class="distro-tag">Starts from Fedora and lasts ten years</div>
    <span class="distro-category">Enterprise Branch</span>
  </a>
  <a class="distro-card" href="linux-from-scratch/">
    <div class="distro-logo"><svg class="brand brand-linux-from-scratch" viewBox="0 0 24 24" role="img" aria-label="Linux From Scratch logo"><use href="logos/linux-from-scratch.svg#logo"/></svg></div>
    <div class="distro-name">Linux From Scratch</div>
    <div class="distro-tag">A book that has you build your own Linux</div>
    <span class="distro-category">Honorable Mention</span>
  </a>
  <a class="distro-card" href="gentoo/">
    <div class="distro-logo"><svg class="brand brand-gentoo" viewBox="0 0 24 24" role="img" aria-label="Gentoo logo"><use href="logos/gentoo.svg#logo"/></svg></div>
    <div class="distro-name">Gentoo</div>
    <div class="distro-tag">You compile it yourself, with the features you want</div>
    <span class="distro-category">Independent Foundation</span>
  </a>
  <a class="distro-card" href="arch/">
    <div class="distro-logo"><svg class="brand brand-arch" viewBox="0 0 24 24" role="img" aria-label="Arch Linux logo"><use href="logos/arch.svg#logo"/></svg></div>
    <div class="distro-name">Arch Linux</div>
    <div class="distro-tag">Always current, and you put it together yourself</div>
    <span class="distro-category">Independent Foundation</span>
  </a>
  <a class="distro-card" href="alpine/">
    <div class="distro-logo"><svg class="brand brand-alpine" viewBox="0 0 24 24" role="img" aria-label="Alpine Linux logo"><use href="logos/alpine.svg#logo"/></svg></div>
    <div class="distro-name">Alpine Linux</div>
    <div class="distro-tag">Small enough to be a favorite for containers</div>
    <span class="distro-category">Independent Foundation</span>
  </a>
  <a class="distro-card" href="nixos/">
    <div class="distro-logo"><svg class="brand brand-nixos" viewBox="0 0 24 24" role="img" aria-label="NixOS logo"><use href="logos/nixos.svg#logo"/></svg></div>
    <div class="distro-name">NixOS</div>
    <div class="distro-tag">The whole system is built from a configuration file</div>
    <span class="distro-category">Independent Foundation</span>
  </a>
</div>
