+++
title = "Glossary"
description = "Plain definitions of the technical terms used in this guide."
+++

These are the terms this guide uses most, in plain words. Dotted links on the other pages lead here.

## Releases

### Rolling release

A distribution without versions. You install it once, and new software keeps arriving as updates. [Arch](@/arch.md) works this way. A branch can roll too, even in a distribution that has versions.

### Point release

A numbered version, published at one point in time. After that, it mostly gets fixes. To get newer software, you upgrade to the next version. The small updates within a version, such as Debian 13.1, are called point releases too.

### LTS

Long-term support: a release that gets fixes for years instead of months. [Ubuntu](@/ubuntu.md) publishes one every two years.

### Freeze

A period before a release when new features are no longer accepted, so that developers can concentrate on fixing bugs.

### Branch

A separate line of development. A project can keep adding new software on one branch while another gets only fixes and becomes a release.

### Backport

A fix taken from a newer version of a program and applied to the older one a release ships. You get the fix without the other changes, but someone has to do that work for as long as the release is supported.

## How projects relate

### Upstream and downstream

Software flows from upstream to downstream. The Linux kernel is upstream of every distribution, because they all take it from there. Debian is upstream of Ubuntu, so Ubuntu is downstream of Debian.

### Fork

A copy of a project that goes its own way. A *hard fork* no longer depends on the original. A *derivative* still does: it takes most of its packages from another distribution.

## Building and testing

### Package manager

The tool that installs, updates, and removes software. Most package managers also install whatever else a program needs, its *dependencies*. APT, pacman, and Portage are package managers.

### Building from source

Programs are written as source code and must be compiled before they can run. Most distributions do that for you and send you the result, called a *binary package*. On [Gentoo](@/gentoo.md), you normally compile on your own machine.

### Automated gate

A set of tests that run by themselves and must pass before a change goes any further. If they fail, the change stops there.

### Reproducible build

A build that gives exactly the same result, bit for bit, when someone repeats it. That lets anyone check that a package really comes from its published source code.

## Running the system

### Init system

The first program the kernel starts. It then starts everything else and manages the services. Most distributions here use systemd.

### Declarative

You write down what the system should contain, and a tool builds it to match. On most systems you run commands that change it one step at a time instead. [NixOS](@/nixos.md) is declarative.

### Atomic

An atomic update applies completely or not at all. If it is interrupted, you still have the system you had before.

### Immutable

The core of the system is read-only while it runs, so programs can't change it by accident. Your own files and settings stay writable. Immutable systems often have atomic updates too, but the two words mean different things.
