# Introduction, Domain, Range, and Graphs of Inverse Trigonometric Functions

## Introduction

Why do we need inverse trigonometric functions? In standard trigonometry, you are given an angle $\theta$ and asked to find a ratio such as $\sin \theta = \frac{1}{2}$. In physics, geometry, and JEE calculus, we constantly face the reverse question: *given a trigonometric ratio $x$, what is the angle $\theta$?* For example, if $\sin \theta = x$, we want a function that takes $x$ as its input and returns the angle $\theta$.

Think of a trigonometric function like a machine that takes an angle and outputs a number. Because trigonometric functions are periodic, infinitely many angles produce the same output for instance, $\sin \frac{\pi}{6} = \frac{1}{2}$, $\sin \frac{5\pi}{6} = \frac{1}{2}$, and $\sin \frac{13\pi}{6} = \frac{1}{2}$. If you try to run that machine in reverse without any restriction, the reverse machine does not know which of those infinitely many angles to return, so it fails the definition of a function. To make each trigonometric function invertible, we restrict its domain to a small, convenient interval where it is strictly one-one and onto (bijective).

**Prerequisites:**
- Values of standard trigonometric ratios for common angles ($0, \frac{\pi}{6}, \frac{\pi}{4}, \frac{\pi}{3}, \frac{\pi}{2}$, etc.).
- Basic properties of functions: domain, range, one-one (injective), onto (surjective), and reflection of a graph across the line $y = x$.
- Solving basic linear, modulus, and greatest-integer inequalities.

---

## Notation, Invertibility, and the Principal Value Convention

The inverse trigonometric functions, denoted by $\sin^{-1} x$ (or $\arcsin x$), $\cos^{-1} x$ (or $\arccos x$), $\tan^{-1} x$, $\cot^{-1} x$, $\sec^{-1} x$, and $\operatorname{cosec}^{-1} x$, represent the **angles** whose sine, cosine, tangent, cotangent, secant, and cosecant are equal to $x$.

> **Crucial Notation Warning:** $\sin^{-1} x$ is **not** the reciprocal $(\sin x)^{-1} = \frac{1}{\sin x}$. The superscript $-1$ denotes the *inverse function*, not an exponent.

Because $\sin x, \cos x, \tan x$, etc., are many-one over $\mathbb{R}$, they are not invertible in general. To define their inverses, we restrict their domain and co-domain so that each restricted function becomes bijective (both one-one and onto).

**How the Principal Value Branch is Chosen:**
- Among all angles that give the same ratio $x$, we choose the **numerically smallest angle** (closest to $0$), except in the case of $\cot^{-1} x$ (which is chosen in $(0, \pi)$ to avoid a jump discontinuity at $0$).
- If a positive angle and a negative angle have the **same numerical value** (for example, $\cos(-\frac{\pi}{3}) = \cos(\frac{\pi}{3}) = \frac{1}{2}$), the **positive angle** is chosen.

### Example 1: Evaluating Principal Values with Negative Inputs

Find the value of $\sin^{-1}\left(-\frac{\sqrt{3}}{2}\right)$.

**Idea / Strategy:** An inverse trigonometric function represents an angle in its principal value branch. Since the input is negative, recall which quadrant $\sin^{-1} x$ uses for $x < 0$ and pick the numerically smallest angle.

1. Let $\theta = \sin^{-1}\left(-\frac{\sqrt{3}}{2}\right)$, where $\theta \in \left[-\frac{\pi}{2}, \frac{\pi}{2}\right]$.
2. Then $\sin \theta = -\frac{\sqrt{3}}{2}$.
3. We know $\sin\left(\frac{\pi}{3}\right) = \frac{\sqrt{3}}{2}$, and since $\sin(-\alpha) = -\sin \alpha$:

$$
\sin\left(-\frac{\pi}{3}\right) = -\frac{\sqrt{3}}{2}
$$

4. Check the principal range: $-\frac{\pi}{3} \in \left[-\frac{\pi}{2}, \frac{\pi}{2}\right]$. (Angles like $-\frac{2\pi}{3}$, $\frac{4\pi}{3}$, or $\frac{5\pi}{3}$ either do not have sine equal to $-\frac{\sqrt{3}}{2}$ or lie outside $\left[-\frac{\pi}{2}, \frac{\pi}{2}\right]$.)

