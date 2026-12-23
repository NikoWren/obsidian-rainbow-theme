# HTML Elements

## Inline Semantics

- Keys: <kbd>Ctrl</kbd> + <kbd>Shift</kbd> + <kbd>P</kbd>
- Key combinations: <kbd>Ctrl</kbd>+<kbd>C</kbd>, <kbd>⌘</kbd>+<kbd>K</kbd>
- Program output: <samp>Build finished in 1.23s</samp>
- Variables: <var>x</var>, <var>y</var>, <var>result</var>
- Abbreviations: <abbr title="HyperText Markup Language">HTML</abbr>, <abbr title="Cascading Style Sheets">CSS</abbr>
- Highlight: <mark>marked text</mark>
- Insert: <ins>newly inserted content</ins>
- Delete: <del>deleted content</del>
- Subscript: H<sub>2</sub>O, CO<sub>2</sub>
- Superscript: x<sup>2</sup>, e<sup>iπ</sup>
- Short quote: <q>inline short quote</q>
- Work title: <cite>Obsidian Docs</cite>
- Term: <dfn>semantic HTML</dfn>
- Ruby: <ruby>Ruby<rp>(</rp><rt>annotation</rt><rp>)</rp></ruby>
- Small text: <small>This is small text</small>
- Underline: <u>underlined text</u>
- Strikethrough: <s>outdated text</s>
- Monospace: <code>inline code</code>
- Emphasis: <strong>strong</strong>, <em>emphasis</em>

## Block Elements

### Details / Summary (Collapsed by Default)

<details>
  <summary>Click to expand: content collapsed by default</summary>
  <p>This is the collapsed content. It can contain <strong>formatting</strong>, <code>code</code>, and lists:</p>
  <ul>
    <li>Item A</li>
    <li>Item B</li>
  </ul>
</details>

### Details (Expanded by Default)

<details open>
  <summary>Content expanded by default</summary>
  <p>This block is expanded by default.</p>
  <blockquote>It can also contain a quote.</blockquote>
</details>

### Fieldset / Legend

<fieldset>
  <legend>Group title</legend>
  <p>Content inside the fieldset.</p>
  <label>Name: <input type="text" placeholder="Enter a name"></label>
</fieldset>

### Figure / Figcaption

<figure>
  <svg width="360" height="203" viewBox="0 0 640 360" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <linearGradient id="fig-g" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stop-color="#4cc9f0"/>
        <stop offset="50%" stop-color="#b388ff"/>
        <stop offset="100%" stop-color="#ffb703"/>
      </linearGradient>
    </defs>
    <rect width="640" height="360" rx="24" fill="#0d1117"/>
    <rect x="24" y="24" width="592" height="312" rx="16" fill="url(#fig-g)" opacity="0.92"/>
    <text x="320" y="200" text-anchor="middle" font-family="sans-serif" font-size="48" fill="#0d1117">Figure</text>
  </svg>
  <figcaption>Figure 1: inline SVG and figcaption styling.</figcaption>
</figure>

### Progress

<p>Download progress: <progress value="65" max="100">65%</progress></p>
<p>Indeterminate progress: <progress></progress></p>

### Meter

<p>Battery: <meter value="0.7" min="0" max="1" low="0.3" high="0.8" optimum="0.9">70%</meter></p>
<p>Rating: <meter value="4" min="0" max="5" low="2" high="4" optimum="5">4 / 5</meter></p>

### Dialog

<dialog open>
  <p>This is a dialog element that is open by default.</p>
  <p>Used to check the surface color and border of a native dialog inside note content.</p>
</dialog>

### Separator and Grouping

<hr>
<p>Above is a native <code>&lt;hr&gt;</code>.</p>

## Form Controls

<p>
  <label>Text: <input type="text" value="Sample text"></label>
</p>
<p>
  <label>Search: <input type="search" placeholder="Search…"></label>
</p>
<p>
  <label>Email: <input type="email" placeholder="name@example.com"></label>
</p>
<p>
  <label>Number: <input type="number" value="12" min="0" max="100"></label>
</p>
<p>
  <label>Date: <input type="date" value="2026-12-10"></label>
</p>
<p>
  <label>Checkbox: <input type="checkbox" checked> Checked</label>
  <label><input type="checkbox"> Unchecked</label>
</p>
<p>
  <label>Radio: <input type="radio" name="demo" checked> A</label>
  <label><input type="radio" name="demo"> B</label>
</p>
<p>
  <label>Slider: <input type="range" min="0" max="100" value="40"></label>
</p>
<p>
  <label>Color: <input type="color" value="#4cc9f0"></label>
</p>
<p>
  <label>Select:
    <select>
      <option>Option one</option>
      <option selected>Option two</option>
      <option>Option three</option>
    </select>
  </label>
