
# Formatting Color Precedence

> [!info] How to Read
> **Precedence (high → low)**
>
> Code / Math / Links (same tier; when nested, the **outer one wins**) > Comments > Highlight > Strikethrough > Headings > Bold Italic > Bold > Italic.
>
> When two formats overlap, only the **color** of the highest-precedence format is shown; other formats keep their non-color effects: font weight, italic shape, line-through, heading size and font, highlight background band, etc.
>
> Suggested order: **Editing view (Live Preview)** → **Reading view** → then switch between dark / light mode once. Comments are only visible in editing mode; HTML nesting is best viewed in reading mode.

## 1. Precedence Quick Reference

### 1.1 Precedence and Colors

| Precedence | Format | Syntax | Dark Mode Default Color | Effects Kept on Conflict |
| ------- | ---- | ------------------ | --------------------------------------- | --------- |
| 0 (top tier) | Code | `` `…` `` | Blue → light blue gradient | Monospace font |
| 0 | Math | `$…$` / `$$…$$` | Inline green / block blue | Formula typesetting and size |
| 0 | Link | `[[…]]` / `[…](…)` | Rainbow gradient + underline (wavy line for external links) | Underline / wavy line |
| 1 | Comment | `%%…%%` | Green → cyan gradient | Visible in editing mode only |
| 2 | Highlight | `==…==` | Yellow-green background band + dark text | Background band |
| 3 | Strikethrough | `~~…~~` | Red → orange gradient + line-through | Line-through |
| 4 | Heading | `#` … `######` | h1 purple / h2 blue / h3 green / h4 yellow / h5 orange / h6 pink | Size and font |
| 5 | Bold Italic | `***…***` | Purple → pink gradient | Bold + italic |
| 6 | Bold | `**…**` | Blue → purple gradient | Bold weight |
| 7 | Italic | `*…*` | Cyan → blue gradient | Italic shape |

### 1.2 Decision Rules

- **Code / Math / Links** are always highest; when the three nest in each other, the **outer one wins**: code inside a link takes the link color, math inside code takes the code color.
- **Comments** outrank highlight and everything below; highlight inside a comment has no background band, strikethrough is kept but its line turns green. When highlight wraps a comment, it is still shown as a comment. But if there is code / math / link inside a comment, **those three still win**.
- **Highlight** outranks strikethrough, headings, bold, italic, and bold italic: shows the background band and dark text; line-through, weight, italic, and heading size are all kept.
- **Strikethrough** outranks headings, bold, italic, and bold italic: shows red-orange gradient + line-through.
- **Headings** outrank bold, italic, and bold italic: shows the heading color; weight / italic are kept.
- **Bold Italic** outranks bold and italic: whenever weight and italic appear together, the purple-pink gradient is used.
- Only highlight has a background band; all other formats are text gradients or solid colors.

### 1.3 Single Format Baseline

