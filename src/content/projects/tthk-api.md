---
order: 8
name: "TTHK API"
description: "API for viewing TTHK timetable data"
category: "API"
tags: ["TypeScript", "REST API", "OpenAPI", "MIT"]
image: ../../assets/projects/tthkapi_1.png
links:
  - label: "github.com/marcusnirgi/tthk-api"
    href: "https://github.com/marcusnirgi/tthk-api"
---

TTHK API is an unofficial API over the timetable data from Tallinn School of Service and Trade. The school publishes schedules in a format that is fine for a human and hostile for a program, so this wraps it into something predictable.

Endpoints expose timetables and timetable changes as JSON, including the group, the date range, the raw text of the entry, and whether an entry has been hidden by the school. That last flag matters more than it sounds: it is how you tell a cancelled lesson from a scheduled one.

The API ships an OpenAPI specification so client generators and interactive docs both work out of the box, and it is MIT licensed.
