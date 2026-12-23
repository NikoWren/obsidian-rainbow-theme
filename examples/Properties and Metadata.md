---
title: Properties and Metadata
aliases:
  - Properties Example
  - Metadata Demo
tags:
  - example
  - style/properties
status: In Progress
priority: 2
progress: 65
due: 2026-12-14
created: 2026-12-10T09:30:00
completed: true
related: "[[Index]]"
url: https://obsidian.md
rating: 4.5
authors:
  - Alice
  - Bob
---

# Properties and Metadata

This file has YAML frontmatter at the top. In reading view, the properties section appears above the body to check labels, inputs, dates, checkboxes, and link styles in the properties panel.

## Property Type Reference

| Property | Type | Description |
| --- | --- | --- |
| `title` | Text | Title |
| `aliases` | List | Aliases that can link to this file |
| `tags` | List | Tags |
| `status` | Text | Status |
| `priority` | Number | Priority |
| `progress` | Number | Progress |
| `due` | Date | Due date |
| `created` | Date & time | Created at |
| `completed` | Checkbox | Whether completed |
| `related` | Link | Related note |
| `url` | Link | External URL |
| `rating` | Number | Rating |
| `authors` | List | Authors |

## Linking via Aliases

Both links below should point to this file:

- [[Properties Example]]
- [[Metadata Demo]]

## Inline Metadata

Obsidian also supports inline fields in the body:

- Status is [status:: In Progress].
- Due date is [due:: 2026-12-31].
- Owner is [owner:: Alice].
- Progress is [progress:: 65].

Inline field values appear in the properties panel.

## Links and Tags in Properties

- Related: [[Index]]
- Tags: #example #style/properties
- External: <https://obsidian.md>

## Nested Properties

Some properties can be lists or nested objects, for example:

```yaml
meta:
  author: Alice
  version: 1.0
  keywords:
    - obsidian
    - theme
```

## Notes

- Names in `aliases` can be used directly in links like `[[Properties Example]]`
- Tags in `tags` appear in the tags pane
- Date properties can open a date picker in the properties panel
- Checkbox properties appear as toggles in the properties panel

Back to [[Index]].