Therefore, $\sin^{-1}\left(-\frac{\sqrt{3}}{2}\right) = -\frac{\pi}{3}$.

### Example 2: Combining Multiple Principal Values

Evaluate $\tan^{-1}(1) + \cos^{-1}\left(-\frac{1}{2}\right) + \sin^{-1}\left(-\frac{1}{2}\right)$.

**Idea / Strategy:** Evaluate each inverse trigonometric term individually within its own principal value branch, then add the resulting angles.

1. First term: $\tan^{-1}(1) = \frac{\pi}{4}$, since $\tan\left(\frac{\pi}{4}\right) = 1$ and $\frac{\pi}{4} \in \left(-\frac{\pi}{2}, \frac{\pi}{2}\right)$.
2. Second term: For $\cos^{-1}\left(-\frac{1}{2}\right)$, the principal range is $[0, \pi]$. Since $\cos\left(\frac{\pi}{3}\right) = \frac{1}{2}$, we take the supplementary angle in the second quadrant:

$$
\cos\left(\pi - \frac{\pi}{3}\right) = \cos\left(\frac{2\pi}{3}\right) = -\frac{1}{2}
$$

   Thus, $\cos^{-1}\left(-\frac{1}{2}\right) = \frac{2\pi}{3}$.
3. Third term: For $\sin^{-1}\left(-\frac{1}{2}\right)$, the principal range is $\left[-\frac{\pi}{2}, \frac{\pi}{2}\right]$. Since $\sin\left(-\frac{\pi}{6}\right) = -\frac{1}{2}$, we have $\sin^{-1}\left(-\frac{1}{2}\right) = -\frac{\pi}{6}$.
4. Add all three angles:

$$
\tan^{-1}(1) + \cos^{-1}\left(-\frac{1}{2}\right) + \sin^{-1}\left(-\frac{1}{2}\right) = \frac{\pi}{4} + \frac{2\pi}{3} - \frac{\pi}{6} = \frac{\pi}{4} + \frac{\pi}{2} = \frac{3\pi}{4}
$$

---

## Graphs, Domains, and Ranges of All Six Inverse Trigonometric Functions

The graph of any inverse function $y = f^{-1}(x)$ is the mirror image (reflection) of the graph of the restricted function $y = f(x)$ about the line $y = x$. When we reflect across $y = x$, the domain and range swap places.

### 1. $\sin^{-1} x$ and $\cos^{-1} x$

- **$\sin^{-1} x$ ($\arcsin x$):**
  - Restricted sine: $f: \left[-\frac{\pi}{2}, \frac{\pi}{2}\right] \to [-1, 1]$, defined by $f(x) = \sin x$.
  - Inverse sine: $f^{-1}: [-1, 1] \to \left[-\frac{\pi}{2}, \frac{\pi}{2}\right]$, defined by $f^{-1}(x) = \sin^{-1} x$.
  - Properties from the graph: Strictly increasing on $[-1, 1]$, passes through $(0, 0)$, with endpoints $(-1, -\frac{\pi}{2})$ and $(1, \frac{\pi}{2})$.

![Graphs of arcsin(x) and arccos(x) on (-1, 1) with pi-scaled vertical axis](assets/arcsin-arccos-graph.webp)
*Figure: Graphs of y = arcsin(x) (range [-pi/2, pi/2]) and y = arccos(x) (range [0, pi]) over the domain [-1, 1].*

- **$\cos^{-1} x$ ($\arccos x$):**
  - Restricted cosine: $f: [0, \pi] \to [-1, 1]$, defined by $f(x) = \cos x$.
  - Inverse cosine: $f^{-1}: [-1, 1] \to [0, \pi]$, defined by $f^{-1}(x) = \cos^{-1} x$.
  - Properties from the graph: Strictly decreasing on $[-1, 1]$, passes through $(0, \frac{\pi}{2})$, with endpoints $(-1, \pi)$ and $(1, 0)$.

### 2. $\tan^{-1} x$ and $\cot^{-1} x$

