# Definition, Solution Types, and Standard General Solutions

## Introduction

In algebra, an equation like $2x - 1 = 0$ has a single, isolated answer: $x = \frac{1}{2}$. In trigonometry, things behave very differently. Because trigonometric functions repeat their values over and over in regular cycles, a simple equation like $\tan x = -1$ does not have just one or two answers it has infinitely many solutions stretching from $-\infty$ to $+\infty$.

Imagine a Ferris wheel rotating continuously: if you reach a height of $10\text{ m}$ at one angle, you will reach that exact same height again on every full revolution, forever. Writing down millions and billions of solutions one by one is impossible. Our main goal in this chapter is to capture all of those infinite solutions in a single, compact algebraic expression using the **periodicity** of trigonometric functions.

**Prerequisites:** Before diving in, you should be comfortable with radian measure ($180^\circ = \pi\text{ rad}$), values of trigonometric ratios for standard angles ($0, \frac{\pi}{6}, \frac{\pi}{4}, \frac{\pi}{3}, \frac{\pi}{2}$), and quadrant sign rules (ASTC).

---

## Definition of a Trigonometric Equation

A **trigonometric equation** is an equation involving one or more trigonometrical ratios of unknown angles.

For example:

$$
\sin x = \frac{1}{2}
$$

$$
\cos 2x - 4\sin x = 1
$$

Unlike a trigonometric identity (such as $\sin^2 x + \cos^2 x = 1$), which holds true for *every* permissible value of $x$, a trigonometric equation holds true only for *specific* values of the unknown angle $x$. Because all trigonometric functions are periodic, any solution we find in one cycle repeats every period, allowing us to generalize the entire infinite solution set in one line.

```mermaid
flowchart TD
    A["Trigonometric Equation"] --> B{"Interval specified?"}
    B -- "No (all real solutions)" --> C["Find General Solution using periodicity (n in I)"]
    B -- "Yes: 0 <= theta < 2*pi" --> D["Find Principal Solution(s)"]
    B -- "Yes: custom [a, b]" --> E["Find Particular Solution(s) in [a, b]"]
```

### Example 1: Recognizing a Trigonometric Equation and Its Periodicity (Easy)

**Idea / Strategy:** Check whether the equation restricts the unknown angle to specific values (equation) or holds for all angles (identity), then use periodicity to describe all solutions.

Consider the equation $\sin x = \frac{1}{2}$.

1. Does $\sin x = \frac{1}{2}$ hold for $x = 0$? Since $\sin 0 = 0 \neq \frac{1}{2}$, it is **not** an identity; it is a trigonometric equation.
2. In the first full rotation $[0, 2\pi)$, $\sin x = \frac{1}{2}$ at $x = \frac{\pi}{6}$ (Quadrant I) and $x = \frac{5\pi}{6}$ (Quadrant II).
3. Because $\sin x$ has period $2\pi$, adding any integer multiple of $2\pi$ gives another valid solution:

$$
x = \frac{\pi}{6} + 2n\pi \quad \text{or} \quad x = \frac{5\pi}{6} + 2n\pi, \quad n \in I
$$

### Example 2: Counting Solutions of a Trigonometric Equation in a Bounded Interval (Medium)

**Idea / Strategy:** Reduce the equation to a standard trigonometric ratio using an identity, check the range $[-1, 1]$, and count solutions using periodicity.

Solve the equation $6 - 10\cos x = 3\sin^2 x$.

1. Replace $\sin^2 x$ with $1 - \cos^2 x$:

$$
6 - 10\cos x = 3(1 - \cos^2 x)
$$

$$
6 - 10\cos x = 3 - 3\cos^2 x
$$

$$
3\cos^2 x - 10\cos x + 3 = 0
$$

2. Factor the quadratic in $\cos x$:

$$
(3\cos x - 1)(\cos x - 3) = 0
$$

$$
\cos x = \frac{1}{3} \quad \text{or} \quad \cos x = 3
$$

3. Check the range restriction $-1 \le \cos x \le 1$: since $\cos x = 3$ is impossible, we reject it.
4. For $\cos x = \frac{1}{3}$, let $\alpha = \cos^{-1}\left(\frac{1}{3}\right)$. Then:

$$
x = 2n\pi \pm \cos^{-1}\left(\frac{1}{3}\right), \quad n \in I
$$

---

## Three Types of Solutions: Principal, Particular, and General