</p>
<p>
  <label>Textarea: <br><textarea rows="4" cols="40" placeholder="Enter multiple lines…"></textarea></label>
</p>
<p>
  <button type="button">Regular button</button>
  <button type="button" disabled>Disabled button</button>
</p>

## HTML Headings and Paragraphs

<h3>HTML Heading 3</h3>
<p>This is a native <code>&lt;p&gt;</code> paragraph for comparing paragraph spacing with Markdown paragraphs.</p>
<p>Second native paragraph.</p>

## Inline SVG

<svg width="320" height="120" viewBox="0 0 320 120" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <linearGradient id="svg-g" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0%" stop-color="#4cc9f0"/>
      <stop offset="50%" stop-color="#b388ff"/>
      <stop offset="100%" stop-color="#ffb703"/>
    </linearGradient>
  </defs>
  <rect x="4" y="4" width="312" height="112" rx="16" fill="url(#svg-g)"/>
  <text x="160" y="70" text-anchor="middle" font-family="sans-serif" font-size="24" fill="#0d1117">Inline SVG</text>
</svg>

## Native Table

<table>
  <thead>
    <tr><th>Name</th><th>Count</th><th>Description</th></tr>
  </thead>
  <tbody>
    <tr><td>A</td><td>1</td><td>First row</td></tr>
    <tr><td>B</td><td>2</td><td>Second row</td></tr>
  </tbody>
</table>

## Quotes and Code

<blockquote>
  <p>Native HTML blockquote.</p>
</blockquote>

<pre><code>
Native pre / code block
Second line
</code></pre>

## Figure Wrapping Other Content

<p>The same <code>&lt;figure&gt;</code> semantics can wrap any standalone content, with the caption placed in <code>&lt;figcaption&gt;</code>:</p>

<figure>
  <pre><code>function greet(name) {
  return `Hello, ${name}!`;
}</code></pre>
  <figcaption>Figure 2: figure wrapping a code block.</figcaption>
</figure>

<figure>
  <table>
    <thead>
      <tr><th>Metric</th><th>Value</th></tr>
    </thead>
    <tbody>
      <tr><td>Visits</td><td>1,024</td></tr>
      <tr><td>Conversion rate</td><td>3.6%</td></tr>
      <tr><td>Average duration</td><td>2 min 18 sec</td></tr>
    </tbody>
  </table>
  <figcaption>Figure 3: figure wrapping a table.</figcaption>
</figure>

<figure>
  <svg width="360" height="170" viewBox="0 0 360 170" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Bar chart example">
    <line x1="40" y1="145" x2="330" y2="145" style="stroke: var(--background-modifier-border)" stroke-width="1"/>
    <rect x="60" y="85" width="36" height="60" rx="6" style="fill: var(--figure-color-6)"/>
    <rect x="115" y="55" width="36" height="90" rx="6" style="fill: var(--figure-color-5)"/>
    <rect x="170" y="70" width="36" height="75" rx="6" style="fill: var(--figure-color-4)"/>
    <rect x="225" y="35" width="36" height="110" rx="6" style="fill: var(--figure-color-2)"/>
    <rect x="280" y="65" width="36" height="80" rx="6" style="fill: var(--figure-color-7)"/>
    <text x="78" y="163" text-anchor="middle" font-size="12" style="fill: var(--text-muted)">Jan</text>
    <text x="133" y="163" text-anchor="middle" font-size="12" style="fill: var(--text-muted)">Feb</text>
    <text x="188" y="163" text-anchor="middle" font-size="12" style="fill: var(--text-muted)">Mar</text>
    <text x="243" y="163" text-anchor="middle" font-size="12" style="fill: var(--text-muted)">Apr</text>
    <text x="298" y="163" text-anchor="middle" font-size="12" style="fill: var(--text-muted)">May</text>
  </svg>
  <figcaption>Figure 4: figure wrapping a native SVG bar chart.</figcaption>
</figure>

<figure>
  <blockquote>
    <p>A blockquote can also be the main content of a figure.</p>
  </blockquote>
  <figcaption>Figure 5: figure wrapping a blockquote.</figcaption>
</figure>

<figure>
  <details open>
    <summary>Expanded details</summary>
    <p>Collapsible details can also be placed inside a figure.</p>
  </details>
  <figcaption>Figure 6: figure wrapping details.</figcaption>
</figure>

## New Elements

<p>Native <mark>highlight mark</mark>, whose background follows the theme highlight color.</p>

<figure>
  <img class="svg-figure-img" src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='240' height='120'%3E%3Crect width='240' height='120' rx='12' fill='%23a9c4e5'/%3E%3Ccircle cx='72' cy='60' r='30' fill='%23e8c19a'/%3E%3Crect x='130' y='30' width='72' height='60' rx='10' fill='%23c2afe1'/%3E%3C/svg%3E" alt="Image example">
  <figcaption>Figure 7: native img (8px radius, adaptive width).</figcaption>