- **$\tan^{-1} x$ ($\arctan x$):**
  - Restricted tangent: $f: \left(-\frac{\pi}{2}, \frac{\pi}{2}\right) \to \mathbb{R}$, defined by $f(x) = \tan x$.
  - Inverse tangent: $f^{-1}: \mathbb{R} \to \left(-\frac{\pi}{2}, \frac{\pi}{2}\right)$, defined by $f^{-1}(x) = \tan^{-1} x$.
  - Properties from the graph: Strictly increasing on $\mathbb{R}$, passes through $(0, 0)$, with horizontal asymptotes $y = \frac{\pi}{2}$ (as $x \to \infty$) and $y = -\frac{\pi}{2}$ (as $x \to -\infty$).

![Graphs of arctan(x) and arccot(x) with pi-scaled vertical axis and horizontal asymptotes](assets/arctan-arccot-graph.webp)
*Figure: Graphs of y = arctan(x) (range (-pi/2, pi/2)) and y = arccot(x) (range (0, pi)) over all real numbers.*

- **$\cot^{-1} x$ ($\operatorname{arccot} x$):**
  - Restricted cotangent: $f: (0, \pi) \to \mathbb{R}$, defined by $f(x) = \cot x$.
  - Inverse cotangent: $f^{-1}: \mathbb{R} \to (0, \pi)$, defined by $f^{-1}(x) = \cot^{-1} x$.
  - Properties from the graph: Strictly decreasing on $\mathbb{R}$, passes through $(0, \frac{\pi}{2})$, with horizontal asymptotes $y = 0$ (as $x \to \infty$) and $y = \pi$ (as $x \to -\infty$).

### 3. $\sec^{-1} x$ and $\operatorname{cosec}^{-1} x$

- **$\sec^{-1} x$ ($\operatorname{arcsec} x$):**
  - Restricted secant: $f: \left[0, \frac{\pi}{2}\right) \cup \left(\frac{\pi}{2}, \pi\right] \to (-\infty, -1] \cup [1, \infty)$, defined by $f(x) = \sec x$.
  - Inverse secant: $f^{-1}: (-\infty, -1] \cup [1, \infty) \to \left[0, \frac{\pi}{2}\right) \cup \left(\frac{\pi}{2}, \pi\right]$, defined by $f^{-1}(x) = \sec^{-1} x$.
  - Properties from the graph: Strictly increasing on both $(-\infty, -1]$ and $[1, \infty)$, with horizontal asymptote $y = \frac{\pi}{2}$ as $x \to \pm \infty$. At $x = -1$, $y = \pi$; at $x = 1$, $y = 0$.

![Graphs of arcsec(x) and arccsc(x) on |x| >= 1 with pi-scaled vertical axis](assets/arcsec-arccsc-graph.webp)
*Figure: Graphs of y = arcsec(x) and y = arccsc(x) over the domain (-inf, -1] U [1, inf) with their respective principal value branches.*

- **$\operatorname{cosec}^{-1} x$ ($\operatorname{arccosec} x$):**
  - Restricted cosecant: $f: \left[-\frac{\pi}{2}, 0\right) \cup \left(0, \frac{\pi}{2}\right] \to (-\infty, -1] \cup [1, \infty)$, defined by $f(x) = \operatorname{cosec} x$.
  - Inverse cosecant: $f^{-1}: (-\infty, -1] \cup [1, \infty) \to \left[-\frac{\pi}{2}, 0\right) \cup \left(0, \frac{\pi}{2}\right]$, defined by $f^{-1}(x) = \operatorname{cosec}^{-1} x$.
  - Properties from the graph: Strictly decreasing on both $(-\infty, -1]$ and $[1, \infty)$, with horizontal asymptote $y = 0$ as $x \to \pm \infty$. At $x = -1$, $y = -\frac{\pi}{2}$; at $x = 1$, $y = \frac{\pi}{2}$.

### Summary Table of Domains and Ranges

