---
order: 3
name: "SourceLib"
description: "Source Engine asset library"
category: "Library"
tags: ["Lua", "Source Engine", "Garry's Mod", "Asset Pipeline"]
image: ../../assets/projects/sourcelib.png
links:
  - label: "codeberg.org/marcusnirgi/sourcelib"
    href: "https://codeberg.org/marcusnirgi/sourcelib"
---

SourceLib is a library of parsers and serializers for various Source Engine formats.
The main selling point I have for this project is **stability** - I spend most of my time testing my implementations on all possible invarants and wrote the library in Odin because I want to take advantage of its arena allocators and actually enjoy writing low-level code.

It started as a tool for my own Garry's Mod work and grew into something reusable. Keeping it as a standalone library means the same asset layer can back whatever I build on top of it later.