When solving a trigonometric equation, we classify solutions into three distinct types depending on the domain of interest:

![Unit circle showing common angles in degrees and radians with cosine and sine coordinates](assets/unit-circle-angles.webp)
*Figure: Standard angles on the unit circle with coordinates $(\cos \theta, \sin \theta)$, showing why multiple angles in $[0, 2\pi)$ share the same sine or cosine value.*

| Solution Type | Definition | Number of Solutions |
|---|---|---|
| **Principal Solution** | Solutions $\theta$ lying in the fundamental interval $0 \le \theta < 2\pi$ | Finite (usually $1$ or $2$ for basic equations) |
| **Particular Solution** | Solutions lying in a specifically given interval $[a, b]$ | Finite (depends on the interval width) |
| **General Solution** | A single formula involving an integer parameter $n \in I$ representing *all* possible solutions | Infinite |

**Why $0 \le \theta < 2\pi$ for Principal Solutions?** Notice the strict inequality at $2\pi$: $0$ and $2\pi$ represent the exact same position on the unit circle, so $2\pi$ is excluded to avoid counting the same angle twice.

### Example 3: Principal Solutions of $\sin x = \frac{1}{2}$ (Easy)

**Idea / Strategy:** Find all angles $x \in [0, 2\pi)$ where $\sin x$ is positive and equals $\frac{1}{2}$ (Quadrants I and II).

1. Since $\sin x = \frac{1}{2} > 0$, $x$ lies in Quadrant I or Quadrant II.
2. In Quadrant I, $\sin \frac{\pi}{6} = \frac{1}{2}$, so $x = \frac{\pi}{6}$.
3. In Quadrant II, $\sin\left(\pi - \frac{\pi}{6}\right) = \sin\frac{5\pi}{6} = \frac{1}{2}$, so $x = \frac{5\pi}{6}$.
4. Both $\frac{\pi}{6}$ and $\frac{5\pi}{6}$ lie in $[0, 2\pi)$.

Hence, the principal solutions are $x = \frac{\pi}{6}$ and $x = \frac{5\pi}{6}$.

### Example 4: Principal Solutions of $\sin x = \frac{1}{\sqrt{2}}$ (Easy)

**Idea / Strategy:** Identify the Quadrant I reference angle and its Quadrant II supplement in $[0, 2\pi)$.

1. In Quadrant I, $\sin \frac{\pi}{4} = \frac{1}{\sqrt{2}}$.
2. In Quadrant II, $\sin\left(\pi - \frac{\pi}{4}\right) = \sin \frac{3\pi}{4} = \frac{1}{\sqrt{2}}$.
3. Both values satisfy $0 \le x < 2\pi$.

Hence, the principal solutions are $x = \frac{\pi}{4}$ and $x = \frac{3\pi}{4}$.

### Example 5: Particular Solutions in $[0, \pi]$ (JEE Level)

**Idea / Strategy:** First factor the equation using sum-to-product identities, find the general solutions, and then filter for values lying inside $[0, \pi]$.

Find the number of values of $\theta$ in the interval $[0, \pi]$ satisfying $\sin \theta + \sin 5\theta = \sin 3\theta$.

1. Group $\sin \theta + \sin 5\theta$ and apply $\sin A + \sin B = 2\sin\left(\frac{A+B}{2}\right)\cos\left(\frac{A-B}{2}\right)$:

$$
2\sin 3\theta \cos 2\theta - \sin 3\theta = 0
$$

$$
\sin 3\theta (2\cos 2\theta - 1) = 0
$$

2. Split into two cases:
   - **Case 1:** $\sin 3\theta = 0 \implies 3\theta = k\pi \implies \theta = \frac{k\pi}{3}$, where $k \in I$.
     Testing integers $k$ for $\theta \in [0, \pi]$:
     - $k = 0 \implies \theta = 0$
     - $k = 1 \implies \theta = \frac{\pi}{3}$
     - $k = 2 \implies \theta = \frac{2\pi}{3}$
     - $k = 3 \implies \theta = \pi$
   - **Case 2:** $\cos 2\theta = \frac{1}{2} = \cos\frac{\pi}{3} \implies 2\theta = 2n\pi \pm \frac{\pi}{3} \implies \theta = n\pi \pm \frac{\pi}{6}$, where $n \in I$.
     Testing integers $n$ for $\theta \in [0, \pi]$:
     - $n = 0$ with $+$ sign $\implies \theta = \frac{\pi}{6}$
     - $n = 1$ with $-$ sign $\implies \theta = \pi - \frac{\pi}{6} = \frac{5\pi}{6}$

