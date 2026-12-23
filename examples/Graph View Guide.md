# Graph View Guide

This guide works together with [[Graph Center]] and the nodes in the `Graph Example` folder to inspect the various styles of the Graph View and Local Graph in the theme.

## How to Open

- Global graph: the graph view icon in the left ribbon, or search "Open graph view" in the command palette
- Local graph: open any note → more options in the top right → "Open local graph"
- Hotkey: none by default; bind one to "Open graph view" in Hotkeys

## Example Structure

The `Graph Example` folder contains these nodes:

- [[Graph Center]]: the center node, linking to all clusters
- [[Node A]], [[Node B]], [[Node C]]: Cluster One, linked to each other
- [[Node D]], [[Node E]]: Cluster Two, with cross-cluster links to Cluster One
- [[Bidirectional Link]]: links mutually with the center
- [[Attachment Node]]: embeds an image and a PDF
- [[Orphan Note]]: has no links at all
- [[Ghost Node in the Graph]]: a non-existent note used to test unresolved nodes

In the global graph, filter by `path:"Graph Example"` to see this structure.

## Filter Examples

In the "Filters" section of the graph view, you can enter:

```text
path:"Graph Example"
```

Show only this folder.

```text
tag:#graph
```

Show only nodes with the graph tag.

```text
path:"Graph Example" tag:#graph
```

Combine conditions; a space means AND.

```text
-file:Index
```

Exclude the index note.

```text
file:Node
```

Show only notes whose file name contains "Node".

```text
file:Ghost Node in the Graph
```

Show only the unresolved node (turn off "Existing files only").

## Color Groups

In the graph settings "Groups" section, you can color nodes by search conditions. Group colors override the theme's default node colors. For example:

| Group | Search | Suggested Color |
|---|---|---|
| Center | `tag:#graph/center` | Red / Pink |
| Cluster One | `path:"Graph Example/Cluster One"` | Blue |
| Cluster Two | `path:"Graph Example/Cluster Two"` | Green |
| Bidirectional | `tag:#graph/bidirectional` | Purple |
| Attachment | `tag:#graph/attachment` | Orange |
| Orphan | `tag:#graph/orphan` | Gray |

Group conditions also support combinations of `file:xxx`, `path:xxx`, and `tag:#xxx`. Group colors are used to test the relationship between custom node colors and the theme's default node colors.

## Display Settings

- **Arrows**: when enabled, shows the direction of bidirectional and unidirectional links
- **Text fade threshold**: the zoom level at which labels start to fade out
- **Node size**: diameter of node circles
- **Link thickness**: line width of links
- **Show tags / attachments / orphans / existing files**: controls which nodes appear

## Force Settings

- **Center force**: how strongly nodes are pulled toward the center
- **Repel force**: how strongly nodes push each other apart
- **Link force**: spring strength of links
- **Link distance**: target length of links

Increase repel force and decrease link distance to spread nodes out; reverse them to pull nodes closer. Useful for checking label and link readability in dense graphs.

## Theme Default Graph Colors

The theme controls the graph through these variables:

| Variable | Dark | Light | Purpose |
|---|---|---|---|
| `--graph-line` | `rgba(122,162,247,0.35)` | `rgba(29,78,216,0.35)` | Links |
| `--graph-node` | `var(--rainbow-5)` | `var(--rainbow-5)` | Regular nodes |
| `--graph-node-focused` | `#f4569d` | `#be185d` | Focused node |
| `--graph-node-tag` | `#ffd86b` | `#a16207` | Tag nodes |
| `--graph-node-attachment` | `#b98cff` | `#6d28d9` | Attachment nodes |
| `--graph-node-unresolved` | `#7aa2f7` | `#1d4ed8` | Unresolved nodes |
| `--graph-text` | `#bebebe` | `#24292f` | Node label text |

Notes:

- Regular nodes use `--rainbow-5`, and `--rainbow-5` has different values in dark and light modes
- Color groups override node colors, but not label text, links, or focus state
- Local and global graphs share the same variables

## Style Points to Observe

1. Whether regular, tag, attachment, and unresolved nodes are easy to tell apart
2. Whether the focused node highlight is clear in both dark and light modes
3. Whether link opacity looks right on dark and light backgrounds
4. Whether node labels remain readable when zoomed out
5. Whether node, label, and link contrast stays harmonious after color groups override colors

Back to [[Index]].
