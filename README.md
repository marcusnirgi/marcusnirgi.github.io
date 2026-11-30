# Marcus Nirgi

Personal portfolio and blog, built with [Astro](https://astro.build). No client-side JavaScript because I really want it to be pleasant for you!

## Commands

| Command       | Action                                    |
| :------------ | :---------------------------------------- |
| `bun install` | Installs dependencies                     |
| `bun dev`     | Starts the dev server at `localhost:4321` |
| `bun build`   | Builds the production site to `./dist/`   |
| `bun preview` | Previews the production build locally     |

## Adding new content

### Blog post

Create `src/content/blog/my-post.md`:

```md
---
title: "My Post"
description: "A short summary shown in lists."
pubDate: 2026-11-30
---

Body text.
```

It is published at `/blog/my-post/` and listed newest first.

### Project

Create `src/content/projects/my-project.md`:

```md
---
order: 9
name: "My Project"
description: "One or two sentences shown in lists."
category: "Library"
tags: ["Lua"]
image: ../../assets/projects/my-project.png
links:
  - label: "github.com/me/my-project"
    href: "https://github.com/me/my-project"
---

Body text.
```

`order` controls the position in the project list (lower comes first). It is published at `/projects/my-project/`.
