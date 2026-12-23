# Tables

## Basic Table

| Name | Type | Value | Description |
| ----- | ------- | ----- | --- |
| alpha | number | 12.5 | First row |
| beta | string | hello | Second row |
| gamma | boolean | true | Third row |

## Alignment

| Left-aligned | Centered | Right-aligned | Default |
| :------------ | :----: | -------: | ------- |
| left | center | right | default |
| This is a fairly long left-aligned text | Centered content | 12345.67 | Normal |
| Second row | Second row | 23456.78 | Second row |

## Formatting in Cells

| Format | Example |
| ---- | ------------------------------- |
| Bold | **bold** |
| Italic | *italic* |
| Strikethrough | ~~strike~~ |
| Highlight | ==highlight== |
| Inline code | `const x = 1` |
| Inline math | $a^2 + b^2 = c^2$ |
| Link | [[Index\|Index]] |
| External link | [Obsidian](https://obsidian.md) |
| Tag | #example/table |

## Long Content and Wrapping

| Item | Description |
| ---- | ------------------------------------------------------------------- |
| Short text | Brief description. |
| Long text | This is a long cell content to check wrapping, row height, vertical alignment, and whether zebra striping continues across multi-line rows. The text keeps going until it wraps naturally. |
| Long word | `aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa` |
| Empty cell | |
| Spaces only | |

## Escaped Pipes

| Expression | Meaning |
| ---------- | ------------------------- |
| `a \| b` | Bitwise OR |
| `a \|\| b` | Logical OR (escaped as `a \|\| b` in tables) |

## Wide Table (Horizontal Scroll Test)

| Col 01 | Col 02 | Col 03 | Col 04 | Col 05 | Col 06 | Col 07 | Col 08 | Col 09 | Col 10 |
|---|---|---|---|---|---|---|---|---|---|
| 01 | 02 | 03 | 04 | 05 | 06 | 07 | 08 | 09 | 10 |
| 11 | 12 | 13 | 14 | 15 | 16 | 17 | 18 | 19 | 20 |
| 21 | 22 | 23 | 24 | 25 | 26 | 27 | 28 | 29 | 30 |

## Multiple Rows and Columns

| Name | Q1 | Q2 | Q3 | Q4 |
|---|---:|---:|---:|---:|
| Revenue | 120 | 135 | 150 | 168 |
| Cost | 80 | 85 | 90 | 95 |
| Profit | 40 | 50 | 60 | 73 |

## Formulas and Code in Tables

| Formula | Code |
| ------------------ | ----------------------- |
| $e^{i\pi} + 1 = 0$ | `Math.exp(Math.PI * i)` |
| $\frac{a}{b}$ | `a / b` |
| $\sqrt{x^2 + y^2}$ | `Math.hypot(x, y)` |
| $\sum_{i=1}^{n} i$ | `n * (n + 1) / 2` |

## Table in a Quote

> Text before the table.
>
> | A | B |
> |---|---|
> | 1 | 2 |
> | 3 | 4 |

## Table in a Callout

> [!note] Table inside a callout
> | Name | Value |
> |---|---|
> | A | 1 |
> | B | 2 |

## HTML Table (Merged Cells)

<table>
  <thead>
    <tr>
      <th rowspan="2">Group</th>
      <th colspan="2">Metrics</th>
      <th rowspan="2">Notes</th>
    </tr>
    <tr>
      <th>Count</th>
      <th>Share</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>Group A</td>
      <td>120</td>
      <td>40%</td>
      <td>Spans two rows</td>
    </tr>
    <tr>
      <td>Group B</td>
      <td>180</td>
      <td>60%</td>
      <td>Spans two rows</td>
    </tr>
    <tr>
      <td colspan="3">Total</td>
      <td>300</td>
    </tr>
  </tbody>
</table>

Back to [[Index]].
