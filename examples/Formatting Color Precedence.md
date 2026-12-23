# Formatting Color Precedence Examples

> [!info] How to Use
> Precedence (high → low): **Code / Math / Links (same tier; outer wins when nested) > Comments > Highlight > Strikethrough > Headings > Bold Italic > Bold > Italic**
>
> When two formats overlap, only the **highest-precedence** format's color is shown; other formats drop their own color but keep their glyph effects (bold weight, italic shape, strikethrough line, heading size and font).
>
> View each in **Editing view (Live Preview)** and **Reading view**, then compare dark / light modes once.
> Comments `%%...%%` are only visible in editing mode and are hidden in reading mode.

## Color Quick Reference

| Format | Dark Mode | Light Mode | Color Behavior |
| ---------------- | --------------------------------------- | ---------- | ---------- |
| Comment `%%...%%` | Green → cyan gradient text | Dark green → cyan gradient text | Text gradient only, no background |
| Highlight `==...==` | Yellow-green background band + dark text | Same as left | The only format with a background |
| Strikethrough `~~...~~` | Red → orange gradient text | Dark red → orange gradient text | Gradient text + line-through |
| Heading `# ...` | h1 purple / h2 blue / h3 green / h4 yellow / h5 orange / h6 pink | Each darkened | Single color |
| Bold italic `***...***` | Purple → pink gradient text | Dark purple → rose gradient text | Its own tier |
| Bold `**...**` | Blue → purple gradient text | Dark blue → purple gradient text | Text gradient |
| Italic `*...*` | Cyan → blue gradient text | Dark cyan → blue gradient text | Text gradient |

**Quick rules**: Code / math / links always outrank other formats; when these three nest, the outer one decides the color. Anything inside a highlight gets the highlight band + dark text (unless it has code / math / link or a comment); inside a comment it is always the comment's green-cyan gradient; inside a heading, if there is no higher format, the heading color is used regardless of bold or italic; inside strikethrough, if there is no higher format, red-orange gradient + line-through; when bold and italic appear together, use the bold-italic purple-pink gradient.
***bui2de
## 1. Highlight vs Bold / Italic / Strikethrough

> Expected: all use the **yellow-green background band + dark text**, while bold weight / italic shape / line-through are preserved.

- Source `==**bold inside highlight**==` → Display: ==**bold inside highlight**==
- Source `**==highlight inside bold==**` → Display: **==highlight inside bold==**
- Source `==*italic inside highlight*==` → Display: ==*italic inside highlight*==
- Source `*==highlight inside italic==*` → Display: *==highlight inside italic==*
- Source `==~~strikethrough inside highlight~~==` → Display: ==~~strikethrough inside highlight~~==
- Source `~~==highlight inside strikethrough==~~` → Display: ~~==highlight inside strikethrough==~~
- Source `==***bold italic inside highlight***==` → Display: ==***bold italic inside highlight***==

> The above are the trickiest cases in Live Preview: if `==` sits right next to `**`, the editor may split the outer layer into adjacent segments (`==` tag as one segment, `**` content as another), in which case colors may show per segment. Reading mode is the source of truth.

## 2. Strikethrough vs Bold / Italic

> Expected: all use the **red → orange gradient text + line-through**, preserving bold weight / italic shape.

- Source `~~**bold inside strikethrough**~~` → Display: ~~**bold inside strikethrough**~~
- Source `**~~strikethrough inside bold~~**` → Display: **~~strikethrough inside bold~~**
- Source `~~*italic inside strikethrough*~~` → Display: ~~*italic inside strikethrough*~~
- Source `*~~strikethrough inside italic~~*` → Display: *~~strikethrough inside italic~~*
- Source `~~***bold italic inside strikethrough***~~` → Display: ~~***bold italic inside strikethrough***~~

## 3. Bold Italic / Bold / Italic

> Expected:
> - Bold alone `**x**` → **blue → purple gradient text**
> - Italic alone `*x*` → **cyan → blue gradient text**
> - Bold and italic together (`***x***`, `**x *y***`, etc.) → **purple → pink gradient text** (bold italic is its own tier, more prominent than bold alone)

