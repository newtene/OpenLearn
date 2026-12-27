## Introduction

In JEE Mathematics, radical trigonometric equations equations containing square roots like $\sqrt{\sin x}$, $\sqrt{1 - \sin 2x}$, or $\sqrt{13 - 18\tan x}$ are among the most frequent sources of lost marks. The algebra itself is usually straightforward, but one careless step squaring both sides without checking signs quietly invents **extraneous roots** that fail the original equation.

Think of squaring an equation like squaring a number: both $3^2 = 9$ and $(-3)^2 = 9$. Once you square both sides, the equation forgets whether the original side was positive or negative. To recover the true solutions, you must act like a bouncer at the door and enforce **domain and sign checks** before or after squaring.

**Prerequisites:**
- Principal and general solutions of $\sin \theta = \sin \alpha$, $\cos \theta = \cos \alpha$, and $\tan \theta = \tan \alpha$
- Signs of trigonometric ratios across the four quadrants
- Identities $\sin^2 x + \cos^2 x = 1$ and $\sin 2x = 2\sin x \cos x$
- Basic absolute value definition: $\sqrt{A^2} = |A|$

---

## Solving Radical Equations: $f(x) = \sqrt{g(x)}$

![Unit circle showing angles in radians and degrees along with cosine and sine coordinates in all four quadrants](assets/unit-circle-angles.webp)
*Figure: The unit circle with (cos θ, sin θ) coordinates, useful for checking quadrant sign restrictions such as sin x >= 0 and cos x <= 0.*

### Intuition and Core Rule

By definition, the principal square root $\sqrt{g(x)}$ is **never negative** ($\sqrt{g(x)} \ge 0$), and it is a real number only when the expression inside the root is non-negative ($g(x) \ge 0$).

Therefore, an equation of the form

$$
f(x) = \sqrt{g(x)}
$$

is **strictly equivalent** to the system:

$$
f(x) \ge 0 \quad \text{and} \quad (f(x))^2 = g(x)
$$

Why don't we also need to separately enforce $g(x) \ge 0$ at the end? Because once $(f(x))^2 = g(x)$ holds for a real-valued $f(x)$, we automatically have $g(x) = (f(x))^2 \ge 0$. However, checking $g(x) \ge 0$ **at the start** is still very helpful because it can immediately narrow down the allowed quadrants for $x$.

```mermaid
flowchart TD
    A["Equation: f(x) = sqrt(g(x))"] --> B["Domain check: g(x) >= 0"]
    A --> C["Sign check: f(x) >= 0"]
    B --> D["Square both sides: (f(x))^2 = g(x)"]
    C --> D
    D --> E["Solve trigonometric equation"]
    E --> F["Filter roots using f(x) >= 0 and interval"]
```

### Example 1: Quadrant Filtering with $\sqrt{\sin x} + 2^{1/4}\cos x = 0$

Find the general solution of $\sqrt{\sin x} + 2^{1/4}\cos x = 0$.

**Idea / Strategy:** Isolate the radical on one side, enforce both the radicand domain ($\sin x \ge 0$) and the sign of the other side ($\cos x \le 0$), then square and solve a quadratic in $\sin x$.

**Step 1: Isolate the radical and apply domain/sign checks.**

$$
\sqrt{\sin x} = -2^{1/4}\cos x
$$

- For $\sqrt{\sin x}$ to be real, we need $\sin x \ge 0$.
- Since $\sqrt{\sin x} \ge 0$ and $2^{1/4} > 0$, the right-hand side must be non-negative:

$$
-2^{1/4}\cos x \ge 0 \implies \cos x \le 0
$$

Together, $\sin x \ge 0$ and $\cos x \le 0$ restrict $x$ to the **second quadrant** (including its boundary angles).

**Step 2: Square both sides.**

$$
\sin x = 2^{1/2}\cos^2 x = \sqrt{2}(1 - \sin^2 x)
$$

Rearrange into a quadratic equation in $\sin x$:

