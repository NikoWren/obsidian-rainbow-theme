# LaTeX Source

This file shows LaTeX source syntax highlighting in code blocks; see [[Math Formulas]] for rendered formulas.

## Document Skeleton

```latex
\documentclass[11pt,a4paper]{article}

\usepackage[T1]{fontenc}
\usepackage[utf8]{inputenc}
\usepackage{amsmath,amssymb,amsthm}
\usepackage{graphicx}
\usepackage{hyperref}

\title{Example Document}
\author{Niko Wren}
\date{\today}

\begin{document}
\maketitle
\tableofcontents

\section{Introduction}
This is a paragraph of body text.

\section{Equations}
\begin{equation}
  E = mc^2
\end{equation}

\end{document}
```

## Section Structure

```latex
\part{Part}
\chapter{Chapter}
\section{Section}
\subsection{Subsection}
\subsubsection{Subsubsection}
\paragraph{Paragraph heading}
\subparagraph{Subparagraph heading}
```

## Common Packages

```latex
\usepackage{amsmath}      % math formulas
\usepackage{amssymb}      % math symbols
\usepackage{amsthm}       % theorem environments
\usepackage{mathtools}    % math tools
\usepackage{booktabs}     % three-line tables
\usepackage{graphicx}     % images
\usepackage{xcolor}       % colors
\usepackage{hyperref}     % hyperlinks
\usepackage{geometry}     % page layout
\usepackage{siunitx}      % units
```

## Inline and Display Math

```latex
Inline formula: $a^2 + b^2 = c^2$.

Display formula:
\[
  \int_{-\infty}^{\infty} e^{-x^2}\,\mathrm{d}x = \sqrt{\pi}
\]

Numbered:
\begin{equation}
  \nabla \cdot \mathbf{E} = \frac{\rho}{\varepsilon_0}
  \label{eq:gauss}
\end{equation}

Reference: see equation~\eqref{eq:gauss}.
```

## Alignment and Multi-line

```latex
\begin{align}
  (a+b)^2 &= a^2 + 2ab + b^2 \\
          &= a^2 + b^2 + 2ab
\end{align}

\begin{gather}
  x + y = 1 \\
  x - y = 0
\end{gather}

\begin{cases}
  x^2, & x \ge 0, \\
  -x,  & x < 0.
\end{cases}
```

## Matrices

```latex
\[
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
\]
```

## Theorem Environments

```latex
\newtheorem{theorem}{Theorem}[section]
\newtheorem{lemma}[theorem]{Lemma}
\newtheorem{definition}[theorem]{Definition}

\begin{definition}[Continuity]
  A function $f$ is continuous at $x_0$ if and only if
  $\lim_{x \to x_0} f(x) = f(x_0)$.
\end{definition}

\begin{theorem}[Mean Value Theorem]
  If $f$ is continuous on $[a,b]$ and differentiable on $(a,b)$,
  then there exists $\xi \in (a,b)$ such that
  $f'(\xi) = \frac{f(b)-f(a)}{b-a}$.
\end{theorem}
```

## Three-line Tables

```latex
\begin{table}[htbp]
  \centering
  \caption{Example table}
  \label{tab:demo}
  \begin{tabular}{lrr}
    \toprule
    Name & Count & Share \\
    \midrule
    Group A & 120 & 40\% \\
    Group B & 180 & 60\% \\
    \midrule
    Total & 300 & 100\% \\
    \bottomrule
  \end{tabular}
\end{table}
```

## Images

```latex
\begin{figure}[htbp]
  \centering
  \includegraphics[width=0.6\textwidth]{example-image}
  \caption{Example image}
  \label{fig:demo}
\end{figure}
```

## Lists

```latex
\begin{itemize}
  \item First item
  \item Second item
  \begin{enumerate}
    \item Sub-item one
    \item Sub-item two
  \end{enumerate}
\end{itemize}
```

## Colors and Boxes

```latex
\textcolor{red}{Red text}

\colorbox{yellow}{Text with background}

\fbox{Box with border}

\boxed{E = mc^2}
```

## Units and Values

```latex
\SI{9.81}{m/s^2}

\num{12345.678}

\ang{30}
```

## Beamer Slide

```latex
\begin{frame}{Title}
  \begin{itemize}
    \item First point
    \item Second point
  \end{itemize}

  \[
    \sum_{k=1}^{n} k = \frac{n(n+1)}{2}
  \]
\end{frame}
```

## TikZ Snippet

```latex
\begin{tikzpicture}
  \draw[->] (0,0) -- (4,0) node[right] {$x$};
  \draw[->] (0,0) -- (0,3) node[above] {$y$};
  \draw[thick, blue] (0,0) parabola (4,2);
\end{tikzpicture}
```

Back to [[Index]].
