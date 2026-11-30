---
order: 2
name: "KoppelBox"
description: "Turned a ThinkCentre M91p into a PS5-style console for my younger siblings, running Void Linux with glibc and runit, a lightweight window manager, the Pegasus frontend, and Steam plus Lutris."
category: "Gaming"
tags: ["Void Linux", "Steam", "Lutris", "Pegasus", "Self-Hosted"]
image: ../../assets/projects/koppelbox.svg
links:
  - label: "voidlinux.org"
    href: "https://voidlinux.org/"
  - label: "pegasus-frontend.org"
    href: "https://pegasus-frontend.org/"
---

KoppelBox is a ThinkCentre M91p that refused to become e-waste. It now lives under a TV as a console for my younger siblings, which means the entire system has to feel like a PS5: turn it on, get a catalogue, pick a game, play. No login prompt, no desktop, no configuration screen anyone has to understand.

The base is Void Linux with glibc and runit. Void is small, starts fast, and stays out of the way, and the glibc variant is what makes Steam and Lutris reliably work rather than fighting for compatibility on musl. runit means boot is a short list of services instead of a system that negotiates with itself first.

On top of that sits an extremely lightweight window manager and the Pegasus frontend, a controller-friendly game launcher that boots straight into a full-screen shelf of box art. Behind Pegasus, Steam and Lutris do the actual work: Steam for the modern catalogue, Lutris for the older games that need their own runner and patches.

The hard part was never performance. It was designing a machine that a child can operate unsupervised and cannot accidentally break, with a single controller and no keyboard in sight.