$$
\sqrt{2}\sin^2 x + \sin x - \sqrt{2} = 0
$$

**Step 3: Factor the quadratic.**

$$
\sqrt{2}\sin^2 x + 2\sin x - \sin x - \sqrt{2} = 0
$$

$$
\sqrt{2}\sin x(\sin x + \sqrt{2}) - 1(\sin x + \sqrt{2}) = 0
$$

$$
(\sqrt{2}\sin x - 1)(\sin x + \sqrt{2}) = 0
$$

This gives $\sin x = \frac{1}{\sqrt{2}}$ or $\sin x = -\sqrt{2}$. Since $|\sin x| \le 1$, $\sin x = -\sqrt{2}$ is impossible.

**Step 4: Select only second-quadrant solutions.**

For $\sin x = \frac{1}{\sqrt{2}}$ in $[0, 2\pi)$:
- $x = \frac{\pi}{4}$ lies in Quadrant I where $\cos\left(\frac{\pi}{4}\right) = \frac{1}{\sqrt{2}} > 0$   **rejected** because it violates $\cos x \le 0$.
- $x = \frac{3\pi}{4}$ lies in Quadrant II where $\cos\left(\frac{3\pi}{4}\right) = -\frac{1}{\sqrt{2}} \le 0$   **accepted**.

Verification at $x = \frac{3\pi}{4}$:

$$
\sqrt{\sin\frac{3\pi}{4}} + 2^{1/4}\cos\frac{3\pi}{4} = \sqrt{2^{-1/2}} + 2^{1/4}\left(-2^{-1/2}\right) = 2^{-1/4} - 2^{-1/4} = 0
$$

Therefore, the general solution is:

$$
x = 2n\pi + \frac{3\pi}{4}, \quad n \in \mathbb{Z}
$$

### Example 2: Radical Equation in $\tan x$ over $(-2\pi, 2\pi)$

Find the number of values of $x$ in $(-2\pi, 2\pi)$ satisfying $\sqrt{13 - 18\tan x} = 6\tan x - 3$.

![Graph of y = tan x on the interval from -2 pi to 2 pi showing vertical asymptotes and periodicity](assets/tangent-plot.webp)
*Figure: Graph of y = tan x over (-2 pi, 2 pi), showing four full branches where tan x = 2/3 can occur once per period.*

**Idea / Strategy:** Substitute $t = \tan x$, apply the sign condition $6t - 3 \ge 0$, square to solve for $t$, and count how many times $\tan x = t$ occurs in $(-2\pi, 2\pi)$.

**Step 1: Domain and sign conditions.**

Let $t = \tan x$ (with $x \ne (2k+1)\frac{\pi}{2}$ so $\tan x$ is defined).
- Radicand non-negative: $13 - 18t \ge 0 \implies t \le \frac{13}{18}$.
- Right-hand side non-negative: $6t - 3 \ge 0 \implies t \ge \frac{1}{2}$.

So any valid $t$ must satisfy $\frac{1}{2} \le t \le \frac{13}{18}$.

**Step 2: Square both sides and solve for $t$.**

$$
13 - 18t = (6t - 3)^2
$$

$$
13 - 18t = 36t^2 - 36t + 9
$$

$$
36t^2 - 18t - 4 = 0 \implies 18t^2 - 9t - 2 = 0
$$

Factoring $18t^2 - 12t + 3t - 2 = 0$:

$$
6t(3t - 2) + 1(3t - 2) = 0 \implies (6t + 1)(3t - 2) = 0
$$

Thus $t = -\frac{1}{6}$ or $t = \frac{2}{3}$.

**Step 3: Filter using the sign condition.**
- $t = -\frac{1}{6}$ gives $6t - 3 = -4 < 0$   **rejected** (extraneous root).
- $t = \frac{2}{3} = \frac{12}{18}$ satisfies $\frac{9}{18} \le \frac{12}{18} \le \frac{13}{18}$   **accepted**.

**Step 4: Count solutions of $\tan x = \frac{2}{3}$ in $(-2\pi, 2\pi)$.**

