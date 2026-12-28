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

## Other Link Formats

### Same-note and Block Links

- Same-note heading link: [[#Link Display States]]
- Same-note heading alias: [[#Link Display States|Jump to display states]]
- Same-note block link: [[#^link-format-block]]
- Same-note block alias: [[#^link-format-block|Jump to block example]]
- Cross-note block alias: [[Markdown Basics#^md-basics|Markdown Basics block]]
- Multi-level heading link: [[Markdown Basics#Heading Levels#Heading 3]]

A paragraph used for the block link example. ^link-format-block

### Markdown-Syntax Internal Links

- Relative-path internal link: [Markdown Basics](Markdown%20Basics.md)
- Relative path with heading: [Paragraphs and Emphasis](Markdown%20Basics.md#Paragraphs%20and%20Emphasis)
- Angle-bracket target: [Markdown Basics](<Markdown Basics.md>)
- Heading anchor link: [Jump to "Link Display States"](#Link%20Display%20States)

### Reference-Style Links

- Full reference-style: [Obsidian website][obsidian]
- Collapsed reference-style: [obsidian][]
- Shortcut reference-style: [obsidian]
- Undefined reference-style: [iwubqjdwq] (no matching definition, shows as unresolved)
- Undefined full reference-style: [Some text][nonexistent-id]

### Protocols and Autolinks

- Bare HTTPS link: https://example.com
- Bare email: hello@example.com
- Mailto link: [Send email](mailto:hello@example.com)
- Tel link: [Call phone](tel:+8613800000000)
- Obsidian URI: [Open Index with Obsidian URI](obsidian://open?vault=Test&file=Index)
- Angle-bracket external link: [Obsidian](<https://obsidian.md>)

### Images and HTML Links

- External image link: [![Example image|621](assets/example-image.svg)](https://obsidian.md)
- HTML external link: <a href="https://example.com">HTML external link</a>
- HTML internal link: <a href="Markdown%20Basics.md">HTML internal link</a>
- HTML mailto link: <a href="mailto:hello@example.com">HTML email link</a>

[obsidian]: https://obsidian.md "Obsidian website"

[Obsidian website][obsidian]

Back to [[Index]].
