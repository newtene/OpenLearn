# Trigonometric Inequalities and Graphical Solution Sets

## Introduction

Solving a trigonometric equation gives you isolated points where two expressions match like finding the exact moments a Ferris wheel seat reaches a certain height. **Trigonometric inequalities**, on the other hand, ask for entire **intervals of angles** where one expression stays above or below another like finding all the time windows when that seat is higher than a given platform.

In JEE Main and Advanced, trigonometric inequalities appear both as standalone problems and as hidden steps inside **domain of functions**, **monotonicity**, **area under curves**, and **system of equations**. Because trigonometric functions are **periodic** and **bounded**, you cannot blindly apply algebraic shortcuts without checking two things:
1. **Domain and range restrictions** (for example, $-1 \le \sin x \le 1$ and $-1 \le \cos x \le 1$).
2. **Periodicity**, which turns a solution in one fundamental cycle (such as $[0, 2\pi)$) into an infinite family of intervals.

**Prerequisites:** You should be comfortable with principal values of $\sin x$ and $\cos x$ on $[0, 2\pi)$, basic graphs of $y = \sin x$ and $y = \cos x$, double-angle identities, and sum-to-product formulas.

```mermaid
flowchart TD
    A["Trigonometric Inequality"] --> B["Simplify using identities & algebraic rules"]
    B --> C{"Check domain & range\n(-1 <= sin x, cos x <= 1)"}
    C --> D["Find boundary points in one period [0, 2pi)"]
    D --> E["Read valid intervals from y = sin x or y = cos x graph"]
    E --> F["Generalize by adding 2n*pi (n in Z)"]
```

---

## Algebraic Rules, Domain, and Range in Inequalities

There is no single mechanical rule that solves every trigonometric inequality. Standard rules of algebra adding terms, factoring, and multiplying or dividing remain valid **provided you keep the domain and range of trigonometric functions in mind**:

1. **Range bounds never fail:** For all $x \in \mathbb{R}$,
   

$$
-1 \le \sin x \le 1 \quad \text{and} \quad -1 \le \cos x \le 1
$$

   If an algebraic factor is strictly positive (like $\sin x + 2 > 0$) or strictly negative (like $\sin x - 3 < 0$) for all real $x$, you can divide by it just remember to **reverse the inequality sign** when dividing by a negative expression.
2. **Never cancel a variable factor whose sign can change:** Dividing both sides by $\sin x$ or $\cos x$ without checking its sign (and without checking whether it can be zero) loses solutions or flips the inequality on half the domain. Instead, bring all terms to one side and **factor**.
3. **Respect undefined points:** Whenever $\tan x$, $\sec x$, $\cot x$, or $\csc x$ appears, exclude angles where the denominator is zero.

---

## Basic Sine and Cosine Inequalities Using Graphs

To solve an elementary inequality such as $\sin x > k$ or $\sin x \ge k$ (where $-1 \le k \le 1$), think geometrically:
1. Draw one full period of $y = \sin x$ on $[0, 2\pi)$ and the horizontal line $y = k$.
2. Solve $\sin x = k$ in $[0, 2\pi)$ to get the two intersection points (or one at the extremes $\pm 1$).
3. Read the $x$-intervals where the curve $y = \sin x$ lies **above** $y = k$ (for $>$ or $\ge$) or **below** $y = k$ (for $<$ or $\le$). Use open parentheses `(` `)` for strict inequalities ($>$, $<$) and square brackets `[` `]` for non-strict inequalities ($\ge$, $\le$).
4. Because $\sin x$ has period $2\pi$, shift every interval by $2n\pi$ ($n \in \mathbb{Z}$) and take the union over all integers $n$.

![Graph of sine and cosine functions over one period from 0 to 2 pi](content/jee/mathematics/functions/assets/sine-cosine-period.webp)
*Figure: One full period of y = sin x and y = cos x on [0, 2pi], showing how horizontal thresholds intersect the wave to form solution intervals.*

### Example 1: Solving $\sin x > \frac{1}{2}$

**Idea / Strategy:** Find the boundary angles where $\sin x = \frac{1}{2}$ in $[0, 2\pi)$, read the open interval where the sine curve sits strictly above $y = \frac{1}{2}$, and generalize using the $2\pi$ periodicity of $\sin x$.

**Step 1: Find the boundary points in $[0, 2\pi)$.**
When $\sin x = \frac{1}{2}$, the two values of $x$ in $[0, 2\pi)$ are:

$$
x = \frac{\pi}{6} \quad \text{and} \quad x = \frac{5\pi}{6}
$$

**Step 2: Read the interval from the graph of $y = \sin x$.**
Between $0$ and $2\pi$, the curve $y = \sin x$ rises above the horizontal line $y = \frac{1}{2}$ after $x = \frac{\pi}{6}$, reaches its peak $1$ at $x = \frac{\pi}{2}$, and drops back to $\frac{1}{2}$ at $x = \frac{5\pi}{6}$. Because the inequality is strict ($>$), the endpoints are excluded:

$$
\frac{\pi}{6} < x < \frac{5\pi}{6}
$$

**Step 3: Generalize using periodicity.**
Since $\sin(x + 2n\pi) = \sin x$ for every $n \in \mathbb{Z}$, the same behavior repeats in every $2\pi$-length cycle:

$$
2n\pi + \frac{\pi}{6} < x < 2n\pi + \frac{5\pi}{6}, \quad n \in \mathbb{Z}
$$

Thus, the required solution set is:

$$
x \in \bigcup_{n \in \mathbb{Z}} \left(2n\pi + \frac{\pi}{6},\, 2n\pi + \frac{5\pi}{6}\right)
$$

---

### Example 2: Solving $2\sin x - \sqrt{3} \ge 0$

**Idea / Strategy:** Isolate $\sin x$ using basic algebra, find where $y = \sin x$ meets $y = \frac{\sqrt{3}}{2}$ in $[0, 2\pi)$, include the boundary points because of $\ge$, and generalize by adding $2n\pi$.

**Step 1: Isolate $\sin x$.**
Add $\sqrt{3}$ to both sides and divide by $2$ (which is positive, so the inequality direction stays the same):

$$
2\sin x - \sqrt{3} \ge 0 \implies \sin x \ge \frac{\sqrt{3}}{2}
$$

**Step 2: Find the boundary points in $[0, 2\pi)$.**
Solving $\sin x = \frac{\sqrt{3}}{2}$ in $[0, 2\pi)$ gives:

$$
x = \frac{\pi}{3} \quad \text{and} \quad x = \frac{2\pi}{3}
$$

**Step 3: Read the interval from the graph of $y = \sin x$.**
In $[0, 2\pi)$, the graph of $y = \sin x$ is on or above the line $y = \frac{\sqrt{3}}{2}$ for:

$$
x \in \left[\frac{\pi}{3},\, \frac{2\pi}{3}\right]
$$

**Step 4: Generalize using periodicity.**
Shifting this closed interval by $2n\pi$ for all $n \in \mathbb{Z}$ gives the general solution:

$$
x \in \bigcup_{n \in \mathbb{Z}} \left[2n\pi + \frac{\pi}{3},\, 2n\pi + \frac{2\pi}{3}\right]
$$

---

## Transforming Trigonometric Inequalities Using Identities

Often an inequality mixes products and powers of $\sin x$ and $\cos x$. Before touching a graph, **simplify the expression into a single trigonometric function** using identities such as:

$$
\sin 2x = 2\sin x \cos x \quad \text{and} \quad \cos 2x = \cos^2 x - \sin^2 x
$$

Once you reduce the inequality to a single function like $\sin(kx) > 0$, rescale the given interval for $x$ to find the exact range for the inner angle $kx$, list all valid cycles, and divide back by $k$.

### Example 3: Solving $\sin x \cos^3 x > \cos x \sin^3 x$ on $[0, 2\pi]$

**Idea / Strategy:** Bring both terms to one side, factor out $\sin x \cos x$, and apply double-angle identities twice to collapse the left-hand side into $\frac{1}{4}\sin 4x$.

**Step 1: Move all terms to one side and factor.**

$$
\sin x \cos^3 x - \cos x \sin^3 x > 0
$$

Factor out $\sin x \cos x$:

$$
\sin x \cos x (\cos^2 x - \sin^2 x) > 0
$$

**Step 2: Apply double-angle identities.**
Using $\sin x \cos x = \frac{1}{2}\sin 2x$ and $\cos^2 x - \sin^2 x = \cos 2x$:

$$
\frac{1}{2}\sin 2x \cos 2x > 0
$$

Apply $\sin 2\theta \cos 2\theta = \frac{1}{2}\sin 4\theta$:

$$
\frac{1}{4}\sin 4x > 0 \implies \sin 4x > 0
$$