| Function $f(x)$ | Domain | Principal Value Range | Monotonicity |
| :--- | :--- | :--- | :--- |
| $\sin^{-1} x$ | $[-1, 1]$ (i.e., $\|x\| \le 1$) | $\left[-\frac{\pi}{2}, \frac{\pi}{2}\right]$ | Strictly increasing |
| $\cos^{-1} x$ | $[-1, 1]$ (i.e., $\|x\| \le 1$) | $[0, \pi]$ | Strictly decreasing |
| $\tan^{-1} x$ | $\mathbb{R}$ (i.e., $(-\infty, \infty)$) | $\left(-\frac{\pi}{2}, \frac{\pi}{2}\right)$ | Strictly increasing |
| $\cot^{-1} x$ | $\mathbb{R}$ (i.e., $(-\infty, \infty)$) | $(0, \pi)$ | Strictly decreasing |
| $\sec^{-1} x$ | $(-\infty, -1] \cup [1, \infty)$ (i.e., $\|x\| \ge 1$) | $[0, \pi] - \left\{\frac{\pi}{2}\right\}$ or $\left[0, \frac{\pi}{2}\right) \cup \left(\frac{\pi}{2}, \pi\right]$ | Strictly increasing |
| $\operatorname{cosec}^{-1} x$ | $(-\infty, -1] \cup [1, \infty)$ (i.e., $\|x\| \ge 1$) | $\left[-\frac{\pi}{2}, \frac{\pi}{2}\right] - \{0\}$ or $\left[-\frac{\pi}{2}, 0\right) \cup \left(0, \frac{\pi}{2}\right]$ | Strictly decreasing |

### Example 3: Domain of a Sum with Logarithm

Find the domain of the function $y = \sin^{-1}\left(\frac{x - 3}{2}\right) + \log_{10}(4 - x)$.

**Idea / Strategy:** For a sum of two functions to be defined, *both* terms must be defined simultaneously. Find the domain $D_1$ of the $\sin^{-1}$ term and the domain $D_2$ of the $\log_{10}$ term, then take their intersection $D = D_1 \cap D_2$.

1. For $\sin^{-1}\left(\frac{x - 3}{2}\right)$ to be defined, its argument must lie in $[-1, 1]$:

$$
-1 \le \frac{x - 3}{2} \le 1
$$

   Multiply through by $2$:

$$
-2 \le x - 3 \le 2 \implies 1 \le x \le 5
$$

   So $D_1 = [1, 2]$.
2. For $\log_{10}(4 - x)$ to be defined, the argument of the logarithm must be strictly positive:

$$
4 - x > 0 \implies x < 4
$$

   So $D_2 = (-\infty, 4)$.
3. Take the intersection:

$$
D = D_1 \cap D_2 = [1, 2] \cap (-\infty, 4) = [1, 4)
$$

### Example 4: Domain Involving Absolute Value

Find the domain of $f(x) = \sin^{-1}(|x - 1| - 2)$.

**Idea / Strategy:** Apply the $\sin^{-1}$ domain condition $[-1, 1]$ to $|x - 1| - 2$, isolate $|x - 1|$, and then split the double modulus inequality into two intervals.

1. The argument of $\sin^{-1}$ must lie in $[-1, 1]$:

$$
-1 \le |x - 1| - 2 \le 1
$$

2. Add $2$ to all parts:

$$
1 \le |x - 1| \le 3
$$

3. Since $1 \le |u| \le 3$ means $u \in [-3, -1] \cup [1, 3]$:

$$
x - 1 \in [-3, -1] \cup [1, 3]
$$

4. Add $1$ to each interval:

$$
x \in [-2, 0] \cup [4, 5]
$$

### Example 5: Domain and Range of $y = \tan^{-1}(\sqrt{x})$

Find the domain and range of $y = \tan^{-1}(\sqrt{x})$.

**Idea / Strategy:** First restrict $x$ so that $\sqrt{x}$ is real. Then track the output interval of $\sqrt{x}$ and pass it through the strictly increasing function $\tan^{-1}$.

1. **Domain:** Since $\tan^{-1}$ accepts all real numbers, the only restriction comes from $\sqrt{x}$, which requires $x \ge 0$. Thus, $D_f = [0, \infty)$.
2. **Range:** For $x \in [0, \infty)$, the inner expression satisfies $\sqrt{x} \in [0, \infty)$.
3. Since $\tan^{-1}(u)$ is strictly increasing on $\mathbb{R}$, with $\tan^{-1}(0) = 0$ and $\lim_{u \to \infty} \tan^{-1}(u) = \frac{\pi}{2}$:

$$
R_f = \left[0, \frac{\pi}{2}\right)
$$

### Example 6: Domain and Range of $y = \sin^{-1} x + \cos^{-1} x + \tan^{-1} x$

Find the domain and range of $y = \sin^{-1}(x) + \cos^{-1}(x) + \tan^{-1}(x)$.

