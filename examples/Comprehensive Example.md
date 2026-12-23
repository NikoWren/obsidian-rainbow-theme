# Comprehensive Example

This page mixes common elements together to check whether spacing, colors, and hierarchy feel harmonious within a single note. #example #comprehensive

## Overview

A typical work note may contain explanatory text, tasks, tables, formulas, code, and diagrams at the same time. Here they are, in order.

> [!info] Today's Goals
> - [x] Review theme styles
> - [ ] Check dark mode
> - [ ] Check light mode
> - [ ] Check again with wallpaper mode

## Data

| Metric | Current | Target | Status |
|---|---:|---:|---|
| Completion | 65% | 100% | In Progress |
| Issues | 3 | 0 | Pending |
| Coverage | $92\%$ | $95\%$ | Close |

## Formulas

$$
\text{Total} = \sum_{i=1}^{n} w_i x_i, \qquad \sum_{i=1}^{n} w_i = 1
$$

Inline reference: when $w_i = 1/n$, this is the arithmetic mean.

## Code

```python
def score(weights, values):
    return sum(w * v for w, v in zip(weights, values))

print(score([0.5, 0.3, 0.2], [90, 80, 70]))
```

## Diagram

```mermaid
flowchart LR
  A[Collect] --> B[Organize]
  B --> C{Review}
  C -- Pass --> D[Publish]
  C -- Fail --> E[Revise]
  E --> C
```

## Notes

> This is a blockquote note.
>
> > Nested one level to check its relationship with the card above.

![[example-image.svg|320]]

Related: [[Index]], [[Math Formulas]], [[Mermaid]].