**Step 3: Scale the domain and solve for $4x$.**
Since $0 \le x \le 2\pi$, multiplying by $4$ gives $0 \le 4x \le 8\pi$.
On $[0, 8\pi]$, $\sin(4x) > 0$ in the first two quadrants of each $2\pi$ cycle:

$$
4x \in (0, \pi) \cup (2\pi, 3\pi) \cup (4\pi, 5\pi) \cup (6\pi, 7\pi)
$$

**Step 4: Divide by $4$ to recover $x$.**

$$
x \in \left(0, \frac{\pi}{4}\right) \cup \left(\frac{\pi}{2}, \frac{3\pi}{4}\right) \cup \left(\pi, \frac{5\pi}{4}\right) \cup \left(\frac{3\pi}{2}, \frac{7\pi}{4}\right)
$$

*(Domain check: Every endpoint makes $\sin 4x = 0$, so all intervals remain open, including $x = 0$ and $x = 2\pi$.)*

---

## Factored Product Inequalities and Systems of Inequalities

When an inequality factors into a product of two trigonometric expressions, say $A(x) \cdot B(x) \le 0$, it splits into **two systems of inequalities**:

| Condition for $A(x) \cdot B(x) \le 0$ | Requirement on $A(x)$ | Requirement on $B(x)$ |
| :--- | :--- | :--- |
| **Case I** | $A(x) \le 0$ | $B(x) \ge 0$ |
| **Case II** | $A(x) \ge 0$ | $B(x) \le 0$ |

Within each case, you must take the **intersection** ($\cap$) of the solution sets of the two inequalities. Then, take the **union** ($\cup$) of Case I and Case II to get the complete solution set. Shading both graphs on the required domain makes the intersections effortless to read.

### Example 4: Solving $\sqrt{2}\sin 2x + 1 \le 2\sin x + \sqrt{2}\cos x$ on $\left[-\frac{\pi}{2}, \frac{3\pi}{2}\right]$

**Idea / Strategy:** Expand $\sin 2x = 2\sin x \cos x$, move all terms to one side, factor by grouping into $\left(\sin x - \frac{1}{2}\right)\left(\cos x - \frac{1}{\sqrt{2}}\right) \le 0$, and solve the two resulting systems graphically on $\left[-\frac{\pi}{2}, \frac{3\pi}{2}\right]$.

**Step 1: Expand and factor by grouping.**

$$
\sqrt{2}\sin 2x + 1 \le 2\sin x + \sqrt{2}\cos x
$$

$$
2\sqrt{2}\sin x \cos x - 2\sin x - \sqrt{2}\cos x + 1 \le 0
$$

Group the first two terms and the last two terms:

$$
2\sin x(\sqrt{2}\cos x - 1) - 1(\sqrt{2}\cos x - 1) \le 0
$$

$$
(2\sin x - 1)(\sqrt{2}\cos x - 1) \le 0
$$

Divide both sides by $2\sqrt{2} > 0$:

$$
\left(\sin x - \frac{1}{2}\right)\left(\cos x - \frac{1}{\sqrt{2}}\right) \le 0
$$

**Step 2: Split into two systems on $\left[-\frac{\pi}{2}, \frac{3\pi}{2}\right]$.**

- **Case I:** $\sin x \le \frac{1}{2}$ **and** $\cos x \ge \frac{1}{\sqrt{2}}$.
  - On $\left[-\frac{\pi}{2}, \frac{3\pi}{2}\right]$, $\sin x \le \frac{1}{2}$ gives:
    

$$
x \in \left[-\frac{\pi}{2}, \frac{\pi}{6}\right] \cup \left[\frac{5\pi}{6}, \frac{3\pi}{2}\right]
$$

  - On $\left[-\frac{\pi}{2}, \frac{3\pi}{2}\right]$, $\cos x \ge \frac{1}{\sqrt{2}}$ gives:
    

$$
x \in \left[-\frac{\pi}{4}, \frac{\pi}{4}\right]
$$

  - Taking the intersection of these two sets:
    

$$
x \in \left[-\frac{\pi}{4}, \frac{\pi}{6}\right]
$$

- **Case II:** $\sin x \ge \frac{1}{2}$ **and** $\cos x \le \frac{1}{\sqrt{2}}$.
  - On $\left[-\frac{\pi}{2}, \frac{3\pi}{2}\right]$, $\sin x \ge \frac{1}{2}$ gives:
    

$$
x \in \left[\frac{\pi}{6}, \frac{5\pi}{6}\right]
$$

  - On $\left[-\frac{\pi}{2}, \frac{3\pi}{2}\right]$, $\cos x \le \frac{1}{\sqrt{2}}$ gives:
    