Since $\tan x$ has period $\pi$ and takes every real value once per period, let $\alpha = \tan^{-1}\left(\frac{2}{3}\right) \in \left(0, \frac{\pi}{2}\right)$. Inside $(-2\pi, 2\pi)$, the solutions are:

$$
x = -2\pi + \alpha, \quad -\pi + \alpha, \quad \alpha, \quad \pi + \alpha
$$

All $4$ values lie strictly inside $(-2\pi, 2\pi)$ and avoid odd multiples of $\frac{\pi}{2}$. Hence, there are **$4$ solutions**.

---

## Handling $\sqrt{1 - \sin 2x}$ and $|\sin x - \cos x|$

![Graphs of y = sin x and y = cos x over one period from 0 to 2 pi showing their intersection points](content/jee/mathematics/functions/assets/sine-cosine-period.webp)
*Figure: Graphs of sin x and cos x over [0, 2 pi], illustrating the intervals where sin x >= cos x versus cos x > sin x.*

### Intuition and Identity Proof

A classic JEE pattern hides an absolute value inside a square root:

$$
\sqrt{1 - \sin 2x}
$$

Using $1 = \sin^2 x + \cos^2 x$ and $\sin 2x = 2\sin x \cos x$:

$$
1 - \sin 2x = \sin^2 x + \cos^2 x - 2\sin x \cos x = (\sin x - \cos x)^2
$$

Taking the principal square root gives:

$$
\sqrt{1 - \sin 2x} = \sqrt{(\sin x - \cos x)^2} = |\sin x - \cos x|
$$

Never write $\sqrt{(\sin x - \cos x)^2} = \sin x - \cos x$ without checking which of $\sin x$ and $\cos x$ is larger! Use the sign table on $[0, 2\pi]$:

| Interval in $[0, 2\pi]$ | Comparison | $|\sin x - \cos x|$ |
|---|---|---|
| $\left[0, \frac{\pi}{4}\right)$ | $\cos x > \sin x$ | $\cos x - \sin x$ |
| $\left[\frac{\pi}{4}, \frac{5\pi}{4}\right]$ | $\sin x \ge \cos x$ | $\sin x - \cos x$ |
| $\left(\frac{5\pi}{4}, 2\pi\right]$ | $\cos x > \sin x$ | $\cos x - \sin x$ |

### Example 3: Counting Solutions on a Restricted Interval

Find the number of solutions of $\sqrt{1 - \sin 2x} = \sin x$ in $\left[0, \frac{\pi}{4}\right]$.

**Idea / Strategy:** Convert $\sqrt{1 - \sin 2x}$ to $|\sin x - \cos x|$, then use the fact that $\cos x \ge \sin x$ on $\left[0, \frac{\pi}{4}\right]$ to remove the absolute value cleanly.

**Step 1: Rewrite the radical.**

$$
\sqrt{1 - \sin 2x} = |\sin x - \cos x|
$$

**Step 2: Remove the absolute value on $\left[0, \frac{\pi}{4}\right]$.**

For every $x \in \left[0, \frac{\pi}{4}\right]$, we have $\cos x \ge \sin x$ (with equality only at $x = \frac{\pi}{4}$). Therefore:

$$
|\sin x - \cos x| = \cos x - \sin x
$$

Also, $\sin x \ge 0$ on $\left[0, \frac{\pi}{4}\right]$, so the non-negativity condition on the right-hand side is satisfied.

**Step 3: Solve the resulting equation.**

$$
\cos x - \sin x = \sin x \implies \cos x = 2\sin x \implies \tan x = \frac{1}{2}
$$

**Step 4: Check if the root lies in $\left[0, \frac{\pi}{4}\right]$.**

Since $\tan 0 = 0 < \frac{1}{2} < 1 = \tan\left(\frac{\pi}{4}\right)$ and $\tan x$ is strictly increasing on $\left[0, \frac{\pi}{4}\right]$, there is a unique solution $x = \tan^{-1}\left(\frac{1}{2}\right) \in \left(0, \frac{\pi}{4}\right)$.

