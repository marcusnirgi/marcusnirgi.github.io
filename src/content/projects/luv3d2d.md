---
order: 7
name: "Luv3D2D"
description: "Garry's Mod rendering library"
category: "Library"
tags: ["Lua", "3D Rendering", "Garry's Mod", "Open Source"]
image: ../../assets/projects/luv3d2d.png
links:
  - label: "github.com/marcusnirgi/luv3d2d"
    href: "https://github.com/marcusnirgi/luv3d2d"
---

Luv3D2D is a Lua rendering library for Garry's Mod that makes it practical to draw things in 3D space while keeping a 2D mindset. The engine gives you both, and this library is the missing layer between them.

It handles the tedious parts of drawing in the 3D2D render pass: setting up the view, translating and rotating into world space, scaling to a sensible pixel density, and tearing it all down cleanly afterward so it composes without leaking state between draws.

It is the library I reach for whenever I want a screen element that lives in the world, like a signboard, a floating health bar, or an in-world interface, instead of another HUD glued to the screen edge.