**Idea / Strategy:** Intersect the domains of all three terms. Then simplify $\sin^{-1} x + \cos^{-1} x$ on that domain to a constant before finding the range of the remaining $\tan^{-1} x$ term.

1. **Domain:** We need $x \in [-1, 1]$ (for $\sin^{-1} x$), $x \in [-1, 1]$ (for $\cos^{-1} x$), and $x \in \mathbb{R}$ (for $\tan^{-1} x$). Their intersection is:

$$
D_f = [-1, 1]
$$

2. **Range:** On $[-1, 1]$, we have the identity $\sin^{-1} x + \cos^{-1} x = \frac{\pi}{2}$. Therefore, the function simplifies to:

$$
y = \frac{\pi}{2} + \tan^{-1} x, \quad x \in [-1, 1]
$$

3. Since $\tan^{-1} x$ is strictly increasing on $[-1, 1]$:

$$
-\frac{\pi}{4} = \tan^{-1}(-1) \le \tan^{-1} x \le \tan^{-1}(1) = \frac{\pi}{4}
$$

4. Adding $\frac{\pi}{2}$ across the inequality gives:

$$
\frac{\pi}{2} - \frac{\pi}{4} \le y \le \frac{\pi}{2} + \frac{\pi}{4} \implies \frac{\pi}{4} \le y \le \frac{3\pi}{4}
$$

   Thus, $R_f = \left[\frac{\pi}{4}, \frac{3\pi}{4}\right]$.

### Example 7: Domain and Range with the Greatest Integer Function

Find the domain and range of $f(x) = \sin^{-1}[2x] + \cos^{-1}([x] - 1)$, where $[\cdot]$ denotes the greatest integer function.

**Idea / Strategy:** Apply the $[-1, 1]$ domain constraint to both $[2x]$ and $[x] - 1$. Because the greatest integer function only outputs integers, the domain will collapse to a narrow interval where $[x]$ is fixed and $[2x]$ can only take discrete integer values.

1. For $\sin^{-1}[2x]$ to be defined:

$$
-1 \le [2x] \le 1 \implies -1 \le 2x < 2 \implies -\frac{1}{2} \le x < 1
$$

2. For $\cos^{-1}([x] - 1)$ to be defined:

$$
-1 \le [x] - 1 \le 1 \implies 0 \le [x] \le 2 \implies 0 \le x < 3
$$

3. Intersect both conditions:

$$
D_f = \left[-\frac{1}{2}, 1\right) \cap [0, 3) = [0, 1)
$$

   *(Edge-case check: At $x = 1$, $[2x] = [4] = 2$, which is outside $[-1, 1]$, so $x = 1$ is excluded.)*
4. On $x \in [0, 1)$, we always have $[x] = 0$, so $[x] - 1 = -1$.
5. Also, $0 \le x < 1 \implies 0 \le 2x < 2$, which means $[2x]$ can only be $0$ or $1$.
6. Substitute these discrete values into $f(x)$:

$$
f(x) = \sin^{-1}[2x] + \cos^{-1}(-1) = \left(0 \text{ or } \frac{\pi}{2}\right) + \pi = \pi \text{ or } \frac{3\pi}{2}
$$

   Therefore, the range of $f$ is the discrete set $\left\{\pi, \frac{3\pi}{2}\right\}$.

---

## The Five Key Quadrant Rules

From the graphs and principal value ranges above, we can summarize five essential rules that govern every inverse trigonometric calculation:

1. **Every inverse trigonometric function represents an angle.**
2. **When $x > 0$:** All six inverse trigonometric functions ($\sin^{-1} x, \cos^{-1} x, \tan^{-1} x, \sec^{-1} x, \operatorname{cosec}^{-1} x, \cot^{-1} x$) represent an **acute angle** (Ist quadrant, between $0$ and $\frac{\pi}{2}$).
3. **When $x < 0$ (Group 1   IVth Quadrant):** $\sin^{-1} x$, $\tan^{-1} x$, and $\operatorname{cosec}^{-1} x$ represent an angle from $-\frac{\pi}{2}$ to $0$ (IVth quadrant).
4. **When $x < 0$ (Group 2   IInd Quadrant):** $\cos^{-1} x$, $\cot^{-1} x$, and $\sec^{-1} x$ represent an **obtuse angle** between $\frac{\pi}{2}$ and $\pi$ (IInd quadrant).
5. **The IIIrd quadrant is NEVER used** in the range of any inverse trigonometric function.