3. Combining all distinct values in $[0, \pi]$:

$$
\theta \in \left\{0, \frac{\pi}{6}, \frac{\pi}{3}, \frac{2\pi}{3}, \frac{5\pi}{6}, \pi\right\}
$$

There are **$6$** particular solutions in $[0, \pi]$.

---

## Standard General Solutions of Trigonometric Equations

To write all infinite solutions of any standard equation in one line, we use seven core general solution formulas. Throughout this section, $n \in I$ (the set of all integers: $\dots, -2, -1, 0, 1, 2, \dots$).

![Graphs of sine and cosine functions over one period from 0 to 2 pi](content/jee/mathematics/functions/assets/sine-cosine-period.webp)
*Figure: Graphs of $\sin(x)$ and $\cos(x)$ over one period $[0, 2\pi]$, illustrating their zeros, extreme values $\pm 1$, and symmetry.*

### Zero-Value Equations: $\sin\theta = 0$, $\cos\theta = 0$, $\tan\theta = 0$

1. **If $\sin \theta = 0$, then $\theta = n\pi$, $\forall n \in I$.**
   *Proof:* On the unit circle, $\sin \theta$ is the $y$-coordinate. It is $0$ only at the horizontal axis: $0, \pm\pi, \pm 2\pi, \dots$, which is all integer multiples of $\pi$.

2. **If $\cos \theta = 0$, then $\theta = (2n + 1)\frac{\pi}{2}$, $\forall n \in I$.**
   *Proof:* On the unit circle, $\cos \theta$ is the $x$-coordinate. It is $0$ only at the vertical axis: $\pm\frac{\pi}{2}, \pm\frac{3\pi}{2}, \pm\frac{5\pi}{2}, \dots$, which is all odd integer multiples of $\frac{\pi}{2}$.

3. **If $\tan \theta = 0$, then $\theta = n\pi$, $\forall n \in I$.**
   *Proof:* Since $\tan \theta = \frac{\sin \theta}{\cos \theta}$, $\tan \theta = 0$ requires $\sin \theta = 0$ and $\cos \theta \neq 0$. Whenever $\sin \theta = 0$, $\cos \theta = \pm 1 \neq 0$, so $\theta = n\pi$.

### Equality Equations: $\sin\theta = \sin\alpha$, $\cos\theta = \cos\alpha$, $\tan\theta = \tan\alpha$

4. **If $\sin \theta = \sin \alpha$, then $\theta = n\pi + (-1)^n \alpha$, $\forall n \in I$.**
   *Proof:*

$$
\sin \theta - \sin \alpha = 0 \implies 2\cos\left(\frac{\theta + \alpha}{2}\right)\sin\left(\frac{\theta - \alpha}{2}\right) = 0
$$

   - Either $\sin\left(\frac{\theta - \alpha}{2}\right) = 0 \implies \frac{\theta - \alpha}{2} = k\pi \implies \theta = 2k\pi + \alpha$ (even multiple of $\pi$ plus $\alpha$).
   - Or $\cos\left(\frac{\theta + \alpha}{2}\right) = 0 \implies \frac{\theta + \alpha}{2} = (2k + 1)\frac{\pi}{2} \implies \theta = (2k + 1)\pi - \alpha$ (odd multiple of $\pi$ minus $\alpha$).
   Combining even and odd multiples of $\pi$ into a single integer $n \in I$ gives $\theta = n\pi + (-1)^n \alpha$.

5. **If $\cos \theta = \cos \alpha$, then $\theta = 2n\pi \pm \alpha$, $\forall n \in I$.**
   *Proof:*

$$
\cos \theta - \cos \alpha = 0 \implies -2\sin\left(\frac{\theta + \alpha}{2}\right)\sin\left(\frac{\theta - \alpha}{2}\right) = 0
$$

   - Either $\frac{\theta - \alpha}{2} = n\pi \implies \theta = 2n\pi + \alpha$.
   - Or $\frac{\theta + \alpha}{2} = n\pi \implies \theta = 2n\pi - \alpha$.
   Combining both gives $\theta = 2n\pi \pm \alpha$.