</figure>

<p>
  <label>Choose file: <input type="file"></label>
</p>

<p>
  <input type="submit" value="Submit">
  <input type="reset" value="Reset">
  <input type="button" value="Regular button">
  <input type="submit" value="Disabled submit" disabled>
</p>

## SVG Feature Examples

<figure>
  <svg width="360" height="130" viewBox="0 0 360 130" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Basic shapes">
    <rect x="10" y="25" width="60" height="60" rx="12" style="fill: var(--figure-color-6)"/>
    <circle cx="110" cy="55" r="30" style="fill: var(--figure-color-4)"/>
    <ellipse cx="180" cy="55" rx="38" ry="24" style="fill: var(--figure-color-2)"/>
    <polygon points="240,25 270,55 240,85 210,55" style="fill: var(--figure-color-7)"/>
    <path d="M300 85 C300 45 340 45 340 85" fill="none" style="stroke: var(--figure-color-5)" stroke-width="6" stroke-linecap="round"/>
    <text x="180" y="120" text-anchor="middle" font-size="13" style="fill: var(--text-muted)">rect · circle · ellipse · polygon · path</text>
  </svg>
  <figcaption>Figure 8: basic shapes and text, filled with theme variables.</figcaption>
</figure>

<figure>
  <svg width="360" height="130" viewBox="0 0 360 130" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Gradients">
    <defs>
      <linearGradient id="svgdemo-lin" x1="0" x2="1">
        <stop offset="0%" style="stop-color: var(--figure-color-5)"/>
        <stop offset="100%" style="stop-color: var(--figure-color-1)"/>
      </linearGradient>
      <radialGradient id="svgdemo-rad">
        <stop offset="0%" style="stop-color: var(--figure-color-7)"/>
        <stop offset="100%" style="stop-color: var(--figure-color-6)"/>
      </radialGradient>
    </defs>
    <rect x="20" y="20" width="150" height="80" rx="14" fill="url(#svgdemo-lin)"/>
    <circle cx="270" cy="60" r="44" fill="url(#svgdemo-rad)"/>
    <text x="180" y="122" text-anchor="middle" font-size="13" style="fill: var(--text-muted)">linearGradient · radialGradient</text>
  </svg>
  <figcaption>Figure 9: linear and radial gradients.</figcaption>
</figure>

<figure>
  <svg width="360" height="130" viewBox="0 0 360 130" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Filter shadow">
    <defs>
      <filter id="svgdemo-shadow" x="-30%" y="-30%" width="160%" height="160%">
        <feDropShadow dx="0" dy="6" stdDeviation="6" flood-color="#0f172a" flood-opacity="0.25"/>
      </filter>
    </defs>
    <rect x="40" y="25" width="120" height="65" rx="12" style="fill: var(--figure-color-6)" filter="url(#svgdemo-shadow)"/>
    <circle cx="255" cy="57" r="32" style="fill: var(--figure-color-2)" filter="url(#svgdemo-shadow)"/>
    <text x="180" y="122" text-anchor="middle" font-size="13" style="fill: var(--text-muted)">filter + feDropShadow</text>
  </svg>
  <figcaption>Figure 10: SVG filter drop shadow.</figcaption>
</figure>

<figure>
  <svg width="360" height="135" viewBox="0 0 360 135" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Clipping and patterns">
    <defs>
      <pattern id="svgdemo-stripes" width="12" height="12" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
        <rect width="12" height="12" style="fill: var(--figure-color-4)"/>
        <rect width="6" height="12" style="fill: var(--figure-color-5)"/>
      </pattern>
      <clipPath id="svgdemo-clip">
        <circle cx="85" cy="62" r="42"/>
      </clipPath>
    </defs>
    <rect x="20" y="15" width="130" height="94" fill="url(#svgdemo-stripes)" clip-path="url(#svgdemo-clip)"/>
    <rect x="185" y="25" width="150" height="72" rx="12" fill="url(#svgdemo-stripes)"/>
    <text x="180" y="126" text-anchor="middle" font-size="13" style="fill: var(--text-muted)">clipPath clipping · pattern</text>
  </svg>
  <figcaption>Figure 11: clipping a pattern with clipPath; the right side shows the full pattern.</figcaption>
</figure>

<figure>
  <svg width="360" height="145" viewBox="0 0 360 145" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Arrows and text paths">
    <defs>
      <marker id="svgdemo-arrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
        <path d="M0 0 L10 5 L0 10 z" style="fill: var(--figure-color-6)"/>
      </marker>
      <path id="svgdemo-textpath" d="M40 95 C120 35 240 35 320 95" fill="none"/>
    </defs>
    <path d="M30 110 C110 45 250 45 330 110" fill="none" style="stroke: var(--figure-color-6)" stroke-width="4" stroke-linecap="round" marker-end="url(#svgdemo-arrow)"/>
    <text font-size="13" style="fill: var(--text-muted)">
      <textPath href="#svgdemo-textpath" startOffset="18%">Text along a path</textPath>
    </text>
  </svg>
  <figcaption>Figure 12: marker arrow, Bézier curve, and textPath.</figcaption>