Hence, there is **$1$ solution**.

### Example 4: Full-Period Case Analysis with $\cos x = \sqrt{1 - \sin 2x}$

Find the number of solutions of $\cos x = \sqrt{1 - \sin 2x}$ in $[0, 2\pi]$.

**Idea / Strategy:** First restrict the domain using $\cos x \ge 0$, then split $[0, 2\pi]$ into cases based on the sign of $\sin x - \cos x$.

**Step 1: Enforce the non-negativity condition.**

Since $\sqrt{1 - \sin 2x} = |\sin x - \cos x| \ge 0$, we must have $\cos x \ge 0$. In $[0, 2\pi]$, this restricts $x$ to:

$$
x \in \left[0, \frac{\pi}{2}\right] \cup \left[\frac{3\pi}{2}, 2\pi\right]
$$

**Step 2: Case 1   $\sin x \ge \cos x$.**

Within our allowed set, $\sin x \ge \cos x$ holds on $x \in \left[\frac{\pi}{4}, \frac{\pi}{2}\right]$. Here $|\sin x - \cos x| = \sin x - \cos x$:

$$
\cos x = \sin x - \cos x \implies 2\cos x = \sin x \implies \tan x = 2
$$

Since $\tan\left(\frac{\pi}{4}\right) = 1 < 2$ and $\tan x \to +\infty$ as $x \to \frac{\pi}{2}^-$, there is **$1$ solution** in $\left[\frac{\pi}{4}, \frac{\pi}{2}\right]$, namely $x = \tan^{-1}(2)$.

**Step 3: Case 2   $\sin x < \cos x$.**

Within our allowed set, $\sin x < \cos x$ holds on $x \in \left[0, \frac{\pi}{4}\right) \cup \left[\frac{3\pi}{2}, 2\pi\right]$. Here $|\sin x - \cos x| = \cos x - \sin x$:

$$
\cos x = \cos x - \sin x \implies \sin x = 0
$$

In $\left[0, \frac{\pi}{4}\right) \cup \left[\frac{3\pi}{2}, 2\pi\right]$, $\sin x = 0$ gives $x = 0$ and $x = 2\pi$. (Note that $x = \pi$ also satisfies $\sin x = 0$, but $\cos \pi = -1 < 0$, so it is excluded.)

**Step 4: Count all valid solutions.**

The valid solutions in $[0, 2\pi]$ are $x = 0$, $x = \tan^{-1}(2)$, and $x = 2\pi$. Thus, there are **$3$ solutions**.

---

## Absolute Value Inequalities and Range-Boundary Checks

### Intuition and Method

1. **Modulus Inequalities:** For any $k > 0$, $|A(x)| < k$ is equivalent to the double inequality $-k < A(x) < k$. Isolating the trigonometric ratio and using its monotonicity on the given interval avoids unnecessary squaring.
2. **Range-Boundary Checks:** When an equation equates two expressions of completely different types such as a trigonometric sum $\sin x + \cos x$ and an algebraic expression $y + \frac{1}{y}$ compare their **ranges** first. If their ranges do not overlap, no solution exists; if they touch only at a boundary, both sides must equal that boundary value simultaneously.

### Example 5: Solving a Trigonometric Modulus Inequality

Find the set of all $x \in \left(-\frac{\pi}{2}, \frac{\pi}{2}\right)$ satisfying $|4\sin x - 1| < \sqrt{5}$.

**Idea / Strategy:** Unwrap the absolute value into a double inequality, isolate $\sin x$, and recognize the exact trigonometric values for $18^\circ$ and $54^\circ$.

**Step 1: Remove the absolute value.**

$$
-\sqrt{5} < 4\sin x - 1 < \sqrt{5}
$$

**Step 2: Isolate $\sin x$.**

Add $1$ to all parts and divide by $4$:

$$
\frac{1 - \sqrt{5}}{4} < \sin x < \frac{1 + \sqrt{5}}{4}
$$