$$
x \in \left[-\frac{\pi}{2}, -\frac{\pi}{4}\right] \cup \left[\frac{\pi}{4}, \frac{3\pi}{2}\right]
$$

  - Taking the intersection of these two sets:
    

$$
x \in \left[\frac{\pi}{4}, \frac{5\pi}{6}\right]
$$

**Step 3: Combine both cases.**
Taking the union of Case I and Case II gives the final solution on $\left[-\frac{\pi}{2}, \frac{3\pi}{2}\right]$:

$$
x \in \left[-\frac{\pi}{4}, \frac{\pi}{6}\right] \cup \left[\frac{\pi}{4}, \frac{5\pi}{6}\right]
$$

---

## Quadratic Trigonometric Inequalities and Range Restrictions

When an inequality is quadratic in $\sin x$ or $\cos x$, factor it just like a polynomial quadratic:

$$
a\sin^2 x + b\sin x + c > 0
$$

Before drawing a wavy-curve sign chart, **check whether any factor is bounded away from zero** by the range $[-1, 1]$. For instance, if a root lies outside $[-1, 1]$, that linear factor never changes sign! Knowing its constant sign immediately simplifies the quadratic inequality into a single linear trigonometric inequality.

### Example 5: Solving $2\sin^2 x - 7\sin x + 3 > 0$

**Idea / Strategy:** Factor the quadratic in $\sin x$, use the range $-1 \le \sin x \le 1$ to show that $(\sin x - 3)$ is always negative, divide by $(\sin x - 3)$ while reversing the inequality sign, and read $\sin x < \frac{1}{2}$ from the sine graph.

**Step 1: Factor the quadratic expression.**

$$
2\sin^2 x - 7\sin x + 3 > 0
$$

$$
2\sin^2 x - 6\sin x - \sin x + 3 > 0
$$

$$
2\sin x(\sin x - 3) - 1(\sin x - 3) > 0
$$

$$
(2\sin x - 1)(\sin x - 3) > 0
$$

**Step 2: Apply the range restriction of $\sin x$.**
Since $\sin x \in [-1, 1]$ for all $x \in \mathbb{R}$, the factor $\sin x - 3$ satisfies:

$$
-4 \le \sin x - 3 \le -2 < 0 \quad \forall \, x \in \mathbb{R}
$$

Because $(\sin x - 3)$ is strictly negative for every real $x$, the product $(2\sin x - 1)(\sin x - 3)$ is positive if and only if $(2\sin x - 1)$ is also negative:

$$
2\sin x - 1 < 0 \implies \sin x < \frac{1}{2}
$$

**Step 3: Read the solution from the graph of $y = \sin x$.**
In $[0, 2\pi)$, the curve $y = \sin x$ lies strictly below $y = \frac{1}{2}$ on:

$$
\left[0, \frac{\pi}{6}\right) \cup \left(\frac{5\pi}{6}, 2\pi\right)
$$

**Step 4: Generalize using periodicity.**
Shifting by $2n\pi$ for all $n \in \mathbb{Z}$ gives the general solution:

$$
x \in \bigcup_{n \in \mathbb{Z}} \left( \left[2n\pi,\, 2n\pi + \frac{\pi}{6}\right) \cup \left(2n\pi + \frac{5\pi}{6},\, 2n\pi + 2\pi\right) \right)
$$

---

## Sum-to-Product Factorization and Cosine Sign Charts

When an inequality involves a sum of three or more cosine or sine terms in arithmetic progression (such as $\cos x + \cos 2x + \cos 3x > 0$):
1. Pair the outer terms using the **sum-to-product** identity:

![Periodic plot of sine and cosine functions across multiple periods](content/jee/physics/simple-harmonic-motion-shm/assets/sine-and-cosine-waves.webp)
*Figure: Periodic behavior of y = sin x and y = cos x across multiple 2pi cycles, illustrating why solution intervals repeat every 2n*pi.*

   

$$
\cos C + \cos D = 2\cos\left(\frac{C+D}{2}\right)\cos\left(\frac{C-D}{2}\right)
$$

2. Factor out the middle term.
3. Rewrite everything in terms of a single variable $t = \cos x$ (or $t = \sin x$), build a **wavy-curve sign chart** for $t$, intersect the valid $t$-intervals with $[-1, 1]$, and translate back to $x$ using the graph of $y = \cos x$.

### Example 6: Solving $\cos x + \cos 2x + \cos 3x > 0$