6. **If $\tan \theta = \tan \alpha$, then $\theta = n\pi + \alpha$, $\forall n \in I$.**
   *Proof:* Assuming $\cos \theta \neq 0$ and $\cos \alpha \neq 0$:

$$
\frac{\sin \theta}{\cos \theta} = \frac{\sin \alpha}{\cos \alpha} \implies \sin \theta \cos \alpha - \cos \theta \sin \alpha = 0 \implies \sin(\theta - \alpha) = 0
$$

   Therefore, $\theta - \alpha = n\pi \implies \theta = n\pi + \alpha$.

### Squared Equations: $\sin^2\theta = \sin^2\alpha$, $\cos^2\theta = \cos^2\alpha$, $\tan^2\theta = \tan^2\alpha$

7. **If $\sin^2\theta = \sin^2\alpha$ or $\cos^2\theta = \cos^2\alpha$ or $\tan^2\theta = \tan^2\alpha$, then $\theta = n\pi \pm \alpha$, $\forall n \in I$.**
   *Proof:* Using $\cos 2\theta = 1 - 2\sin^2\theta = 2\cos^2\theta - 1 = \frac{1 - \tan^2\theta}{1 + \tan^2\theta}$, each of the three squared equations is equivalent to $\cos 2\theta = \cos 2\alpha$. Applying formula (5) gives:

$$
2\theta = 2n\pi \pm 2\alpha \implies \theta = n\pi \pm \alpha
$$

*(Note: For $\tan^2\theta = \tan^2\alpha$, we also require $\alpha \neq (2k+1)\frac{\pi}{2}$ so that $\tan \alpha$ is defined.)*

### Example 6: General Solution of $\sin \theta = \frac{1}{2}$ (Easy)

**Idea / Strategy:** Express $\frac{1}{2}$ as $\sin \alpha$ using the smallest positive angle $\alpha$, then apply $\sin \theta = \sin \alpha \implies \theta = n\pi + (-1)^n \alpha$.

1. Rewrite the right-hand side as a sine value:

$$
\sin \theta = \frac{1}{2} = \sin \frac{\pi}{6}
$$

2. Apply the general solution formula for $\sin \theta = \sin \alpha$ with $\alpha = \frac{\pi}{6}$:

$$
\theta = n\pi + (-1)^n \frac{\pi}{6}, \quad \forall n \in I
$$

### Example 7: General Solution of $\sec 2\theta = -\frac{2}{\sqrt{3}}$ (Medium)

**Idea / Strategy:** Convert $\sec 2\theta$ to $\cos 2\theta$ (checking that $\cos 2\theta \neq 0$), express $-\frac{\sqrt{3}}{2}$ as $\cos \alpha$ with $\alpha \in [0, \pi]$, and solve for $\theta$.

1. Check domain: $\sec 2\theta$ is defined only when $\cos 2\theta \neq 0$. Here $\sec 2\theta = -\frac{2}{\sqrt{3}}$ gives:

$$
\cos 2\theta = -\frac{\sqrt{3}}{2}
$$

   Since $-\frac{\sqrt{3}}{2} \neq 0$ and lies in $[-1, 1]$, the solution is valid.
2. Find $\alpha \in [0, \pi]$ such that $\cos \alpha = -\frac{\sqrt{3}}{2}$:

$$
\cos \alpha = -\cos \frac{\pi}{6} = \cos\left(\pi - \frac{\pi}{6}\right) = \cos \frac{5\pi}{6}
$$

3. Apply $\cos(2\theta) = \cos\frac{5\pi}{6} \implies 2\theta = 2n\pi \pm \frac{5\pi}{6}$:

$$
\theta = n\pi \pm \frac{5\pi}{12}, \quad \forall n \in I
$$

### Example 8: General Solution of $\tan \theta = 1$ (Easy)

**Idea / Strategy:** Express $1$ as $\tan \frac{\pi}{4}$ and apply $\tan \theta = \tan \alpha \implies \theta = n\pi + \alpha$, noting that $\cos \theta \neq 0$.

1. Rewrite $1$ as $\tan \frac{\pi}{4}$:

$$
\tan \theta = \tan \frac{\pi}{4}
$$

2. Apply the general solution formula for tangent:

$$
\theta = n\pi + \frac{\pi}{4}, \quad \forall n \in I
$$

