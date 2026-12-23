# Math Formulas

## Inline Formulas

Inline: $a^2 + b^2 = c^2$, $\frac{1}{2}$, $\sqrt{x}$, $e^{i\pi}+1=0$, $\sum_{i=1}^{n} i$.

Inline formulas mixed with text: as $x \to 0$, $\sin x \sim x$; as $n \to \infty$, $\left(1+\frac{1}{n}\right)^n \to e$.
evwfew`fbcu2eiwjd`vwdvw
## Basic Block Equations

$$
E = mc^2
$$

$$
\frac{a}{b} = \frac{c}{d}
$$

$$
\sqrt[3]{x^3 + y^3} \neq \sqrt[3]{x^3} + \sqrt[3]{y^3}
$$

## Sums, Products, Integrals and Limits

$$
\sum_{k=1}^{n} k = \frac{n(n+1)}{2}
$$

$$
\prod_{k=1}^{n} \left(1 + \frac{1}{k}\right) = n + 1
$$

$$
\int_{-\infty}^{\infty} e^{-x^2}\,\mathrm{d}x = \sqrt{\pi}
$$

$$
\lim_{x \to 0} \frac{\sin x}{x} = 1
$$

$$
\lim_{n \to \infty} \left(1 + \frac{1}{n}\right)^n = e
$$

## Multiple Integrals and Partial Derivatives

$$
\iiint_{V} \nabla \cdot \mathbf{F}\,\mathrm{d}V = \iint_{\partial V} \mathbf{F} \cdot \mathrm{d}\mathbf{S}
$$

$$
\frac{\partial^2 u}{\partial t^2} = c^2 \nabla^2 u
$$

$$
\nabla \times \mathbf{B} - \frac{1}{c}\frac{\partial \mathbf{E}}{\partial t} = \frac{4\pi}{c}\mathbf{J}
$$

## Matrices and Determinants

$$
\begin{pmatrix}
a & b \\
c & d
\end{pmatrix}
\begin{pmatrix}
x \\
y
\end{pmatrix}
=
\begin{pmatrix}
ax + by \\
cx + dy
\end{pmatrix}
$$

$$
\begin{vmatrix}
a & b \\
c & d
\end{vmatrix} = ad - bc
$$

$$
\begin{bmatrix}
1 & 0 & 0 \\
0 & 1 & 0 \\
0 & 0 & 1
\end{bmatrix}
$$

## Piecewise Functions

$$
f(x) =
\begin{cases}
x^2, & x \ge 0, \\
-x, & x < 0.
\end{cases}
$$

## Alignment and Multi-line

$$
\begin{aligned}
(a+b)^2 &= a^2 + 2ab + b^2 \\
       &= a^2 + b^2 + 2ab \\
(a-b)^2 &= a^2 - 2ab + b^2.
\end{aligned}
$$

$$
\begin{array}{c|c}
x & f(x) \\ \hline
0 & 1 \\
1 & 2 \\
2 & 4
\end{array}
$$

## Greek Letters and Operators

$$
\alpha, \beta, \gamma, \delta, \epsilon, \varepsilon, \zeta, \eta, \theta, \vartheta, \iota, \kappa, \lambda, \mu, \nu, \xi, \pi, \rho, \sigma, \tau, \phi, \varphi, \chi, \psi, \omega
$$

$$
\Gamma, \Delta, \Theta, \Lambda, \Xi, \Pi, \Sigma, \Upsilon, \Phi, \Psi, \Omega
$$

$$
\leq, \geq, \neq, \approx, \equiv, \sim, \simeq, \propto, \ll, \gg, \in, \notin, \subset, \supset, \cup, \cap, \emptyset, \forall, \exists, \neg, \land, \lor
$$

## Arrows

$$
\rightarrow, \leftarrow, \leftrightarrow, \Rightarrow, \Leftarrow, \Leftrightarrow, \mapsto, \longrightarrow, \uparrow, \downarrow, \nearrow, \searrow
$$

## Superscripts, Subscripts and Decorations

$$
\hat{x}, \bar{x}, \vec{x}, \dot{x}, \ddot{x}, \tilde{x}, \overline{AB}, \underline{AB}, \overbrace{a+b+c}^{n}, \underbrace{a+b+c}_{n}
$$

## Fonts

$$
\mathbb{R}, \mathbb{N}, \mathbb{Z}, \mathbb{Q}, \mathbb{C}
$$

$$
\mathcal{L}, \mathcal{F}, \mathbf{A}, \mathrm{d}, \operatorname{tr}(A), \operatorname{rank}(A)
$$

## Text, Color and Boxes

$$
\text{Speed} = \frac{\text{Distance}}{\text{Time}}
$$

$$
\color{#4cc9f0}{x^2} + \color{#f4569d}{y^2} = \color{#7edc8e}{1}
$$

$$
\boxed{E = mc^2}
$$

## Numbering

$$
e^{i\pi} + 1 = 0 \tag{1}
$$

$$
\int_0^1 x^n\,\mathrm{d}x = \frac{1}{n+1} \tag{2}
$$

## Inline Formulas in Other Structures

- Formula in a list: $\nabla \cdot \mathbf{E} = \rho/\varepsilon_0$
- Formula in bold: **$a^2 + b^2 = c^2$**
- Formula as link text: [[Math Formulas|$e^{i\pi}+1=0$]]
- Formulas in tables: see [[Tables#Formulas and Code in Tables]]

> [!note] Formula in a callout
> $$
> \zeta(s) = \sum_{n=1}^{\infty} \frac{1}{n^s}
> $$

## Long Equations and Horizontal Scrolling

This line is intentionally long to check horizontal scrolling, scrollbar styling, and ghosting while scrolling block equations:

$$
\frac{1}{\bar{P}_m(\bar{D})}\, e^{\bar{\alpha}\bar{x}} \sin\bar{\beta}\bar{x} \equiv e^{\bar{\alpha}\bar{x}} \bar{x}^n \frac{1}{\bar{P}_m^{(n)}(\bar{D})} \Bigg|_{\substack{\bar{D}=\bar{\alpha}+\bar{\beta}i \\ \bar{\beta}i=\bar{D}}} \left(\sin\bar{\beta}\bar{x}\right), \quad \bar{P}_m^{(n)}(\bar{\alpha}+\bar{\beta}i) \neq 0 + \frac{\partial^2 u}{\partial t^2} + \nabla \times \mathbf{B} + \iiint_V \rho\,\mathrm{d}V + \sum_{k=1}^{n} \frac{1}{k^2} + \prod_{j=1}^{m} \left(1+\frac{x_j}{j}\right)
$$

## Extra-long Inline Formulas

When $\displaystyle \sum_{k=1}^{n} \frac{1}{k^s} = \zeta(s)$ and $\displaystyle \prod_{p\,\text{prime}} \left(1-p^{-s}\right)^{-1} = \zeta(s)$, long inline formulas wrap naturally or widen the line, which is useful for checking line height.

Back to [[Index]].