**Idea / Strategy:** Pair $\cos 3x + \cos x$ using sum-to-product to factor out $\cos 2x$, convert $\cos 2x = 2\cos^2 x - 1$ to get a cubic in $\cos x$, use a sign chart intersected with $[-1, 1]$, and read the $x$-intervals from the $y = \cos x$ graph.

**Step 1: Transform the sum of the outer terms into a product.**
Group $\cos 3x + \cos x$:

$$
(\cos 3x + \cos x) + \cos 2x > 0
$$

$$
2\cos 2x \cos x + \cos 2x > 0
$$

Factor out $\cos 2x$:

$$
\cos 2x (2\cos x + 1) > 0
$$

**Step 2: Express everything in terms of $\cos x$ and factor.**
Substitute $\cos 2x = 2\cos^2 x - 1$:

$$
(2\cos^2 x - 1)(2\cos x + 1) > 0
$$

Factor out the leading coefficients to isolate $\cos x$ in each factor:

$$
4\left(\cos x - \frac{1}{\sqrt{2}}\right)\left(\cos x + \frac{1}{\sqrt{2}}\right)\left(\cos x + \frac{1}{2}\right) > 0
$$

**Step 3: Build a sign chart for $t = \cos x$ and apply $t \in [-1, 1]$.**
The critical points are $t = -\frac{1}{\sqrt{2}},\, -\frac{1}{2},\, \frac{1}{\sqrt{2}}$.

| Interval for $t = \cos x$ | Sign of Product | Valid within $[-1, 1]$? |
| :--- | :---: | :--- |
| $(-\infty, -\frac{1}{\sqrt{2}})$ | $-$ | No |
| $\left(-\frac{1}{\sqrt{2}}, -\frac{1}{2}\right)$ | $+$ | **Yes:** $\cos x \in \left(-\frac{1}{\sqrt{2}}, -\frac{1}{2}\right)$ |
| $\left(-\frac{1}{2}, \frac{1}{\sqrt{2}}\right)$ | $-$ | No |
| $\left(\frac{1}{\sqrt{2}}, \infty\right)$ | $+$ | **Yes:** $\cos x \in \left(\frac{1}{\sqrt{2}}, 1\right]$ |

Hence, the inequality holds when:

$$
\cos x \in \left(-\frac{1}{\sqrt{2}}, -\frac{1}{2}\right) \cup \left(\frac{1}{\sqrt{2}}, 1\right]
$$

**Step 4: Read the $x$-intervals from the graph of $y = \cos x$ on $[0, 2\pi)$.**
- For $\cos x \in \left(\frac{1}{\sqrt{2}}, 1\right]$: $x \in \left[0, \frac{\pi}{4}\right) \cup \left(\frac{7\pi}{4}, 2\pi\right)$ (note that $x = 0$ gives $\cos 0 = 1$, which satisfies the inequality, whereas at $\frac{\pi}{4}$ and $\frac{7\pi}{4}$ we have $\cos x = \frac{1}{\sqrt{2}}$, which makes the product $0$).
- For $\cos x \in \left(-\frac{1}{\sqrt{2}}, -\frac{1}{2}\right)$: $x \in \left(\frac{2\pi}{3}, \frac{3\pi}{4}\right) \cup \left(\frac{5\pi}{4}, \frac{4\pi}{3}\right)$.

Combining these on $[0, 2\pi)$ and generalizing with period $2\pi$:

$$
x \in \bigcup_{n \in \mathbb{Z}} \left( \left[2n\pi, 2n\pi + \frac{\pi}{4}\right) \cup \left(2n\pi + \frac{2\pi}{3}, 2n\pi + \frac{3\pi}{4}\right) \cup \left(2n\pi + \frac{5\pi}{4}, 2n\pi + \frac{4\pi}{3}\right) \cup \left(2n\pi + \frac{7\pi}{4}, 2n\pi + 2\pi\right) \right)
$$

---

## Quick Formula Summary