### Example 8: JEE-Level Principal Angle Evaluation

Find the value of $\cos\left(\sin^{-1}\sqrt{\frac{3 - \sqrt{5}}{8}} + 2\cos^{-1}\sqrt{\frac{3 + \sqrt{5}}{8}}\right)$.

**Idea / Strategy:** Simplify the nested radicals by multiplying numerator and denominator by $2$ to form perfect squares, recognize the standard angles $\frac{\pi}{10}$ ($18^\circ$) and $\frac{\pi}{5}$ ($36^\circ$) in the Ist quadrant (since both inputs are positive), and then evaluate the outer cosine.

1. Simplify the first radical:

$$
\sqrt{\frac{3 - \sqrt{5}}{8}} = \sqrt{\frac{6 - 2\sqrt{5}}{16}} = \sqrt{\frac{(\sqrt{5} - 1)^2}{4^2}} = \frac{\sqrt{5} - 1}{4}
$$

   Since $\frac{\sqrt{5} - 1}{4} > 0$, $\sin^{-1}\left(\frac{\sqrt{5} - 1}{4}\right)$ lies in the Ist quadrant and equals $\frac{\pi}{10}$ (since $\sin 18^\circ = \frac{\sqrt{5} - 1}{4}$).
2. Simplify the second radical:

$$
\sqrt{\frac{3 + \sqrt{5}}{8}} = \sqrt{\frac{6 + 2\sqrt{5}}{16}} = \sqrt{\frac{(\sqrt{5} + 1)^2}{4^2}} = \frac{\sqrt{5} + 1}{4}
$$

   Since $\frac{\sqrt{5} + 1}{4} > 0$, $\cos^{-1}\left(\frac{\sqrt{5} + 1}{4}\right)$ lies in the Ist quadrant and equals $\frac{\pi}{5}$ (since $\cos 36^\circ = \frac{\sqrt{5} + 1}{4}$).
3. Substitute both angles into the expression:

$$
\cos\left(\frac{\pi}{10} + 2\left(\frac{\pi}{5}\right)\right) = \cos\left(\frac{\pi}{10} + \frac{2\pi}{5}\right) = \cos\left(\frac{5\pi}{10}\right) = \cos\left(\frac{\pi}{2}\right) = 0
$$

---

## Quick Formula Summary

| Concept | Formula / Range | Condition / Domain |
| :--- | :--- | :--- |
| Principal value of $\sin^{-1} x$ | $y \in \left[-\frac{\pi}{2}, \frac{\pi}{2}\right]$ | $\|x\| \le 1$; $y \in [-\frac{\pi}{2}, 0)$ if $x < 0$ |
| Principal value of $\cos^{-1} x$ | $y \in [0, \pi]$ | $\|x\| \le 1$; $y \in (\frac{\pi}{2}, \pi]$ if $x < 0$ |
| Principal value of $\tan^{-1} x$ | $y \in \left(-\frac{\pi}{2}, \frac{\pi}{2}\right)$ | $x \in \mathbb{R}$; $y \in (-\frac{\pi}{2}, 0)$ if $x < 0$ |
| Principal value of $\cot^{-1} x$ | $y \in (0, \pi)$ | $x \in \mathbb{R}$; $y \in (\frac{\pi}{2}, \pi)$ if $x < 0$ |
| Principal value of $\sec^{-1} x$ | $y \in [0, \pi] - \left\{\frac{\pi}{2}\right\}$ | $\|x\| \ge 1$; $y \in (\frac{\pi}{2}, \pi]$ if $x \le -1$ |
| Principal value of $\operatorname{cosec}^{-1} x$ | $y \in \left[-\frac{\pi}{2}, \frac{\pi}{2}\right] - \{0\}$ | $\|x\| \ge 1$; $y \in [-\frac{\pi}{2}, 0)$ if $x \le -1$ |
| Quadrant rule for $x > 0$ | All six ITFs lie in $\left(0, \frac{\pi}{2}\right]$ | $x > 0$ in each function's domain |
| Quadrant rule for $x < 0$ | $\sin^{-1}, \tan^{-1}, \operatorname{cosec}^{-1} \in$ IVth quad; $\cos^{-1}, \cot^{-1}, \sec^{-1} \in$ IInd quad | $x < 0$ in each function's domain (IIIrd quad never used) |