3. Domain check: Since $\theta$ is never an odd multiple of $\frac{\pi}{2}$, $\cos \theta \neq 0$ for all $n \in I$.

### Example 9: Factoring Before Applying Standard General Solutions (JEE Level)

**Idea / Strategy:** Use sum-to-product identities to factor the equation into standard equations, then solve each factor independently.

Solve $\cos 3x + \sin 2x - \sin 4x = 0$.

1. Group $\sin 2x - \sin 4x$ and apply $\sin A - \sin B = 2\cos\left(\frac{A+B}{2}\right)\sin\left(\frac{A-B}{2}\right)$:

$$
\cos 3x + 2\cos 3x \sin(-x) = 0
$$

$$
\cos 3x - 2\sin x \cos 3x = 0
$$

$$
\cos 3x (1 - 2\sin x) = 0
$$

2. Solve each factor:
   - **Factor 1:** $\cos 3x = 0 = \cos\frac{\pi}{2} \implies 3x = 2n\pi \pm \frac{\pi}{2} \implies x = \frac{2n\pi}{3} \pm \frac{\pi}{6}$, $n \in I$.
   - **Factor 2:** $\sin x = \frac{1}{2} = \sin\frac{\pi}{6} \implies x = m\pi + (-1)^m \frac{\pi}{6}$, $m \in I$.

Hence, the general solution is $x = \frac{2n\pi}{3} \pm \frac{\pi}{6}$ or $x = m\pi + (-1)^m \frac{\pi}{6}$, where $n, m \in I$.

---

## Special Cases: Extreme Values and Frequently Used Derived Results

### Extreme Values of $\sin\theta$ and $\cos\theta$

Because $-1 \le \sin\theta \le 1$ and $-1 \le \cos\theta \le 1$, the extreme values $\pm 1$ occur only once per $2\pi$ cycle, giving cleaner formulas than the general $\sin\theta = \sin\alpha$ or $\cos\theta = \cos\alpha$ forms:

1. **If $\sin \theta = 1$:** $\theta = 2n\pi + \frac{\pi}{2} = (4n + 1)\frac{\pi}{2}$, $\forall n \in I$.
2. **If $\sin \theta = -1$:** $\theta = 2n\pi - \frac{\pi}{2} = (4n - 1)\frac{\pi}{2}$, $\forall n \in I$.
3. **If $\cos \theta = 1$:** $\theta = 2n\pi$, $\forall n \in I$.
4. **If $\cos \theta = -1$:** $\theta = (2n + 1)\pi$, $\forall n \in I$.

### Frequently Used Derived Results

These identities allow you to simplify integer-$\pi$ and odd-half-$\pi$ shifts instantly:

1. $\sin(n\pi + \theta) = (-1)^n \sin\theta$, $\forall n \in I$.
   Setting $\theta = 0$ gives $\sin n\pi = 0$, $\forall n \in I$.
   *Proof:* $\sin(n\pi + \theta) = \sin n\pi \cos\theta + \cos n\pi \sin\theta = 0 + (-1)^n \sin\theta = (-1)^n \sin\theta$.

2. $\cos(n\pi + \theta) = (-1)^n \cos\theta$, $\forall n \in I$.
   Setting $\theta = 0$ gives $\cos n\pi = (-1)^n$, $\forall n \in I$.
   *Proof:* $\cos(n\pi + \theta) = \cos n\pi \cos\theta - \sin n\pi \sin\theta = (-1)^n \cos\theta - 0 = (-1)^n \cos\theta$.

3. If $n$ is an **odd integer**, then:

$$
\sin\left(\frac{n\pi}{2} + \theta\right) = (-1)^{\frac{n-1}{2}} \cos\theta
$$

$$
\cos\left(\frac{n\pi}{2} + \theta\right) = (-1)^{\frac{n+1}{2}} \sin\theta
$$

   *Proof:* Since $n$ is odd, $\cos\left(\frac{n\pi}{2}\right) = 0$ and $\sin\left(\frac{n\pi}{2}\right) = (-1)^{\frac{n-1}{2}}$ (check: for $n = 1$, $\sin\frac{\pi}{2} = 1 = (-1)^0$; for $n = 3$, $\sin\frac{3\pi}{2} = -1 = (-1)^1$). Expanding the addition formulas:
   - $\sin\left(\frac{n\pi}{2} + \theta\right) = \sin\left(\frac{n\pi}{2}\right)\cos\theta + \cos\left(\frac{n\pi}{2}\right)\sin\theta = (-1)^{\frac{n-1}{2}} \cos\theta$.
   - $\cos\left(\frac{n\pi}{2} + \theta\right) = \cos\left(\frac{n\pi}{2}\right)\cos\theta - \sin\left(\frac{n\pi}{2}\right)\sin\theta = -(-1)^{\frac{n-1}{2}} \sin\theta = (-1)^{\frac{n+1}{2}} \sin\theta$.

