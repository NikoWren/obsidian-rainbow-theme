# Links, Tags and Embeds

## Internal Links

- Plain internal link: [[Index]]
- With alias: [[Index|Back to Index]]
- With heading: [[Markdown Basics#Heading Levels]]
- With heading and alias: [[Markdown Basics#Paragraphs and Emphasis|Emphasis styles]]
- To a block: [[Markdown Basics#^md-basics]]
- To the math example: [[Math Formulas#Long Equations and Horizontal Scrolling]]
- To the table example: [[Tables#Wide Table (Horizontal Scroll Test)]]

## Uncreated Links

- [[Note That Does Not Exist Yet]]
- [[Note That Does Not Exist Yet|With Alias]]
- [[Note That Does Not Exist Yet#Some Heading]]

## External Links

- Regular external link: [Obsidian](https://obsidian.md)
- Autolink: <https://obsidian.md>
- External link with title: [Forum (title on hover)](https://forum.obsidian.md "Obsidian Forum")
- Email: <hello@example.com>
- Without protocol: www.example.com (may not be recognized as a link)

## Tags

Regular tag: #example

Multiple tags: #style #table #code #math #mermaid #html

Nested tags: #example/links #example/style/color #project/2026/december

With numbers and hyphens: #2026 #v1-0 #test-case

Tag in a sentence: this paragraph contains #inline-tag followed by regular text.

## Embeds

### Embed a Section of a Note

![[Markdown Basics#Paragraphs and Emphasis]]

### Embed the Math Section

![[Math Formulas#Basic Block Equations]]

### Embed an Image

![[example-image.svg]]

### Embed an Image with a Specified Width

![[example-image.svg|240]]

### Markdown Image Syntax

![Example image](assets/example-image.svg)

![Example image with size|320](assets/example-image.svg)

### Embed vs Regular Link

- Regular link: [[assets/example-image.svg]]
- Embed: ![[example-image.svg]]

## Footnotes and Links

Here is a footnote[^ref], and a link to [[Index|Index]].

[^ref]: Footnotes can contain links: [[Markdown Basics#Footnotes]], and formulas such as $a^2+b^2=c^2$.

## Links in Callouts

> [!note] Link Collection
> - [[Index]]
> - [[Markdown Basics|Markdown Basics]]
> - [Obsidian](https://obsidian.md)
> - #example/links

## Link Display States

- Existing note: [[Lists and Tasks]]
- Non-existing note: [[Nonexistent Target]]
- External link: [https://example.com](https://example.com)
- Heading link: [[Quotes and Callouts#Collapsible Callouts]]

Back to [[Index]].