| Concept | Formula / Rule | Condition / Domain |
| :--- | :--- | :--- |
| **Boundedness of Sine & Cosine** | $-1 \le \sin x \le 1$, $\;-1 \le \cos x \le 1$ | $\forall \, x \in \mathbb{R}$ |
| **Generalizing Sine / Cosine Intervals** | Shift fundamental interval $[a, b] \subset [0, 2\pi)$ to $[2n\pi + a, 2n\pi + b]$ | $n \in \mathbb{Z}$ |
| **Double-Angle Reduction** | $\sin x \cos x (\cos^2 x - \sin^2 x) = \frac{1}{4}\sin 4x$ | $\forall \, x \in \mathbb{R}$ |
| **Product Inequality Split** | $A \cdot B \le 0 \iff (A \le 0 \text{ and } B \ge 0) \text{ or } (A \ge 0 \text{ and } B \le 0)$ | Check domain of $A, B$ |
| **Sum-to-Product (Cosine)** | $\cos C + \cos D = 2\cos\left(\frac{C+D}{2}\right)\cos\left(\frac{C-D}{2}\right)$ | $\forall \, C, D \in \mathbb{R}$ |
| **Quadratic Range Check** | $(\sin x - k)$ has constant sign if $|k| > 1$ | Reverse inequality if $(\sin x - k) < 0$ |

---

## Common Mistakes and JEE Traps

1. **Forgetting to reverse the inequality when dividing by a negative bounded factor:**
   - **Wrong:** In $(2\sin x - 1)(\sin x - 3) > 0$, cancelling $(\sin x - 3)$ to write $2\sin x - 1 > 0$.
   - **Right:** Since $\sin x \le 1$, $\sin x - 3$ is **strictly negative**, so dividing by $(\sin x - 3)$ flips the sign to $2\sin x - 1 < 0$.

2. **Including endpoints where $\cos x = 1$ vs. where $\cos x = \frac{1}{\sqrt{2}}$:**
   - **Wrong:** Writing $(0, \frac{\pi}{4})$ when solving $\cos x \in (\frac{1}{\sqrt{2}}, 1]$.
   - **Right:** At $x = 0$, $\cos 0 = 1$, which is **inside** $(\frac{1}{\sqrt{2}}, 1]$, so $x = 0$ (and $2n\pi$) **must be included** as $[2n\pi, 2n\pi + \frac{\pi}{4})$.

3. **Cancelling $\sin x$ or $\cos x$ directly in inequalities:**
   - **Wrong:** Dividing $\sin x \cos^3 x > \cos x \sin^3 x$ by $\sin x \cos x$ to get $\cos^2 x > \sin^2 x$.
   - **Right:** $\sin x \cos x$ changes sign across quadrants! Always bring terms to one side and factor: $\sin x \cos x(\cos^2 x - \sin^2 x) > 0$.

---

## Quick Check (Try It Yourself)

1. Find the general solution set of $\cos x \le -\frac{1}{2}$.

<details>
<summary>Show Answer & Explanation</summary>

In $[0, 2\pi)$, $\cos x = -\frac{1}{2}$ at $x = \frac{2\pi}{3}$ and $x = \frac{4\pi}{3}$. From the graph of $y = \cos x$, the curve is on or below $y = -\frac{1}{2}$ for $x \in \left[\frac{2\pi}{3}, \frac{4\pi}{3}\right]$. Generalizing with period $2\pi$:

$$x \in \bigcup_{n \in \mathbb{Z}} \left[2n\pi + \frac{2\pi}{3},\, 2n\pi + \frac{4\pi}{3}\right]$$

</details>

2. Solve $2\cos^2 x + 5\cos x - 3 < 0$ for $x \in [0, 2\pi)$.

<details>
<summary>Show Answer & Explanation</summary>

Factor the quadratic: $(2\cos x - 1)(\cos x + 3) < 0$. Since $\cos x \in [-1, 1]$, we always have $\cos x + 3 \ge 2 > 0$. Dividing by $(\cos x + 3)$ preserves the inequality sign:

$$\cos x < \frac{1}{2}$$

From the graph of $y = \cos x$ on $[0, 2\pi)$, $\cos x = \frac{1}{2}$ at $\frac{\pi}{3}$ and $\frac{5\pi}{3}$, and $\cos x < \frac{1}{2}$ between them:

$$x \in \left(\frac{\pi}{3},\, \frac{5\pi}{3}\right)$$

</details>

3. Find the values of $x \in [0, \pi]$ satisfying $\sin 2x > 0$ and $\cos x < \frac{1}{2}$ simultaneously.

<details>
<summary>Show Answer & Explanation</summary>

On $[0, \pi]$:
- $\sin 2x > 0 \implies 2x \in (0, \pi) \implies x \in \left(0, \frac{\pi}{2}\right)$.
- $\cos x < \frac{1}{2} \implies x \in \left(\frac{\pi}{3}, \pi\right]$.

Taking the intersection of both intervals gives:

$$x \in \left(\frac{\pi}{3},\, \frac{\pi}{2}\right)$$

</details>