</figure>

<figure>
  <svg width="360" height="130" viewBox="0 0 360 130" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Groups and transforms">
    <g transform="translate(70 65)">
      <rect x="-30" y="-30" width="60" height="60" rx="10" style="fill: var(--figure-color-6)"/>
    </g>
    <g transform="translate(180 65) rotate(30)">
      <rect x="-30" y="-30" width="60" height="60" rx="10" style="fill: var(--figure-color-4)"/>
    </g>
    <g transform="translate(300 65) scale(0.8 1.3)">
      <circle r="30" style="fill: var(--figure-color-8)"/>
    </g>
    <text x="180" y="122" text-anchor="middle" font-size="13" style="fill: var(--text-muted)">g group · translate · rotate · scale</text>
  </svg>
  <figcaption>Figure 13: g grouping and transform.</figcaption>
</figure>

<figure>
  <svg width="360" height="140" viewBox="0 0 360 140" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="SVG animations">
    <g>
      <animateTransform attributeName="transform" type="rotate" from="0 70 65" to="360 70 65" dur="7s" repeatCount="indefinite"/>
      <rect x="48" y="43" width="44" height="44" rx="10" style="fill: var(--figure-color-7)"/>
    </g>
    <g transform="translate(185 65)">
      <g>
        <animateTransform attributeName="transform" type="scale" values="1;1.35;1" dur="2.4s" repeatCount="indefinite"/>
        <circle r="20" style="fill: var(--figure-color-4)"/>
      </g>
    </g>
    <circle r="7" style="fill: var(--figure-color-7)">
      <animateMotion dur="4s" repeatCount="indefinite" path="M250 65 C280 35 320 35 340 65 C320 95 280 95 250 65"/>
    </circle>
    <text x="180" y="128" text-anchor="middle" font-size="13" style="fill: var(--text-muted)">rotate · scale pulse · move along path (SMIL)</text>
  </svg>
  <figcaption>Figure 14: SMIL animation — animateTransform for rotation/scaling, animateMotion for moving along a path.</figcaption>
</figure>

<figure>
  <svg class="svg-hoverable" width="340" height="120" viewBox="0 0 340 120" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="CSS hover">
    <rect x="24" y="30" width="120" height="60" rx="12" class="hover-fill" style="fill: var(--note-svg-block)"/>
    <text x="236" y="56" text-anchor="middle" font-size="24" style="fill: var(--text-normal)">SVG</text>
    <text x="236" y="78" text-anchor="middle" font-size="12" style="fill: var(--text-muted)">Vector text stays sharp</text>
  </svg>
  <figcaption>Figure 15: theme CSS-driven hover — hovering the whole image lifts it and turns the left block into the accent color.</figcaption>
</figure>

<figure>
  <a href="https://obsidian.md" aria-label="Click this SVG to open the Obsidian website">
    <svg class="svg-hoverable" width="300" height="90" viewBox="0 0 300 90" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Clickable SVG">
      <rect x="10" y="15" width="280" height="60" rx="14" style="fill: var(--note-svg-block)"/>
      <text x="150" y="52" text-anchor="middle" font-size="17" style="fill: var(--note-svg-block-ink)" font-weight="600">Click this SVG to open the link</text>
    </svg>
  </a>
  <figcaption>Figure 16: putting an SVG inside an anchor tag makes it clickable (external link); custom click logic requires a plugin.</figcaption>
</figure>

<figure>
  <svg width="360" height="170" viewBox="0 0 360 170" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Landscape following light and dark mode">
    <circle cx="300" cy="42" r="22" style="fill: var(--figure-color-3)"/>
    <polygon points="0,140 88,62 168,140" style="fill: var(--figure-color-5)"/>
    <polygon points="96,140 196,44 300,140" style="fill: var(--figure-color-4)"/>
    <rect x="0" y="140" width="360" height="22" style="fill: var(--figure-color-1)"/>
    <path d="M18 151 C88 124 150 174 218 147 S330 122 346 151" fill="none" style="stroke: var(--figure-color-6)" stroke-width="4" stroke-linecap="round"/>
    <text x="180" y="24" text-anchor="middle" font-size="13" font-weight="600" style="fill: var(--text-normal)">Inline SVG: colors follow light and dark mode</text>
  </svg>
  <figcaption>Figure 17: inline SVG uses theme variables; light mode uses bright colors, dark mode automatically switches to darker versions of the same hue, and text follows the theme too.</figcaption>
</figure>

Back to [[Index]].