**Step 3: Express the bounds as exact sine values.**

Recall the standard exact values $\sin\left(\frac{\pi}{10}\right) = \sin 18^\circ = \frac{\sqrt{5} - 1}{4}$ and $\sin\left(\frac{3\pi}{10}\right) = \sin 54^\circ = \cos 36^\circ = \frac{\sqrt{5} + 1}{4}$:

$$
\sin\left(-\frac{\pi}{10}\right) < \sin x < \sin\left(\frac{3\pi}{10}\right)
$$

**Step 4: Use monotonicity of $\sin x$ on $\left(-\frac{\pi}{2}, \frac{\pi}{2}\right)$.**

Because $\sin x$ is strictly increasing on $\left(-\frac{\pi}{2}, \frac{\pi}{2}\right)$:

$$
x \in \left(-\frac{\pi}{10}, \frac{3\pi}{10}\right)
$$

### Example 6: Comparing Ranges in $\sin x + \cos x = y + \frac{1}{y}$

Analyze the equation $\sin x + \cos x = y + \frac{1}{y}$ for $x \in [0, \pi]$ and real $y \ne 0$.

**Idea / Strategy:** Find the range of the left-hand side using the auxiliary angle method, and find the range of the right-hand side using AM-GM. Check whether the two ranges intersect.

**Step 1: Bound the left-hand side.**

$$
\sin x + \cos x = \sqrt{2}\left(\frac{1}{\sqrt{2}}\sin x + \frac{1}{\sqrt{2}}\cos x\right) = \sqrt{2}\sin\left(x + \frac{\pi}{4}\right)
$$

For any real $x$, $\sin\left(x + \frac{\pi}{4}\right) \in [-1, 1]$, so:

$$
-\sqrt{2} \le \sin x + \cos x \le \sqrt{2}
$$

(Specifically, on $x \in [0, \pi]$, $\sin x + \cos x \in [-1, \sqrt{2}]$.)

**Step 2: Bound the right-hand side.**

For any nonzero real number $y$:
- If $y > 0$, by AM-GM, $y + \frac{1}{y} \ge 2\sqrt{y \cdot \frac{1}{y}} = 2$.
- If $y < 0$, let $y = -u$ with $u > 0$, so $y + \frac{1}{y} = -\left(u + \frac{1}{u}\right) \le -2$.

Hence, for all $y \ne 0$:

$$
\left|y + \frac{1}{y}\right| \ge 2
$$

**Step 3: Compare the ranges.**

Since $|\sin x + \cos x| \le \sqrt{2} \approx 1.414 < 2 \le \left|y + \frac{1}{y}\right|$, the two ranges are completely disjoint. Therefore, the equation has **no real solution** $(x, y)$.

*(Note: If the equation instead had $\sqrt{y + \frac{1}{y}}$ on the right-hand side for $y > 0$, then $\sqrt{y + \frac{1}{y}} \ge \sqrt{2}$, so the ranges would touch at $\sqrt{2}$, giving the unique solution $x = \frac{\pi}{4}$ in $[0, \pi]$ and $y = 1$.)*

---

## Quick Formula Summary

| Concept | Formula | Condition/Domain |
|---|---|---|
| Radical equation equivalence | $f(x) = \sqrt{g(x)} \iff (f(x))^2 = g(x)$ | $f(x) \ge 0$ (and $g(x) \ge 0$) |
| Square root of a square | $\sqrt{A^2} = \lvert A \rvert$ | $A \in \mathbb{R}$ |
| Hidden modulus identity | $\sqrt{1 - \sin 2x} = \lvert \sin x - \cos x \rvert$ | $\cos x - \sin x$ if $\cos x \ge \sin x$; else $\sin x - \cos x$ |
| Auxiliary angle bound | $a\sin x + b\cos x = \sqrt{a^2+b^2}\sin(x + \phi)$ | $\lvert a\sin x + b\cos x \rvert \le \sqrt{a^2 + b^2}$ |
| Reciprocal sum bound | $\left\lvert y + \frac{1}{y} \right\rvert \ge 2$ | $y \in \mathbb{R} \setminus \{0\}$; equality at $y = \pm 1$ |
| Modulus inequality | $\lvert A(x) \rvert < k \iff -k < A(x) < k$ | $k > 0$ |