---

## Common Mistakes and JEE Traps

1. **Confusing $\sin^{-1} x$ with $(\sin x)^{-1}$:**
   - **Wrong:** Thinking $\sin^{-1} x = \frac{1}{\sin x}$.
   - **Right:** $\sin^{-1} x$ is the inverse function (an angle $\theta$ with $\sin \theta = x$), whereas $(\sin x)^{-1} = \operatorname{cosec} x$.

2. **Putting $\cos^{-1}(-x)$ or $\cot^{-1}(-x)$ in the IVth Quadrant:**
   - **Wrong:** Writing $\cos^{-1}\left(-\frac{1}{2}\right) = -\frac{\pi}{3}$ or $\cot^{-1}(-1) = -\frac{\pi}{4}$.
   - **Right:** For $x < 0$, $\cos^{-1} x, \cot^{-1} x$, and $\sec^{-1} x$ always lie in the **IInd quadrant** (obtuse angles). So $\cos^{-1}\left(-\frac{1}{2}\right) = \frac{2\pi}{3}$ and $\cot^{-1}(-1) = \frac{3\pi}{4}$.

3. **Forgetting Endpoint Exclusions in Greatest Integer Domains:**
   - **Wrong:** Writing $-1 \le [2x] \le 1 \implies -1 \le 2x \le 1$.
   - **Right:** By definition of the greatest integer function, $[u] \le 1 \iff u < 2$. So $-1 \le [2x] \le 1 \iff -1 \le 2x < 2 \iff -\frac{1}{2} \le x < 1$.

---

## Quick Check (Try It Yourself)

### Question 1
Find the principal value of $\cos^{-1}\left(-\frac{\sqrt{3}}{2}\right) + \operatorname{cosec}^{-1}(-\sqrt{2})$.

<details>
<summary>Show Answer & Explanation</summary>

1. For $\cos^{-1}\left(-\frac{\sqrt{3}}{2}\right)$, the range is $[0, \pi]$. Since $\cos\left(\frac{\pi}{6}\right) = \frac{\sqrt{3}}{2}$, the IInd-quadrant angle is $\pi - \frac{\pi}{6} = \frac{5\pi}{6}$.
2. For $\operatorname{cosec}^{-1}(-\sqrt{2})$, the range is $\left[-\frac{\pi}{2}, 0\right) \cup \left(0, \frac{\pi}{2}\right]$. Since $\operatorname{cosec}\left(\frac{\pi}{4}\right) = \sqrt{2}$, the IVth-quadrant angle is $-\frac{\pi}{4}$.
3. Sum:

$$
\frac{5\pi}{6} - \frac{\pi}{4} = \frac{10\pi - 3\pi}{12} = \frac{7\pi}{12}
$$

</details>

### Question 2
Find the domain of $f(x) = \cos^{-1}(2x - 1) + \sec^{-1}(x)$.

<details>
<summary>Show Answer & Explanation</summary>

1. For $\cos^{-1}(2x - 1)$: $-1 \le 2x - 1 \le 1 \implies 0 \le 2x \le 2 \implies x \in [1]$.
2. For $\sec^{-1}(x)$: $|x| \ge 1 \implies x \in (-\infty, -1] \cup [1, \infty)$.
3. Intersecting both domains:

$$
[1] \cap \big((-\infty, -1] \cup [1, \infty)\big) = \{1\}
$$

So the domain consists of the single point $\{1\}$.

</details>

### Question 3
Find the range of $y = \sin^{-1}\left(\frac{1}{1 + x^2}\right)$ for $x \in \mathbb{R}$.

<details>
<summary>Show Answer & Explanation</summary>

1. For all $x \in \mathbb{R}$, $1 + x^2 \ge 1$, so:

$$0 < \frac{1}{1 + x^2} \le 1$$

2. Since $\sin^{-1} u$ is strictly increasing on $[-1, 1]$, with $\sin^{-1}(0) = 0$ and $\sin^{-1}(1) = \frac{\pi}{2}$:

$$0 < \sin^{-1}\left(\frac{1}{1 + x^2}\right) \le \frac{\pi}{2}$$

3. Hence the range is $\left(0, \frac{\pi}{2}\right]$.

</details>