- Source `==highlight==` → Display: ==highlight==
- Source `~~strikethrough~~` → Display: ~~strikethrough~~
- Source `**bold**` → Display: **bold**
- Source `*italic*` → Display: *italic*
- Source `***bold italic***` → Display: ***bold italic***
- Source `` `inline code` `` → Display: `inline code`
- Source `$x^2$` → Display: $x^2$
- Source `[[Index]]` → Display: [[Index]]
- Source `[external link](https://example.com)` → Display: [external link](https://example.com)
- Source `%%comment: visible in editing mode only%%` → Display: %%comment: visible in editing mode only%%

### 1.4 Block Formula Baseline

Source:

```markdown
$$
E = mc^2
$$
```

Display:

$$
E = mc^2
$$

## 2. Comments × Other Formats (Editing Mode Only)

> [!warning] Editing Mode Only
> Reading mode deletes `%%…%%` entirely, including everything inside it. The items below are only visible in editing mode.
> Expected: colors unify into the comment's green-cyan gradient; highlight backgrounds are removed; strikethrough is kept but its line turns green; bold, italic, and heading sizes are still kept.
> Exception: if a comment contains code / math / link, the top-tier format wins (see 2.3).

### 2.1 Comment on the Outside (Comment Wins)

- Bold inside comment: %%**bold inside comment**%%
- Italic inside comment: %%*italic inside comment*%%
- Bold italic inside comment: %%***bold italic inside comment***%%
- Strikethrough inside comment: %%~~strikethrough inside comment~~%%
- Highlight inside comment: %%==highlight inside comment==%%
- Highlight + strikethrough inside comment: %%==~~highlight strike inside comment~~==%%
- In a sentence: this is normal text, %%**bold inside a comment in the middle**%% then normal text continues.

Source reference:

- `%%**bold inside comment**%%`
- `%%*italic inside comment*%%`
- `%%***bold italic inside comment***%%`
- `%%~~strikethrough inside comment~~%%`
- `%%==highlight inside comment==%%`
- `%%==~~highlight strike inside comment~~==%%`

### 2.2 Comment on the Inside (Comment Still Wins)

- Bold wrapping comment: **%%comment inside bold%%**
- Italic wrapping comment: *%%comment inside italic%%*
- Strikethrough wrapping comment: ~~%%comment inside strikethrough%%~~
- Highlight wrapping comment: ==%%comment inside highlight%%==
- Bold italic wrapping comment: ***%%comment inside bold italic%%***

Source reference:

- `**%%comment inside bold%%**`
- `*%%comment inside italic%%*`
- `~~%%comment inside strikethrough%%~~`
- `==%%comment inside highlight%%==`
- `***%%comment inside bold italic%%***`

### 2.3 Comment vs Top-Tier Formats (Code / Math / Link Win)

- Code inside comment: %%`code inside comment`%%
- Math inside comment: %%$x^2$%%
- Internal link inside comment: %%[[Index]]%%
- External link inside comment: %%[external link inside comment](https://example.com)%%

Source reference:

- ``%%`code inside comment`%%``
- `%%$x^2$%%`
- `%%[[Index]]%%`
- `%%[external link inside comment](https://example.com)%%`

### 2.4 Comment + Multi-Level Nesting

- Comment + bold + italic: %%***three comment layers: bold italic***%%
- Comment + highlight + bold + italic: %%***==four comment layers: bold italic highlight==***%%
- Comment + strikethrough + bold: %%~~**three comment layers: strike bold**~~%%

Source reference:

- `%%***three comment layers: bold italic***%%`
- `%%***==four comment layers: bold italic highlight==***%%`
- `%%~~**three comment layers: strike bold**~~%%`

## 3. Highlight Wins

> [!tip] Expected
> Everything is **yellow-green background band + dark text**; bold / italic / bold italic glyphs are kept, strikethrough is kept and its line color becomes light (readable on the highlight band).

### 3.1 Highlight on the Outside

- Bold inside highlight: ==**bold inside highlight**==
- Italic inside highlight: ==*italic inside highlight*==
- Bold italic inside highlight: ==***bold italic inside highlight***==
- Strikethrough inside highlight: ==~~strikethrough inside highlight~~==

Source reference:

- `==**bold inside highlight**==`
- `==*italic inside highlight*==`
- `==***bold italic inside highlight***==`
- `==~~strikethrough inside highlight~~==`

### 3.2 Highlight on the Inside

- Bold wrapping highlight: **==highlight inside bold==**
- Italic wrapping highlight: *==highlight inside italic==*
- Bold italic wrapping highlight: ***==highlight inside bold italic==***
- Strikethrough wrapping highlight: ~~==highlight inside strikethrough==~~

Source reference:

- `**==highlight inside bold==**`
- `*==highlight inside italic==*`
- `***==highlight inside bold italic==***`
- `~~==highlight inside strikethrough==~~`

### 3.3 Highlight + Strikethrough + Bold / Italic (Three Layers)

- Highlight + strikethrough + bold: ==~~**highlight strike bold**~~==
- Strikethrough + highlight + bold: ~~==**strike highlight bold**==~~
- Highlight + strikethrough + bold italic: ==~~***highlight strike bold italic***~~==
- Bold wrapping highlight wrapping strikethrough: **==~~bold highlight strike~~==**

## 4. Strikethrough Wins

> [!tip] Expected
> Everything is **red → orange gradient text + line-through**; bold / italic / bold italic glyphs are kept, and heading sizes are also kept (see Section 6).

### 4.1 Strikethrough on the Outside

- Bold inside strikethrough: ~~**bold inside strikethrough**~~
- Italic inside strikethrough: ~~*italic inside strikethrough*~~
- Bold italic inside strikethrough: ~~***bold italic inside strikethrough***~~

Source reference:

- `~~**bold inside strikethrough**~~`
- `~~*italic inside strikethrough*~~`
- `~~***bold italic inside strikethrough***~~`

### 4.2 Strikethrough on the Inside

- Bold wrapping strikethrough: **~~strikethrough inside bold~~**
- Italic wrapping strikethrough: *~~strikethrough inside italic~~*
- Bold italic wrapping strikethrough: ***~~strikethrough inside bold italic~~***

Source reference:

- `**~~strikethrough inside bold~~**`
- `*~~strikethrough inside italic~~*`
- `***~~strikethrough inside bold italic~~***`

### 4.3 Strikethrough + Multi-Level Nesting

- Strikethrough + bold + italic: ~~***three strike layers: bold italic***~~
- Bold + italic + strikethrough: ***~~bold italic strike three layers~~***
- Strikethrough + highlight + bold: ~~==**strike highlight bold**==~~ (highlight wins)

## 5. Bold Italic / Bold / Italic

> [!tip] Expected
>
> - Bold alone `**x**` → **blue → purple gradient**
> - Italic alone `*x*` → **cyan → blue gradient**
> - Bold and italic together → **purple → pink gradient** (bold italic is its own tier)

### 5.1 Single Tiers

- Bold only: **bold only**
- Italic only: *italic only*
- Bold italic: ***bold italic***

### 5.2 Nesting

- Italic inside bold: **bold with *italic* text**
- Bold inside italic: *italic with **bold** text*
- Italic inside bold for part of the text only: **this part is bold, only *these two words are italic*, then bold again**

> [!note] Parsing Limitation for CJK Text Next to Markers
> CommonMark's flanking rules prevent CJK text directly touching `*` or `__` from being recognized as emphasis; for example, `**__italic inside bold__**` only bolds the outer layer and leaves the underscores visible. This is not a color rule issue.
> For nested emphasis in CJK text, leave spaces on both sides of the markers, or use `***bold italic***` directly; prefer `__` only next to English letters / numbers.

### 5.3 Three-Layer Combinations with Other Formats

- Bold italic + highlight: `***==x==***` (highlight wins)
- Bold italic + strikethrough: `***~~x~~***` (strikethrough wins)
- See 3.2 and 4.2 for the results of the two combinations above.

## 6. Headings

### 6.1 Heading Color Scale

# Heading 1: Purple

## Heading 2: Blue

### Heading 3: Green

#### Heading 4: Yellow

##### Heading 5: Orange

###### Heading 6: Pink

### 6.2 Bold / Italic / Bold Italic Inside Headings (Heading Wins)

> Expected: shows the heading color; bold weight / italic / bold italic are kept, no longer turning blue-purple or cyan-blue.

#### **Bold: should be heading color + bold**

#### *Italic: should be heading color + italic*

#### ***Bold italic: should be heading color + bold italic***

### 6.3 Strikethrough / Highlight / Comment Inside Headings (Those Win)

#### ~~Strikethrough: should be red-orange gradient + line-through~~

#### ==Highlight: should be yellow-green band + dark text==

#### %%Comment: green-cyan in editing mode, whole line disappears in reading mode%%

### 6.4 Combinations Inside Headings

#### ==~~Highlight + strikethrough: highlight wins~~==

#### ~~**Strikethrough + bold: strikethrough wins**~~

#### **==Bold + highlight: highlight wins==**

#### ***==Bold italic + highlight: highlight wins==***

#### **~~Bold + strikethrough: strikethrough wins~~**

#### ==~~***Highlight + strike + bold italic: highlight wins***~~==

### 6.5 Code / Math / Links Inside Headings (Top Tier Wins)

#### **`code`**: code wins

#### ==`code`==: code wins

#### **$x^2$**: math wins

#### ~~$x^2$~~: math wins

#### **[[Index]]**: link wins

#### ==[[Index]]==: link wins

#### [**bold inside link**](https://example.com): link wins

#### ~~[strike link](https://example.com)~~: link wins

## 7. Code / Math / Links (Top Tier)

> [!important] Rule
> The three are in the same tier and above all other formats. When they nest in each other, the **outer one decides the color**; the inner one keeps only glyph effects (monospace font, formula size, underline, etc.).

### 7.1 Code Over Lower Formats

- Code inside bold: **`code`**
- Code inside italic: *`code`*
- Code inside highlight: ==`code`== (highlight band disappears)
- Code inside strikethrough: ~~`code`~~ (line-through kept)
- Code inside bold italic: ***`code`***

Source reference:

- ``**`code`**``
- ``*`code`*``
- ``==`code`==``
- ``~~`code`~~``
- ``***`code`***``

### 7.2 Math Over Lower Formats

> Inline formulas are green, block formulas are blue.

- Math inside bold: **$x^2$**
- Math inside italic: *$x^2$*
- Math inside highlight: ==$x^2$== (highlight band disappears)
- Math inside strikethrough: ~~$x^2$~~ (line-through kept)
- Math inside bold italic: ***$x^2$***

Source reference:

- `**$x^2$**`
- `*$x^2$*`
- `==$x^2$==`
- `~~$x^2$~~`
- `***$x^2$***`

### 7.3 Links Over Lower Formats

- Bold link: [**bold link**](https://example.com)
- Italic link: [*italic link*](https://example.com)
- Bold italic link: [***bold italic link***](https://example.com)
- Strikethrough link: [~~strike link~~](https://example.com)
- Highlight link: [==highlight link==](https://example.com)
- Internal link with bold: **[[Index]]**
- Internal link with strikethrough: ~~[[Index]]~~
- Internal link with highlight: ==[[Index]]==

Source reference:

- `[**bold link**](https://example.com)`
- `[*italic link*](https://example.com)`
- `[***bold italic link***](https://example.com)`
- `[~~strike link~~](https://example.com)`
- `[==highlight link==](https://example.com)`
- `**[[Index]]**`
- `~~[[Index]]~~`
- `==[[Index]]==`

### 7.4 Nesting Among the Three: Outer Wins

Directions that can be written directly in Markdown:

- Code inside a link (link wins): [`code`](https://example.com)
- Math inside a link (link wins; editing mode does not parse formulas, only reading mode renders them): [$x^2$](https://example.com)
- Highlight inside a link (link wins): [==highlight==](https://example.com)
- Code inside a wikilink alias (link wins in editing mode; see 7.5 for reading mode): [[Index|`code`]]

Writing links / math / wikilinks inside code (code wins, content is shown literally):

- `` `[link](https://example.com)` `` → `[link](https://example.com)`
- `` `$x$` `` → `$x$`
- `` `[[Index]]` `` → `[[Index]]`

> Note: In Markdown syntax, code and math are not truly parsed inside links; the contents of backticks / `$` are treated literally. So true nesting like "link inside math, math inside code" can only be simulated with HTML, see Section 8.
>
> Also, `$...$` inside link **text** does not turn into a formula in editing mode; it only renders in reading mode. This is an Obsidian parsing limitation, unrelated to color precedence.

### 7.5 Notes on Link Aliases

- Editing mode: ``[[Index|`code`]]`` renders the backticks in the alias as code, but the color is still the link color.
- Reading mode: wikilink aliases do not parse inline formatting, so ``[[Index|`code`]]`` shows the backticks literally; to test "code inside link" use standard Markdown links ``[`code`](…)`` or the HTML in Section 8.

### 7.6 Various Formats of Wikilinks (Internal Links)

> Wikilinks and external links belong to the same link tier: no matter what format wraps them, **the link decides the color**; other formats keep only non-color effects (weight, italic, line-through, heading size).

#### Single Format Wrapping

- Baseline: [[Index]]
- Bold: **[[Index]]**
- Italic: *[[Index]]*
- Bold italic: ***[[Index]]***
- Strikethrough: ~~[[Index]]~~
- Highlight: ==[[Index]]== (highlight band disappears)
- Comment (editing mode only): %%[[Index]]%%
- Code (code wins, shown literally): `[[Index]]`

Source reference:

- `[[Index]]`
- `**[[Index]]**`
- `*[[Index]]*`
- `***[[Index]]***`
- `~~[[Index]]~~`
- `==[[Index]]==`
- `%%[[Index]]%%`
- `` `[[Index]]` ``

#### Wikilinks Inside Headings

#### **[[Index]]**: bold wikilink inside heading

#### ~~[[Index]]~~: strikethrough wikilink inside heading

#### ==[[Index]]==: highlight wikilink inside heading

> Link wins; the heading keeps only its size and font.

#### Combinations

- Highlight + strike + wikilink: ==~~[[Index]]~~==
- Strike + highlight + wikilink: ~~==[[Index]]==~~
- Bold + highlight + wikilink: **==[[Index]]==**
- Wikilink + bold + highlight: ==**[[Index]]**==
- Comment + wikilink (editing mode only): %%**[[Index]]**%%

Source reference:

- `==~~[[Index]]~~==`
- `~~==[[Index]]==~~`
- `**==[[Index]]==**`
- `==**[[Index]]**==`
- `%%**[[Index]]**%%`

#### Formats Inside the Alias (Not Recommended)

- [[Index|***bold alias***]] → editing mode may split the link; reading mode shows `**bold alias**` literally
- [[Index|*italic alias*]]
- [[Index|~~strike alias~~]]
- [[Index|==highlight alias==]]
- [[Index|`code`]] → editing mode may hide the backticks; reading mode shows them literally
- [[Index|$x^2$]] → math inside the alias is not rendered

> Wikilink aliases are treated as plain text; to format a wikilink, wrap the whole link on the outside rather than putting the format inside the alias.

## 8. Reading Mode HTML Nesting

> [!info] Usage
> This section is written directly with HTML tags to verify **nesting direction**. Reading mode renders it most faithfully; in editing mode they appear as HTML embed blocks, with the same color rules.
> The `<span class="math math-inline">x</span>` below is a math container used purely for color demonstration (not real formula rendering), to check the precedence of the math color against other formats.

### 8.1 Lower Formats

- `<mark><strong>bold inside highlight</strong></mark>` → <mark><strong>bold inside highlight</strong></mark>
- `<strong><mark>highlight inside bold</mark></strong>` → <strong><mark>highlight inside bold</mark></strong>
- `<mark><em>italic inside highlight</em></mark>` → <mark><em>italic inside highlight</em></mark>
- `<em><mark>highlight inside italic</mark></em>` → <em><mark>highlight inside italic</mark></em>
- `<mark><del>strikethrough inside highlight</del></mark>` → <mark><del>strikethrough inside highlight</del></mark>
- `<del><mark>highlight inside strikethrough</mark></del>` → <del><mark>highlight inside strikethrough</mark></del>
- `<del><strong>bold inside strikethrough</strong></del>` → <del><strong>bold inside strikethrough</strong></del>
- `<strong><del>strikethrough inside bold</del></strong>` → <strong><del>strikethrough inside bold</del></strong>
- `<del><em>italic inside strikethrough</em></del>` → <del><em>italic inside strikethrough</em></del>
- `<em><del>strikethrough inside italic</del></em>` → <em><del>strikethrough inside italic</del></em>
- `<strong><em>italic inside bold</em></strong>` → <strong><em>italic inside bold</em></strong>
- `<em><strong>bold inside italic</strong></em>` → <em><strong>bold inside italic</strong></em>

### 8.2 Code / Math / Links

- `<code><mark>highlight inside code</mark></code>` → <code><mark>highlight inside code</mark></code>
- `<mark><code>code inside highlight</code></mark>` → <mark><code>code inside highlight</code></mark>
- `<code><del>strike inside code</del></code>` → <code><del>strike inside code</del></code>
- `<del><code>code inside strike</code></del>` → <del><code>code inside strike</code></del>
- `<code><a class="internal-link" href="Index">link inside code</a></code>` → <code><a class="internal-link" href="Index">link inside code</a></code>
- `<a class="internal-link" href="Index"><code>code inside link</code></a>` → <a class="internal-link" href="Index"><code>code inside link</code></a>
- `<a class="internal-link" href="Index"><mark>highlight inside link</mark></a>` → <a class="internal-link" href="Index"><mark>highlight inside link</mark></a>
- `<a class="internal-link" href="Index"><del>strike inside link</del></a>` → <a class="internal-link" href="Index"><del>strike inside link</del></a>
- `<a class="internal-link" href="Index"><span class="math math-inline">x</span></a>` → <a class="internal-link" href="Index"><span class="math math-inline">x</span></a>
- `<code><span class="math math-inline">x</span></code>` → <code><span class="math math-inline">x</span></code>

> [!warning] Math on the Outside Cannot Be Demonstrated with HTML
> Everything inside `span.math` is handed to MathJax; `<a>`, `<code>`, `<mark>` inside it are typeset as LaTeX source and do not become real child elements. So "link inside math / code inside math" has no working HTML syntax; the matching "outer wins" rules in the theme are only fallbacks.

### 8.3 External Links

> External and internal links belong to the same link tier: the color is always decided by the external link, showing a rainbow gradient + wavy line; inner formats keep only glyph effects and do not show their own colors.

- `<a class="external-link" href="https://example.com">external link baseline</a>` → <a class="external-link" href="https://example.com">external link baseline</a>
- `<a class="external-link" href="https://example.com"><strong>bold inside external link</strong></a>` → <a class="external-link" href="https://example.com"><strong>bold inside external link</strong></a>
- `<strong><a class="external-link" href="https://example.com">bold external link</a></strong>` → <strong><a class="external-link" href="https://example.com">bold external link</a></strong>
- `<a class="external-link" href="https://example.com"><em>italic inside external link</em></a>` → <a class="external-link" href="https://example.com"><em>italic inside external link</em></a>
- `<a class="external-link" href="https://example.com"><del>strike inside external link</del></a>` → <a class="external-link" href="https://example.com"><del>strike inside external link</del></a>
- `<del><a class="external-link" href="https://example.com">strike external link</a></del>` → <del><a class="external-link" href="https://example.com">strike external link</a></del> (external link color + rainbow line-through)
- `<a class="external-link" href="https://example.com"><mark>highlight inside external link</mark></a>` → <a class="external-link" href="https://example.com"><mark>highlight inside external link</mark></a> (highlight band disappears)
- `<a class="external-link" href="https://example.com"><code>code inside external link</code></a>` → <a class="external-link" href="https://example.com"><code>code inside external link</code></a> (external link wins)
- `<code><a class="external-link" href="https://example.com">external link inside code</a></code>` → <code><a class="external-link" href="https://example.com">external link inside code</a></code> (code wins, underline kept)
- `<a class="external-link" href="https://example.com"><span class="math math-inline">x</span></a>` → <a class="external-link" href="https://example.com"><span class="math math-inline">x</span></a> (external link wins)
- `<a class="external-link" href="https://example.com"><del><strong><em>external link multi-level</em></strong></del></a>` → <a class="external-link" href="https://example.com"><del><strong><em>external link multi-level</em></strong></del></a>

<h2><strong><a class="external-link" href="https://example.com">Bold external link inside heading: external link rainbow gradient + wavy line</a></strong></h2>

<h2><a class="external-link" href="https://example.com">External link inside heading: external link wins</a></h2>

<h2><a class="external-link" href="https://example.com"><strong>Bold external link inside heading: external link wins</strong></a></h2>

<h2><del><a class="external-link" href="https://example.com">Strike external link inside heading: external link wins</a></del></h2>

### 8.4 Nesting Inside Headings

<h2><strong>Bold inside H2: heading blue + bold</strong></h2>

<h2><em>Italic inside H2: heading blue + italic</em></h2>

<h2><del>Strikethrough inside H2: red-orange gradient + line-through</del></h2>

<h2><mark>Highlight inside H2: yellow-green band + dark text</mark></h2>

<h2><code>Code inside H2: code gradient</code></h2>

<h2><a class="internal-link" href="Index">Link inside H2: rainbow gradient</a></h2>

<h2><span class="math math-inline">x</span>: math inside H2</h2>

<h2><mark><del><code>Highlight + strike + code inside heading: code wins</code></del></mark></h2>

### 8.5 Multi-Level Nesting (Outer Wins)

- `<a class="internal-link" href="Index"><del><strong><em>link strike bold italic</em></strong></del></a>` → <a class="internal-link" href="Index"><del><strong><em>link strike bold italic</em></strong></del></a>
- `<code><mark><strong><em>code highlight bold italic</em></strong></mark></code>` → <code><mark><strong><em>code highlight bold italic</em></strong></mark></code>
- `<a class="internal-link" href="Index"><mark><code><strong>link highlight code bold</strong></code></mark></a>` → <a class="internal-link" href="Index"><mark><code><strong>link highlight code bold</strong></code></mark></a>
- `<code><del><mark><strong>code strike highlight bold</strong></mark></del></code>` → <code><del><mark><strong>code strike highlight bold</strong></mark></del></code>
- `<mark><del><strong><em>highlight strike bold italic</em></strong></del></mark>` → <mark><del><strong><em>highlight strike bold italic</em></strong></del></mark>

> The two combinations where math wraps HTML on the outside (math wrapping code / math wrapping highlight) cannot work; see the note in 8.2 for why.

### 8.6 Highlight Wrapping Check

> [!tip] What to Check
> Narrow the window so the highlighted headings below wrap naturally. Expected: the yellow-green background bands of the two lines touch but do not overlap; the second line does not cover the bottom color of the first line.

## ==H2 multi-line highlight: this line is deliberately long to verify that when the highlight wraps automatically, the yellow-green bands on adjacent lines do not overlap and the second line does not cover the bottom color of the first line==

# ==H1 multi-line highlight: this line is also deliberately long to verify that even for the largest heading, the highlight bands still do not overlap after wrapping==

<h2><mark>Highlight inside H2 that is deliberately long enough to wrap onto a second line, checking that the two highlight bands stay separated and do not overlap.</mark></h2>

<h1><mark>Highlight inside H1 that is deliberately long enough to wrap onto a second line, checking that the two highlight bands stay separated and do not overlap.</mark></h1>

## 9. Mixed Long Sentences

> Multiple formats in the same paragraph for easy comparison at a glance.

Normal text, **bold**, *italic*, ~~strikethrough~~, ==highlight==, ***bold italic***, `inline code`, $x^2$, [[Index]], [external link](https://example.com) on the same line.

Nested comparison: **==highlight bold==**, ~~**strike bold**~~, ==~~highlight strike~~==, ***==bold italic highlight==***, ~~***strike bold italic***~~ in a row.

Three-layer comparison: **==~~bold highlight strike~~==** should be highlight band + dark text; ~~**==strike bold highlight==**~~ should also be highlight band + dark text; ==~~***highlight strike bold italic***~~== likewise highlight wins.

Top-tier mixed: [**bold inside link**](https://example.com), [~~strike inside link~~](https://example.com), **[[Index]]**, ~~[[Index]]~~, `[link](https://example.com) inside code` — all take their color from the top-tier format.

Comment mixed (editing mode only): after this text comes %%**bold inside comment**%%, then back to normal text.

## 10. Notes

- **Editing mode vs Reading mode**: comments disappear entirely in reading mode; wikilink aliases do not parse inline formatting in reading mode; raw HTML renders most faithfully in reading mode.
- **CJK and emphasis markers**: CJK text directly touching `*` / `__` may not be parsed (CommonMark flanking rules); add spaces or use `***…***`.
- **Colored highlights**: if red / orange / yellow / green / blue / purple highlights are enabled, the background band switches to the matching color, while dark text and precedence stay the same.
- **Unresolved internal links**: non-existent internal links show as low-saturation gray + straight underline and do not take part in the rainbow link colors; this example consistently uses the existing [[Index]].
- **Printing**: color precedence rules apply on screen only; printing uses a simplified palette.

Back to [[Index]].