- Source `**bold only**` → Display: **bold only**
- Source `*italic only*` → Display: *italic only*
- Source `***bold italic***` → Display: ***bold italic***
- Source `***italic inside bold***` → Display: ***italic inside bold***
- Source `**bold with *italic* text**` → Display: **bold with *italic* text**
- Source `*italic with **bold** text*` → Display: *italic with **bold** text*

> Note: When Chinese text sits directly against `*` or `__`, CommonMark's flanking rules may not treat it as emphasis (for example, `**__italic inside bold__**` only bolds the outer layer and leaves the underscores visible). This is not a theme color rule issue. Leave spaces around markers for nested emphasis in Chinese, or use `***x***`; prefer `__` only next to English letters or numbers.

## 4. Headings vs Other Formats

> Expected:
> - Bold / italic inside a heading → still the **heading color**; only weight / italic apply, no blue-purple or cyan-blue.
> - Strikethrough inside a heading → **red-orange gradient + line-through** (strikethrough beats heading), font size and family unchanged.
> - Highlight inside a heading → **yellow-green background band + dark text** (highlight beats heading), font size and family unchanged.

# **Bold inside H1**

## *Italic inside H2*

### ~~Strikethrough inside H3~~

#### ==Highlight inside H4==

##### **==Bold and highlight inside H5==**

###### ~~**Strikethrough and bold inside H6**~~

## 5. Comments vs Other Formats (Check in Editing Mode)

> Expected: comments have the highest precedence and always show **green → cyan gradient text** without a highlight background; glyph effects such as strikethrough / bold / italic are preserved (these lines are hidden entirely in reading mode).

- Source `%%**bold inside comment**%%` → Display: %%**bold inside comment**%%
- Source `%%*italic inside comment*%%` → Display: %%*italic inside comment*%%
- Source `%%~~strikethrough inside comment~~%%` → Display: %%~~strikethrough inside comment~~%%
- Source `%%==highlight inside comment==%%` → Display: %%==highlight inside comment==%%
- Inline combination: %%**bold in this comment**%% followed by regular text
- In a heading: **(the line below is visible in editing mode, hidden in reading mode)**

# %%comment inside heading%%

## 6. Reading Mode HTML Nesting Comparison

> The following uses raw HTML tags to verify **nesting direction** (does outer win or inner win?).
> Expected: highlight > strikethrough > bold > italic, matching the rules above.

- `<mark><strong>bold inside highlight</strong></mark>` → <mark><strong>bold inside highlight</strong></mark>
- `<strong><mark>highlight inside bold</mark></strong>` → <strong><mark>highlight inside bold</mark></strong>
- `<mark><em>italic inside highlight</em></mark>` → <mark><em>italic inside highlight</em></mark>
- `<mark><del>strikethrough inside highlight</del></mark>` → <mark><del>strikethrough inside highlight</del></mark>
- `<del><mark>highlight inside strikethrough</mark></del>` → <del><mark>highlight inside strikethrough</mark></del>
- `<del><strong>bold inside strikethrough</strong></del>` → <del><strong>bold inside strikethrough</strong></del>
- `<strong><del>strikethrough inside bold</del></strong>` → <strong><del>strikethrough inside bold</del></strong>
- `<del><em>italic inside strikethrough</em></del>` → <del><em>italic inside strikethrough</em></del>
- `<strong><em>italic inside bold</em></strong>` → <strong><em>italic inside bold</em></strong>
- `<em><strong>bold inside italic</strong></em>` → <em><strong>bold inside italic</strong></em>

Nesting inside heading tags (reading mode):

<h2><strong>Bold inside H2: should be heading blue, bold kept</strong></h2>

<h2><mark>Highlight inside H2: should be yellow-green band + dark text</mark></h2>

<h2><del>Strikethrough inside H2: should be red-orange gradient + line-through</del></h2>

## 7. Mixed Long Sentence

> The sentence below contains multiple formats at once for quick comparison:

Regular text, **bold**, *italic*, ~~strikethrough~~, ==highlight==, **==highlight bold==**, ~~**strike bold**~~, ==~~highlight strike~~==, and ***bold italic*** mixed in one paragraph.

Another paragraph for precedence: **==~~three formats at once~~==** should be highlight background + dark text (highlight > strikethrough > bold italic).

