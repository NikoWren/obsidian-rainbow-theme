1Plugin# Rainbow Theme

## Slides Example

Open this file with the core **Slides** plugin; each section separated by `---` is one slide.

Press `Esc` to exit the presentation, and use the arrow keys to navigate.

---

## Text and Lists

- First point
- Second point with **bold**, *italic*, `code`
- Third point with a formula $E = mc^2$

> Blockquotes are preserved in slides too.

---

## Code

```js
function greet(name) {
  return `Hello, ${name}`;
}
```

```python
def greet(name: str) -> str:
    return f"Hello, {name}"
```

---

## Math

$$
\int_{-\infty}^{\infty} e^{-x^2}\,\mathrm{d}x = \sqrt{\pi}
$$

Inline formula: $\nabla \cdot \mathbf{E} = \rho / \varepsilon_0$

---

## Table

| Name  | Value |
| ----- | ----: |
| alpha |  12.5 |
| beta  |  3.14 |
| gamma |  2.72 |

---

## Diagram

```mermaid
flowchart LR
  A[Start] --> B[Process]
  B --> C{Done?}
  C -- Yes --> D[End]
  C -- No --> B
```

---

## End

Back to [[Index]].