### Example 10: Simplifying Using Derived Shift Results (Easy)

**Idea / Strategy:** Apply $\sin(n\pi + \theta) = (-1)^n \sin\theta$ and $\cos(n\pi + \theta) = (-1)^n \cos\theta$ to reduce large integer-$\pi$ shifts.

Simplify $\sin(7\pi + \theta) + \cos(4\pi + \theta)$.

1. For $\sin(7\pi + \theta)$, $n = 7$ (odd), so $(-1)^7 = -1$:

$$
\sin(7\pi + \theta) = -\sin\theta
$$

2. For $\cos(4\pi + \theta)$, $n = 4$ (even), so $(-1)^4 = 1$:

$$
\cos(4\pi + \theta) = \cos\theta
$$

3. Combine:

$$
\sin(7\pi + \theta) + \cos(4\pi + \theta) = \cos\theta - \sin\theta
$$

### Example 11: Using Extreme Value Formulas in a Combined Bound Equation (JEE Level)

**Idea / Strategy:** Use the boundedness $\sin\theta \le 1$ and $\cos\theta \le 1$ to force both terms to equal $1$, then intersect the two APs of solutions.

Solve $\sin\left(\frac{5x}{4}\right) + \cos x = 2$.

1. Since $\sin\left(\frac{5x}{4}\right) \le 1$ and $\cos x \le 1$, their sum can equal $2$ **only** when both reach their maximum value $1$ simultaneously:

$$
\sin\left(\frac{5x}{4}\right) = 1 \quad \text{and} \quad \cos x = 1
$$

2. Apply the extreme-value formulas:
   - $\cos x = 1 \implies x = 2k\pi \implies x \in \{0, 2\pi, 4\pi, 6\pi, 8\pi, \dots\}$ (for $k \ge 0$).
   - $\sin\left(\frac{5x}{4}\right) = 1 \implies \frac{5x}{4} = (4m + 1)\frac{\pi}{2} \implies x = (4m + 1)\frac{2\pi}{5} \implies x \in \left\{\frac{2\pi}{5}, \frac{10\pi}{5} = 2\pi, \frac{18\pi}{5}, \dots\right\}$ (for $m \ge 0$).
3. The first common positive term is $2\pi$, and the common difference of the intersection is:

$$
\text{LCM}\left(2\pi, \frac{8\pi}{5}\right) = \frac{\text{LCM}(2\pi, 8\pi)}{\text{HCF}(1, 5)} = 8\pi
$$

4. Therefore, the general solution is:

$$
x = 2\pi + 8n\pi = 2(4n + 1)\pi, \quad \forall n \in I
$$

---

## Quick Formula Summary

| Concept | Formula | Condition / Domain |
|---|---|---|
| $\sin\theta = 0$ | $\theta = n\pi$ | $n \in I$ |
| $\cos\theta = 0$ | $\theta = (2n + 1)\frac{\pi}{2}$ | $n \in I$ |
| $\tan\theta = 0$ | $\theta = n\pi$ | $n \in I$ |
| $\sin\theta = \sin\alpha$ | $\theta = n\pi + (-1)^n \alpha$ | $n \in I$ |
| $\cos\theta = \cos\alpha$ | $\theta = 2n\pi \pm \alpha$ | $n \in I$ |
| $\tan\theta = \tan\alpha$ | $\theta = n\pi + \alpha$ | $n \in I$, $\alpha \neq (2k+1)\frac{\pi}{2}$ |
| $\sin^2\theta = \sin^2\alpha$ / $\cos^2\theta = \cos^2\alpha$ / $\tan^2\theta = \tan^2\alpha$ | $\theta = n\pi \pm \alpha$ | $n \in I$ ($\cos\alpha \neq 0$ for $\tan^2$) |
| $\sin\theta = 1$ / $\sin\theta = -1$ | $(4n + 1)\frac{\pi}{2}$ / $(4n - 1)\frac{\pi}{2}$ | $n \in I$ |
| $\cos\theta = 1$ / $\cos\theta = -1$ | $2n\pi$ / $(2n + 1)\pi$ | $n \in I$ |
| $\sin(n\pi + \theta)$ / $\cos(n\pi + \theta)$ | $(-1)^n \sin\theta$ / $(-1)^n \cos\theta$ | $n \in I$ |
| $\sin\left(\frac{n\pi}{2} + \theta\right)$ / $\cos\left(\frac{n\pi}{2} + \theta\right)$ | $(-1)^{\frac{n-1}{2}}\cos\theta$ / $(-1)^{\frac{n+1}{2}}\sin\theta$ | $n$ is an odd integer |