## 8. Code / Math / Links (Top Tier)

> These three formats are in the same tier and above all other formats; when nested inside each other, the **outer** one decides the color;
> other formats lose their color but keep their glyph effects.

### Code > Other Formats

- Source `**`code`**` → Display: **`code`**
- Source `*`code`*` → Display: *`code`*
- Source `==`code`==` → Display: ==`code`== (highlight background disappears)
- Source `~~`code`~~` → Display: ~~`code`~~ (line-through kept, line color follows code)
- Source `` `[a](https://example.com)` `` → Display: `[a](https://example.com)` (links are not parsed inside code)
- Source `` `$x$` `` → Display: `$x$` (math is not parsed inside code)

### Math > Other Formats

> Expected: formulas stay green (block formulas blue), outer format colors do not show.

- Source `**$x^2$**` → Display: **$x^2$**
- Source `*$x^2$*` → Display: *$x^2$*
- Source `==$x^2$==` → Display: ==$x^2$== (highlight background disappears)
- Source `~~$x^2$~~` → Display: ~~$x^2$~~ (line-through kept, line color follows math)

### Links > Other Formats

> Expected: all use rainbow gradient text + link underline; outer format colors do not show.

- Source `[**bold link**](https://example.com)` → Display: [**bold link**](https://example.com)
- Source `[~~strike link~~](https://example.com)` → Display: [~~strike link~~](https://example.com)
- Source `[==highlight link==](https://example.com)` → Display: [==highlight link==](https://example.com)
- Source `==[[Index]]==` → Display: ==[[Index]]== (outer highlight background disappears)
- Source `**[[Index]]**` → Display: **[[Index]]**
- Source `~~[[Index]]~~` → Display: ~~[[Index]]~~
- Source `[[Index|`code`]]` → Display: [[Index|`code`]]

### Nesting Among the Three: Outer Wins

> Expected: the outer format decides the color; the inner one keeps only glyph effects (bold / inline code font / formula size, etc.).

- Code inside a link (outer link → rainbow gradient): [`code`](https://example.com)
  Source: `` [`code`](https://example.com) ``
- Math inside a link (outer link → rainbow gradient): [$x^2$](https://example.com)
  Source: `[$x^2$](https://example.com)`
- Code inside an internal link (outer link → rainbow gradient): [[Index|`code`]]
- Link / math / internal link written inside code (outer code → blue gradient):
  - `` `[a](https://example.com)` `` → Display: `[a](https://example.com)`
  - `` `$x$` `` → Display: `$x$`
  - `` `[[Index]]` `` → Display: `[[Index]]`

> Note: In Markdown, code and math are not actually parsed inside links / formulas (content inside backticks / `$` is literal), so "code inside math, link inside math" only really appears in HTML nesting; CSS rules already prioritize the outer layer.

## 9. HTML Tag Combinations (Reading & Editing Modes)

> Uses HTML tags to simulate the same precedence: code / math / links are highest, outer wins when the three nest; the rest follow comment > highlight > strikethrough > heading > bold italic > bold > italic.

- Code inside highlight (code wins, highlight background disappears): <mark><code>code inside highlight</code></mark>
- Highlight inside code (code wins): <code><mark>highlight inside code</mark></code>
- Link inside code (code wins): <code><a class="internal-link" href="Index">link inside code</a></code>
- Code inside link (link wins): <a class="internal-link" href="Index"><code>code inside link</code></a>
- Highlight inside link (link wins, highlight background disappears): <a class="internal-link" href="Index"><mark>highlight inside link</mark></a>
- Highlight inside strikethrough (highlight wins, line kept): <del><mark>highlight inside strikethrough</mark></del>
- Code inside strikethrough (code wins, line kept): <del><code>code inside strikethrough</code></del>
- Bold / highlight / code / link inside heading: <h2><strong>bold inside heading</strong> <mark>highlight inside heading</mark> <code>code inside heading</code> <a class="internal-link" href="Index">link inside heading</a></h2>

### More Conflict Combinations

**Highlight vs bold / italic / bold italic / strikethrough**

- `<mark><strong>bold inside highlight</strong></mark>` → <mark><strong>bold inside highlight</strong></mark>
- `<mark><em>italic inside highlight</em></mark>` → <mark><em>italic inside highlight</em></mark>
- `<mark><strong><em>bold italic inside highlight</em></strong></mark>` → <mark><strong><em>bold italic inside highlight</em></strong></mark>
- `<mark><del>strikethrough inside highlight</del></mark>` → <mark><del>strikethrough inside highlight</del></mark>
- `<strong><mark>highlight inside bold</mark></strong>` → <strong><mark>highlight inside bold</mark></strong>
- `<strong><del>strikethrough inside bold</del></strong>` → <strong><del>strikethrough inside bold</del></strong>
- `<strong><em>italic inside bold</em></strong>` → <strong><em>italic inside bold</em></strong>

**Strikethrough vs bold / italic / bold italic**

- `<del><strong>bold inside strikethrough</strong></del>` → <del><strong>bold inside strikethrough</strong></del>
- `<del><em>italic inside strikethrough</em></del>` → <del><em>italic inside strikethrough</em></del>
- `<del><strong><em>bold italic inside strikethrough</em></strong></del>` → <del><strong><em>bold italic inside strikethrough</em></strong></del>
- `<del><mark><strong><em>highlight bold italic inside strikethrough</em></strong></mark></del>` → <del><mark><strong><em>highlight bold italic inside strikethrough</em></strong></mark></del>
- `<del><mark><strong><em>strike bold italic inside highlight</em></strong></mark></del>` → <del><mark><strong><em>strike bold italic inside highlight</em></strong></mark></del>

**Code / link / math vs all lower formats**

- `<code><strong>bold in code</strong> <em>italic in code</em> <del>strike in code</del> <mark>highlight in code</mark></code>` → <code><strong>bold in code</strong> <em>italic in code</em> <del>strike in code</del> <mark>highlight in code</mark></code>
- `<a class="internal-link" href="Index"><strong>bold in link</strong> <em>italic in link</em> <del>strike in link</del> <mark>highlight in link</mark></a>` → <a class="internal-link" href="Index"><strong>bold in link</strong> <em>italic in link</em> <del>strike in link</del> <mark>highlight in link</mark></a>
- `<mark><span class="math math-inline">x</span></mark>` → <mark><span class="math math-inline">x</span></mark>
- `<strong><span class="math math-inline">x</span></strong>` → <strong><span class="math math-inline">x</span></strong>
- `<del><span class="math math-inline">x</span></del>` → <del><span class="math math-inline">x</span></del>
- `<a class="internal-link" href="Index"><span class="math math-inline">x</span></a>` → <a class="internal-link" href="Index"><span class="math math-inline">x</span></a>
- `<code><a class="internal-link" href="Index"><span class="math math-inline">x</span></a></code>` → <code><a class="internal-link" href="Index"><span class="math math-inline">x</span></a></code>

**Multi-level nesting (outer wins)**

- `<a class="internal-link" href="Index"><del><strong><em>link strike bold italic</em></strong></del></a>` → <a class="internal-link" href="Index"><del><strong><em>link strike bold italic</em></strong></del></a>
- `<code><mark><strong><em>code highlight bold italic</em></strong></mark></code>` → <code><mark><strong><em>code highlight bold italic</em></strong></mark></code>
- `<a class="internal-link" href="Index"><mark><code><strong>link highlight code bold</strong></code></mark></a>` → <a class="internal-link" href="Index"><mark><code><strong>link highlight code bold</strong></code></mark></a>
- `<code><del><mark><strong>code strike highlight bold</strong></mark></del></code>` → <code><del><mark><strong>code strike highlight bold</strong></mark></del></code>

**Nesting inside headings (separate lines)**

<h1><strong>heading bold</strong> <em>heading italic</em> <del>heading strike</del> <mark>heading highlight</mark> <code>heading code</code> <a class="internal-link" href="Index">heading link</a></h1>

<h2><mark><del><code>heading highlight strike code</code></del></mark></h2>

<h2><mark><strong><em>heading highlight bold italic</em></strong></mark></h2>

<h3><del><strong><em>heading strike bold italic</em></strong></del></h3>

Back to [[Index]].
