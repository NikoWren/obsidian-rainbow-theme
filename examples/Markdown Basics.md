# Markdown Basics

This is the first paragraph. Regular paragraphs check line height, letter spacing, paragraph spacing, and text contrast in dark and light modes. The quick brown fox jumps over the lazy dog. 0123456789.

## Heading Levels

### Heading 3

#### Heading 4

##### Heading 5

###### Heading 6

## Paragraphs and Emphasis

Examples of **bold**, *italic*, ***bold italic***, ~~strikethrough~~, and ==highlight==.

Combined: **bold with *italic* and `code` inside**, ==highlight with **bold** inside for the editing view seam test==.

This is another paragraph to check paragraph spacing. Leave one blank line between paragraphs.  
This line starts with two spaces, so it is a soft line break in the same paragraph.

This line uses a backslash for a hard line break.\
This is the text after the break.

## Inline Code and Escaping

Inline code: `npm run build`, `const a = b + c`, `--rainbow-ui-fade`.

Escaped characters: \*not italic\*, \_not italic\_, \# not a heading, \[not a link\], \`not code\`.

Special symbols: & < > " ' © ® ™ ± × ÷ ≤ ≥ ≠ ∞ → ← ↑ ↓ ↔ ★ ☆ ✓ ✕ ☑ ☐ 🎨 📚 🧪

## Links

- External link: [Obsidian website](https://obsidian.md)
- Autolink: <https://obsidian.md>
- Internal link: [[Markdown Basics]]
- Internal link with alias: [[Markdown Basics|Back to this page]]
- Link to a heading: [[Index#File List]]
- Uncreated link (unresolved style): [[Nonexistent Note]]
- Link with spaces: [[Links Tags and Embeds]]
- Email link: <someone@example.com>

## Tags

Inline tag: this is an #example tag, this is a nested tag #example/style/color, and this one has numbers #year2026.

- #markdown
- #style
- #style/table
- #a
- #a/b
- #chinese-tag

## Comments

%%
This is an Obsidian comment. It is hidden in reading mode and its source is visible in editing mode.
%%

Text before %%inline comment%% text after.

## Footnotes

Here is a footnote reference[^1], and another one[^long-note].

[^1]: This is the content of the first footnote.

[^long-note]: This is a longer footnote. It can contain **formatting**, `code`, [[Index|links]], and inline math such as $a^2 + b^2 = c^2$.

## Horizontal Rules

Here are three horizontal rules written in different ways:

---

***

___

## Quick Formula Preview

Inline math: mass-energy equivalence $E = mc^2$, Euler's identity $e^{i\pi} + 1 = 0$.

Block math:

$$
\int_{-\infty}^{\infty} e^{-x^2}\,\mathrm{d}x = \sqrt{\pi}
$$
___text___
## Paragraph Block ID

This paragraph has a block ID that can be referenced from other notes with `[[Markdown Basics#^md-basics]]`. ^md-basics

## Other

- `Inline code` in a list item
- **Bold** in a list item
- [Link](https://obsidian.md) in a list item
- #tag in a list item

> A regular quote.
>
> A second quote paragraph.

---

Back to [[Index]].