---

## Common Mistakes and JEE Traps

1. **Wrong:** Writing $\sqrt{1 - \sin 2x} = \sin x - \cos x$ everywhere.  
   **Right:** Always write $\sqrt{1 - \sin 2x} = |\sin x - \cos x|$, then split into cases based on whether $\sin x \ge \cos x$ or $\sin x < \cos x$.

2. **Wrong:** Squaring $f(x) = \sqrt{g(x)}$ and keeping all roots of $(f(x))^2 = g(x)$ (such as keeping $\tan x = -\frac{1}{6}$ in $\sqrt{13 - 18\tan x} = 6\tan x - 3$).  
   **Right:** Squaring introduces extraneous roots where $f(x) < 0$. Always enforce $f(x) \ge 0$ and reject any root that makes the non-radical side negative.

3. **Wrong:** Missing boundary or endpoint solutions like $x = 0$ and $x = 2\pi$ in $[0, 2\pi]$ when solving $\cos x = \sqrt{1 - \sin 2x}$.  
   **Right:** Check closed interval endpoints ($0, 2\pi$) and quadrant boundaries ($\frac{\pi}{2}, \pi$) explicitly against both the domain and the sign condition $\cos x \ge 0$.

---

## Quick Check (Try It Yourself)

1. Find the number of solutions of $\sqrt{1 - \sin 2x} = \cos x - \sin x$ in $[0, 2\pi]$.

<details>
<summary>Show Answer & Explanation</summary>

Since $\sqrt{1 - \sin 2x} = |\sin x - \cos x|$, the equation $|\sin x - \cos x| = \cos x - \sin x$ holds if and only if $\cos x - \sin x \ge 0$, i.e., $\cos x \ge \sin x$. In $[0, 2\pi]$, this holds on the entire union of intervals $\left[0, \frac{\pi}{4}\right] \cup \left[\frac{5\pi}{4}, 2\pi\right]$, so there are **infinitely many solutions**.

</details>

2. Solve $\sqrt{\cos x} + 2^{1/4}\sin x = 0$ for $x \in [0, 2\pi]$.

<details>
<summary>Show Answer & Explanation</summary>

Rewrite as $\sqrt{\cos x} = -2^{1/4}\sin x$. Domain and sign checks require $\cos x \ge 0$ and $\sin x \le 0$, placing $x$ in Quadrant IV: $\left[\frac{3\pi}{2}, 2\pi\right]$. Squaring gives:

$$\cos x = \sqrt{2}\sin^2 x = \sqrt{2}(1 - \cos^2 x) \implies \sqrt{2}\cos^2 x + \cos x - \sqrt{2} = 0$$

Factoring gives $(\sqrt{2}\cos x - 1)(\cos x + \sqrt{2}) = 0$, so $\cos x = \frac{1}{\sqrt{2}}$. In Quadrant IV, the unique solution is $x = \frac{7\pi}{4}$.

</details>

3. Find the number of solutions of $\sqrt{5 - 4\tan x} = 2\tan x - 1$ in $(0, \pi)$.

<details>
<summary>Show Answer & Explanation</summary>

Let $t = \tan x$. We need $2t - 1 \ge 0 \implies t \ge \frac{1}{2}$ (and $5 - 4t \ge 0 \implies t \le \frac{5}{4}$). Squaring:

$$5 - 4t = 4t^2 - 4t + 1 \implies 4t^2 = 4 \implies t = \pm 1$$

Since $t \ge \frac{1}{2}$, $t = -1$ is rejected and $t = 1$ is accepted (and $1 \le \frac{5}{4}$). In $(0, \pi)$, $\tan x = 1$ has **$1$ solution**, $x = \frac{\pi}{4}$.

</details>

