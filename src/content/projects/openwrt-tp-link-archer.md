---
order: 1
name: "OpenWRT TP-Link Archer"
description: "Flashed OpenWrt onto a bridge-mode TP-Link Archer router, turning it into a dedicated switch with network-wide ad blocking and per-device bandwidth throttling."
category: "Infrastructure"
tags: ["OpenWrt", "Networking", "Linux", "DNS Filtering", "QoS"]
image: ../../assets/projects/openwrt_archer.svg
links:
  - label: "openwrt.org"
    href: "https://openwrt.org/"
---

The TP-Link Archer in my flat was sitting in bridge mode doing very little. Rather than let it pretend to be a router, I flashed OpenWrt and gave it a single job: be an excellent switch that the rest of the household never has to think about.

It is not a second router. It does not run its own network, hand out its own addresses, or compete with the main gateway. It is deliberately dumb in the ways that would cause confusion and deliberately clever in the ways that are invisible: DNS-based ad blocking for everything behind it, and bandwidth throttling rules scoped to specific devices in the house.

The throttling is the interesting part. Instead of one blanket limit, individual devices can be shaped on their own, so a device that is saturating the line gets held back without punishing everyone else. Everything is configured once and then left alone, which is exactly the point of a good piece of home infrastructure.