---

## Common Mistakes and JEE Traps

| Mistake (Wrong) | Why It Fails | Correct Approach (Right) |
|---|---|---|
| Including $2\pi$ in principal solutions (e.g., $\cos x = 1 \implies x = 0, 2\pi$) | Principal solutions are defined on $0 \le \theta < 2\pi$, so $2\pi$ is excluded. | Write only $x = 0$ as the principal solution for $\cos x = 1$. |
| Writing $\theta = n\pi \pm \frac{\pi}{6}$ for $\sin\theta = \frac{1}{2}$ | $\sin\theta$ is negative at $-\frac{\pi}{6}$, so $\pm$ introduces false roots. | Use $\theta = n\pi + (-1)^n \frac{\pi}{6}$ for $\sin\theta = \sin\alpha$, and reserve $n\pi \pm \alpha$ for squared equations. |
| Accepting $\cos x = 3$ from a quadratic like $(3\cos x - 1)(\cos x - 3) = 0$ | $\cos x$ and $\sin x$ can never exceed $1$ or go below $-1$. | Always check $-1 \le \sin x, \cos x \le 1$ and reject out-of-range roots. |
| Forgetting to divide by the coefficient of $\theta$ in $\cos 2\theta = \cos\alpha$ | Writing $2\theta = 2n\pi \pm \alpha$ and forgetting to divide $2n\pi$ by $2$ gives $2n\pi \pm \frac{\alpha}{2}$, missing half the roots. | Divide the entire equation by $2$: $\theta = n\pi \pm \frac{\alpha}{2}$. |

---

## Quick Check (Try It Yourself)

1. Find all principal solutions of $\cos x = -\frac{1}{2}$.

<details>
<summary>Show Answer & Explanation</summary>

Since $\cos x = -\frac{1}{2} < 0$, $x$ lies in Quadrant II or Quadrant III within $[0, 2\pi)$.

- In Quadrant II: $\cos\left(\pi - \frac{\pi}{3}\right) = \cos\frac{2\pi}{3} = -\frac{1}{2}$.
- In Quadrant III: $\cos\left(\pi + \frac{\pi}{3}\right) = \cos\frac{4\pi}{3} = -\frac{1}{2}$.

Therefore, the principal solutions are $x = \frac{2\pi}{3}$ and $x = \frac{4\pi}{3}$.

</details>

2. Find the general solution of $\sin^2 2\theta = \frac{3}{4}$.

<details>
<summary>Show Answer & Explanation</summary>

Rewrite $\frac{3}{4}$ as $\left(\frac{\sqrt{3}}{2}\right)^2 = \sin^2\frac{\pi}{3}$:

$$\sin^2 2\theta = \sin^2\frac{\pi}{3}$$

Applying $\sin^2 A = \sin^2 \alpha \implies A = n\pi \pm \alpha$:

$$2\theta = n\pi \pm \frac{\pi}{3}, \quad n \in I$$

Dividing by $2$:

$$\theta = \frac{n\pi}{2} \pm \frac{\pi}{6}, \quad n \in I$$

</details>

3. Simplify $\cos\left(\frac{5\pi}{2} + \theta\right)$ using the odd-$n$ derived formula.

<details>
<summary>Show Answer & Explanation</summary>

Here $n = 5$ is an odd integer. Using $\cos\left(\frac{n\pi}{2} + \theta\right) = (-1)^{\frac{n+1}{2}} \sin\theta$:

$$\cos\left(\frac{5\pi}{2} + \theta\right) = (-1)^{\frac{5+1}{2}} \sin\theta = (-1)^3 \sin\theta = -\sin\theta$$

</details>

