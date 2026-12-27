# Sum to Product and Product to Sum Transformations

## Introduction

When solving algebraic equations like $x^2 - 5x + 6 = 0$, your first instinct is to **factor** the expression into $(x - 2)(x - 3) = 0$ so you can set each factor to zero. Trigonometric equations work the exact same way except the terms are wrapped inside $\sin$ and $\cos$ functions of different angles, such as $\sin 7x + \sin 4x + \sin x = 0$ or $\cos\theta \cos 2\theta \cos 3\theta = \frac{1}{4}$.

![Graphs of sine and cosine over one full period from 0 to 2 pi](content/jee/mathematics/functions/assets/sine-cosine-period.webp)
*Figure: Periodicity of sin(x) and cos(x) over one full cycle [0, 2pi], which underpins general solutions of trigonometric equations.*

You cannot directly factor $\sin 7x + \sin x$ by pulling out $x$, because $\sin$ is not a linear function. Instead, **sum-to-product** and **product-to-sum** identities act as our algebraic bridge:

- **Sum-to-Product (Type 3):** Converts sums or differences of sines and cosines into **products** of sines and cosines, letting us factor an equation and apply the zero-product property ($A \cdot B = 0 \implies A = 0 \text{ or } B = 0$).
- **Product-to-Sum (Type 4):** Converts products of sines and cosines into **sums or differences**, allowing identical terms on both sides to cancel out or revealing hidden common factors.

### Prerequisites: General Solutions of Standard Equations

Before transforming equations, keep these standard general solutions ready (where $n \in I$, the set of integers):

| Standard Equation | General Solution ($n \in I$) |
| :--- | :--- |
| $\sin\theta = 0$ | $\theta = n\pi$ |
| $\cos\theta = 0$ | $\theta = (2n + 1)\frac{\pi}{2}$ |
| $\sin\theta = \sin\alpha$ | $\theta = n\pi + (-1)^n \alpha$ |
| $\cos\theta = \cos\alpha$ | $\theta = 2n\pi \pm \alpha$ |

### How to Choose Your Transformation

```mermaid
flowchart TD
    A["Trigonometric Equation"] --> B{"Is it a sum/difference of sin or cos?"}
    B -- Yes --> C["Pair terms with equal sum or difference of angles"]
    C --> D["Apply Sum-to-Product (Type 3)"]
    D --> E["Factor common trig term and set each factor to 0"]
    B -- No, it is a product --> F["Group 2 terms whose angle sum/difference matches another term"]
    F --> G["Apply Product-to-Sum (Type 4)"]
    G --> H["Cancel matching terms or simplify, then factor"]
```

---

## Sum-to-Product Transformations (Type 3)

![Geometric diagram illustrating sum-to-product identities for sine and cosine](assets/sum-to-product-identities.webp)
*Figure: Geometric visualization of the sum-to-product identities for sine and cosine.*

### Intuition and Formula Derivation

Why do sum-to-product formulas work? Every sum or difference of two sines (or two cosines) is secretly built from the angle-addition and angle-subtraction formulas.

Start with the standard addition and subtraction identities:

$$
\sin(A + B) = \sin A \cos B + \cos A \sin B
$$

$$
\sin(A - B) = \sin A \cos B - \cos A \sin B
$$

Adding these two equations cancels $\cos A \sin B$:

$$
\sin(A + B) + \sin(A - B) = 2\sin A \cos B
$$

Subtracting the second from the first cancels $\sin A \cos B$:

$$
\sin(A + B) - \sin(A - B) = 2\cos A \sin B
$$

Now let $C = A + B$ and $D = A - B$. Solving this pair of linear equations gives $A = \frac{C + D}{2}$ and $B = \frac{C - D}{2}$. Substituting these back yields the two sine sum-to-product identities:

$$
\sin C + \sin D = 2\sin\left(\frac{C + D}{2}\right)\cos\left(\frac{C - D}{2}\right)
$$

$$
\sin C - \sin D = 2\cos\left(\frac{C + D}{2}\right)\sin\left(\frac{C - D}{2}\right)
$$

Repeating the exact same process with $\cos(A \pm B) = \cos A \cos B \mp \sin A \sin B$ gives the two cosine sum-to-product identities:

$$
\cos C + \cos D = 2\cos\left(\frac{C + D}{2}\right)\cos\left(\frac{C - D}{2}\right)
$$

$$
\cos C - \cos D = -2\sin\left(\frac{C + D}{2}\right)\sin\left(\frac{C - D}{2}\right) = 2\sin\left(\frac{C + D}{2}\right)\sin\left(\frac{D - C}{2}\right)
$$

> **Key Pairing Rule:** When an equation has three or more terms, pair two terms whose **average** $\frac{C + D}{2}$ or **half-difference** $\frac{C - D}{2}$ matches the angle of a remaining term!

---

### Example 1: Factoring a Mixed Sine–Cosine Equation

Solve: $\cos 3x + \sin 2x - \sin 4x = 0$.

**Idea / Strategy:** Notice that the average of the angles $2x$ and $4x$ is $\frac{2x + 4x}{2} = 3x$, which matches the $\cos 3x$ term. Apply the $\sin C - \sin D$ formula to $\sin 2x - \sin 4x$ so that $\cos 3x$ becomes a common factor.

**Step 1:** Group the sine terms and apply $\sin C - \sin D = 2\cos\left(\frac{C+D}{2}\right)\sin\left(\frac{C-D}{2}\right)$:

$$
\sin 2x - \sin 4x = 2\cos\left(\frac{2x + 4x}{2}\right)\sin\left(\frac{2x - 4x}{2}\right) = 2\cos 3x \sin(-x) = -2\sin x \cos 3x
$$

**Step 2:** Substitute this back into the equation and factor out $\cos 3x$:

$$
\cos 3x - 2\sin x \cos 3x = 0
$$

$$
\cos 3x (1 - 2\sin x) = 0
$$

**Step 3:** Set each factor to zero:

- **Case 1:** $\cos 3x = 0 = \cos\frac{\pi}{2}$

$$
3x = 2n\pi \pm \frac{\pi}{2} \implies x = \frac{2n\pi}{3} \pm \frac{\pi}{6}, \quad n \in I
$$

- **Case 2:** $1 - 2\sin x = 0 \implies \sin x = \frac{1}{2} = \sin\frac{\pi}{6}$

$$
x = m\pi + (-1)^m \frac{\pi}{6}, \quad m \in I
$$

**Final Answer:** $x = \frac{2n\pi}{3} \pm \frac{\pi}{6}$ or $x = m\pi + (-1)^m \frac{\pi}{6}$, where $n, m \in I$.

---

### Example 2: Balancing Sums on Both Sides

Find the general solution of $\sin x + \sin 5x = \sin 2x + \sin 4x$.

**Idea / Strategy:** Both sides have the exact same angle sum ($x + 5x = 6x$ and $2x + 4x = 6x$). Applying $\sin C + \sin D$ to each side separately will produce a common $\sin 3x$ factor.

**Step 1:** Apply $\sin C + \sin D = 2\sin\left(\frac{C+D}{2}\right)\cos\left(\frac{C-D}{2}\right)$ on both sides:

$$
2\sin\left(\frac{x + 5x}{2}\right)\cos\left(\frac{5x - x}{2}\right) = 2\sin\left(\frac{2x + 4x}{2}\right)\cos\left(\frac{4x - 2x}{2}\right)
$$

$$
2\sin 3x \cos 2x = 2\sin 3x \cos x
$$

**Step 2:** Bring all terms to one side and factor:

$$
2\sin 3x (\cos 2x - \cos x) = 0
$$

Thus either $\sin 3x = 0$ or $\cos 2x = \cos x$.

**Step 3:** Solve each case:

- **Case 1:** $\sin 3x = 0 \implies 3x = n\pi \implies x = \frac{n\pi}{3}$, $n \in I$.
- **Case 2:** $\cos 2x = \cos x \implies 2x = 2n\pi \pm x$, $n \in I$.
  - Taking the $+$ sign: $x = 2n\pi$.
  - Taking the $-$ sign: $3x = 2n\pi \implies x = \frac{2n\pi}{3}$.

**Step 4 (Merging Solutions):** Notice that $2n\pi = \frac{6n\pi}{3}$ and $\frac{2n\pi}{3}$ are both already included in $x = \frac{n\pi}{3}$ (as multiples of $6$ and even multiples of $n$).

**Final Answer:** $x = \frac{n\pi}{3}$, $n \in I$.

---

### Example 3: Grouping Four Cosine Terms by Symmetry

Solve: $\cos\theta + \cos 3\theta + \cos 5\theta + \cos 7\theta = 0$.

**Idea / Strategy:** Look for two pairs of angles with the same sum: $\theta + 7\theta = 8\theta$ and $3\theta + 5\theta = 8\theta$. Pairing them will generate a common factor of $\cos 4\theta$.

**Step 1:** Rearrange and group the outermost and innermost terms:

$$
(\cos\theta + \cos 7\theta) + (\cos 3\theta + \cos 5\theta) = 0
$$

**Step 2:** Apply $\cos C + \cos D = 2\cos\left(\frac{C+D}{2}\right)\cos\left(\frac{C-D}{2}\right)$ to each pair:

$$
2\cos 4\theta \cos 3\theta + 2\cos 4\theta \cos\theta = 0
$$

**Step 3:** Factor out $2\cos 4\theta$, then apply $\cos C + \cos D$ again to $\cos 3\theta + \cos\theta$:

$$
2\cos 4\theta (\cos 3\theta + \cos\theta) = 0
$$

$$
2\cos 4\theta (2\cos 2\theta \cos\theta) = 0 \implies 4\cos\theta \cos 2\theta \cos 4\theta = 0
$$

**Step 4:** Set each factor to zero:

- $\cos\theta = 0 \implies \theta = (2n_1 + 1)\frac{\pi}{2}$, $n_1 \in I$
- $\cos 2\theta = 0 \implies 2\theta = (2n_2 + 1)\frac{\pi}{2} \implies \theta = (2n_2 + 1)\frac{\pi}{4}$, $n_2 \in I$
- $\cos 4\theta = 0 \implies 4\theta = (2n_3 + 1)\frac{\pi}{2} \implies \theta = (2n_3 + 1)\frac{\pi}{8}$, $n_3 \in I$

**Final Answer:** $\theta = (2n_1 + 1)\frac{\pi}{2}$, $(2n_2 + 1)\frac{\pi}{4}$, or $(2n_3 + 1)\frac{\pi}{8}$, where $n_1, n_2, n_3 \in I$.

---

### Example 4: Counting Solutions in $[0, \pi]$

Find the number of values of $\theta$ in the interval $[0, \pi]$ satisfying the equation $\sin\theta + \sin 5\theta = \sin 3\theta$.

**Idea / Strategy:** The average of $\theta$ and $5\theta$ is $3\theta$, which matches the right-hand side. Transform $\sin\theta + \sin 5\theta$ into a product, bring $\sin 3\theta$ to the left, and factor.

**Step 1:** Apply $\sin C + \sin D$ on the left-hand side:

$$
2\sin 3\theta \cos 2\theta = \sin 3\theta
$$

$$
2\sin 3\theta \cos 2\theta - \sin 3\theta = 0
$$

$$
\sin 3\theta (2\cos 2\theta - 1) = 0
$$

**Step 2:** Solve each factor and list particular solutions in $[0, \pi]$:

- **Case 1:** $\sin 3\theta = 0 \implies 3\theta = k\pi \implies \theta = \frac{k\pi}{3}$, $k \in I$.
  - For $k = 0, 1, 2, 3$: $\theta = 0, \frac{\pi}{3}, \frac{2\pi}{3}, \pi$.
- **Case 2:** $2\cos 2\theta - 1 = 0 \implies \cos 2\theta = \frac{1}{2} = \cos\frac{\pi}{3}$.
  - $2\theta = 2n\pi \pm \frac{\pi}{3} \implies \theta = n\pi \pm \frac{\pi}{6}$, $n \in I$.
  - For $n = 0$ ($+$ sign): $\theta = \frac{\pi}{6}$.
  - For $n = 1$ ($-$ sign): $\theta = \pi - \frac{\pi}{6} = \frac{5\pi}{6}$.

**Step 3:** Check for duplicates and verify all values lie in $[0, \pi]$:

$$
\theta \in \left\{0, \frac{\pi}{6}, \frac{\pi}{3}, \frac{2\pi}{3}, \frac{5\pi}{6}, \pi\right\}
$$

All $6$ values are distinct.

**Final Answer:** There are **$6$** values of $\theta$ in $[0, \pi]$.

---

### Example 5: Three-Term Sine Sum in $[0, \frac{\pi}{2}]$

If $x \in \left[0, \frac{\pi}{2}\right]$, find the number of solutions of the equation $\sin 7x + \sin 4x + \sin x = 0$.

**Idea / Strategy:** Pair the extreme angles $7x$ and $x$ because their average is $\frac{7x + x}{2} = 4x$, matching the middle term $\sin 4x$.

**Step 1:** Group $\sin 7x + \sin x$ and apply $\sin C + \sin D$:

$$
(\sin 7x + \sin x) + \sin 4x = 0
$$

$$
2\sin 4x \cos 3x + \sin 4x = 0
$$

$$
\sin 4x (2\cos 3x + 1) = 0
$$

**Step 2:** Solve each factor for $x \in \left[0, \frac{\pi}{2}\right]$:

- **Case 1:** $\sin 4x = 0 \implies 4x = n\pi \implies x = \frac{n\pi}{4}$, $n \in I$.
  - In $\left[0, \frac{\pi}{2}\right]$ ($n = 0, 1, 2$): $x = 0, \frac{\pi}{4}, \frac{\pi}{2}$.
- **Case 2:** $2\cos 3x + 1 = 0 \implies \cos 3x = -\frac{1}{2} = \cos\frac{2\pi}{3}$.
  - $3x = 2n\pi \pm \frac{2\pi}{3} \implies x = \frac{2n\pi}{3} \pm \frac{2\pi}{9}$, $n \in I$.
  - For $n = 0$ ($+$ sign): $x = \frac{2\pi}{9}$.
  - For $n = 1$ ($-$ sign): $x = \frac{2\pi}{3} - \frac{2\pi}{9} = \frac{4\pi}{9}$.
  - (The next value $\frac{2\pi}{3} + \frac{2\pi}{9} = \frac{8\pi}{9} > \frac{\pi}{2}$, so it lies outside the interval.)

**Step 3:** List all distinct solutions in $\left[0, \frac{\pi}{2}\right]$:

$$
x = 0, \frac{2\pi}{9}, \frac{\pi}{4}, \frac{4\pi}{9}, \frac{\pi}{2}
$$

**Final Answer:** There are **$5$** solutions in $\left[0, \frac{\pi}{2}\right]$.

---

## Product-to-Sum Transformations (Type 4)

### Intuition and Formula Derivation

Sometimes an equation already appears as a product of sines and cosines, such as $\sin 5x \cos 3x = \sin 6x \cos 2x$ or $\cos\theta \cos 2\theta \cos 3\theta = \frac{1}{4}$. You cannot factor it further in product form instead, you **expand the product into a sum or difference** so that identical terms cancel or combine.

From the addition and subtraction identities:

1. Adding $\sin(A + B)$ and $\sin(A - B)$ gives:

$$
2\sin A \cos B = \sin(A + B) + \sin(A - B)
$$

2. Subtracting $\sin(A - B)$ from $\sin(A + B)$ gives:

$$
2\cos A \sin B = \sin(A + B) - \sin(A - B)
$$

3. Adding $\cos(A + B)$ and $\cos(A - B)$ gives:

$$
2\cos A \cos B = \cos(A + B) + \cos(A - B)
$$

4. Subtracting $\cos(A + B)$ from $\cos(A - B)$ gives:

$$
2\sin A \sin B = \cos(A - B) - \cos(A + B)
$$

> **Watch the Order in $2\sin A \sin B$:** It is $\cos(A - B) - \cos(A + B)$ difference angle first, sum angle second! Reversing this flips the sign of the entire expression.

---

### Example 6: Equating Two Sine–Cosine Products

Solve: $\sin 5x \cos 3x = \sin 6x \cos 2x$.

**Idea / Strategy:** Both sides have the form $\sin A \cos B$, and the sum of the angles is $8x$ on both sides ($5x + 3x = 8x$ and $6x + 2x = 8x$). Multiply by $2$ and apply $2\sin A \cos B = \sin(A+B) + \sin(A-B)$ so $\sin 8x$ cancels!

**Step 1:** Multiply both sides by $2$ and convert each product to a sum:

$$
2\sin 5x \cos 3x = 2\sin 6x \cos 2x
$$

$$
\sin(5x + 3x) + \sin(5x - 3x) = \sin(6x + 2x) + \sin(6x - 2x)
$$

$$
\sin 8x + \sin 2x = \sin 8x + \sin 4x
$$

**Step 2:** Cancel $\sin 8x$ from both sides, then use $\sin 4x = 2\sin 2x \cos 2x$:

$$
\sin 4x - \sin 2x = 0
$$

$$
2\sin 2x \cos 2x - \sin 2x = 0
$$

$$
\sin 2x (2\cos 2x - 1) = 0
$$

**Step 3:** Set each factor to zero:

- **Case 1:** $\sin 2x = 0 = \sin 0 \implies 2x = n\pi + (-1)^n \cdot 0 \implies x = \frac{n\pi}{2}$, $n \in I$.
- **Case 2:** $2\cos 2x - 1 = 0 \implies \cos 2x = \frac{1}{2} = \cos\frac{\pi}{3}$.

$$
2x = 2m\pi \pm \frac{\pi}{3} \implies x = m\pi \pm \frac{\pi}{6}, \quad m \in I
$$

**Final Answer:** $x = \frac{n\pi}{2}$ or $x = m\pi \pm \frac{\pi}{6}$, where $n, m \in I$.

---

### Example 7: Matching Common Difference Terms in Cosine Products

Find the conditions under which $\cos 4x \cos 8x - \cos 5x \cos 9x = 0$.

**Idea / Strategy:** Notice the angle differences: $8x - 4x = 4x$ and $9x - 5x = 4x$. Multiplying by $2$ and using $2\cos A \cos B = \cos(A+B) + \cos(A-B)$ will produce a common $\cos 4x$ term that cancels out.

**Step 1:** Rewrite the equation and multiply by $2$:

$$
2\cos 4x \cos 8x = 2\cos 5x \cos 9x
$$

**Step 2:** Apply $2\cos A \cos B = \cos(A+B) + \cos(A-B)$ to both sides:

$$
\cos 12x + \cos 4x = \cos 14x + \cos 4x
$$

**Step 3:** Cancel $\cos 4x$:

$$
\cos 14x = \cos 12x
$$

**Step 4:** Apply the general solution $\cos\theta = \cos\alpha \implies \theta = 2n\pi \pm \alpha$:

$$
14x = 2n\pi \pm 12x, \quad n \in I
$$

- Taking the $-$ sign: $2x = 2n\pi \implies x = n\pi$ (which implies $\sin x = 0$).
- Taking the $+$ sign: $26x = 2n\pi \implies x = \frac{n\pi}{13}$ (which implies $\sin 13x = 0$).

**Final Answer:** The equation holds whenever $\cos 12x = \cos 14x$, which is equivalent to $\sin x = 0$ or $\sin 13x = 0$ ($x = n\pi$ or $x = \frac{n\pi}{13}$, $n \in I$).

---

### Example 8: Triple Cosine Product Equation in $[0, \pi]$

Solve: $\cos\theta \cos 2\theta \cos 3\theta = \frac{1}{4}$, where $0 \le \theta \le \pi$.

**Idea / Strategy:** Pair $\cos\theta$ and $\cos 3\theta$ first because their difference is $2\theta$, which matches the remaining $\cos 2\theta$ factor.

**Step 1:** Group $2\cos\theta \cos 3\theta$ and convert to a sum:

$$
\frac{1}{2}(2\cos\theta \cos 3\theta)\cos 2\theta = \frac{1}{4}
$$

$$
(\cos 2\theta + \cos 4\theta)\cos 2\theta = \frac{1}{2}
$$

**Step 2:** Multiply through by $2$ and use $2\cos^2 2\theta = 1 + \cos 4\theta$:

$$
\frac{1}{2}\left(2\cos^2 2\theta + 2\cos 4\theta \cos 2\theta\right) = \frac{1}{2}
$$

$$
1 + \cos 4\theta + 2\cos 4\theta \cos 2\theta = 1
$$

**Step 3:** Subtract $1$ from both sides and factor out $\cos 4\theta$:

$$
\cos 4\theta (1 + 2\cos 2\theta) = 0
$$

**Step 4:** Solve each factor within $0 \le \theta \le \pi$:

- **Case 1:** $\cos 4\theta = 0 = \cos\frac{\pi}{2} \implies 4\theta = \left(n + \frac{1}{2}\right)\pi \implies \theta = \frac{(2n + 1)\pi}{8}$, $n \in I$.
  - For $n = 0, 1, 2, 3$: $\theta = \frac{\pi}{8}, \frac{3\pi}{8}, \frac{5\pi}{8}, \frac{7\pi}{8}$.
- **Case 2:** $1 + 2\cos 2\theta = 0 \implies \cos 2\theta = -\frac{1}{2} = \cos\left(\pi - \frac{\pi}{3}\right) = \cos\frac{2\pi}{3}$.
  - $2\theta = 2k\pi \pm \frac{2\pi}{3} \implies \theta = k\pi \pm \frac{\pi}{3}$, $k \in I$.
  - For $k = 0$ ($+$ sign): $\theta = \frac{\pi}{3}$.
  - For $k = 1$ ($-$ sign): $\theta = \pi - \frac{\pi}{3} = \frac{2\pi}{3}$.

**Final Answer:** $\theta = \frac{\pi}{8}, \frac{\pi}{3}, \frac{3\pi}{8}, \frac{5\pi}{8}, \frac{2\pi}{3}, \frac{7\pi}{8}$.

---

### Example 9: Triple Sine Product Equation in $[0, \pi]$

Find the number of real solutions of $\sin 3\theta = 4\sin\theta \sin 2\theta \sin 4\theta$ in $0 \le \theta \le \pi$.

**Idea / Strategy:** Expand $\sin 3\theta = 3\sin\theta - 4\sin^3\theta$ on the left and apply $2\sin A \sin B = \cos(A - B) - \cos(A + B)$ to $\sin 2\theta \sin 4\theta$ on the right. Both sides now share a factor of $\sin\theta$.

**Step 1:** Rewrite the equation using $\sin 3\theta = 3\sin\theta - 4\sin^3\theta$ and $2\sin 2\theta \sin 4\theta = \cos 2\theta - \cos 6\theta$:

$$
3\sin\theta - 4\sin^3\theta = (2\sin\theta)(2\sin 2\theta \sin 4\theta)
$$

$$
\sin\theta (3 - 4\sin^2\theta) = 2\sin\theta (\cos 2\theta - \cos 6\theta)
$$

**Step 2:** Consider the two cases:

- **Case 1:** $\sin\theta = 0 \implies \theta = n\pi$.
  - In $[0, \pi]$: $\theta = 0, \pi$ ($2$ solutions).
- **Case 2:** $3 - 4\sin^2\theta = 2(\cos 2\theta - \cos 6\theta)$.
  - Substitute $2\sin^2\theta = 1 - \cos 2\theta$:

$$
3 - 2(1 - \cos 2\theta) = 2\cos 2\theta - 2\cos 6\theta
$$

$$
1 + 2\cos 2\theta = 2\cos 2\theta - 2\cos 6\theta
$$

$$
1 = -2\cos 6\theta \implies \cos 6\theta = -\frac{1}{2} = \cos\frac{2\pi}{3}
$$

**Step 3:** Solve $\cos 6\theta = \cos\frac{2\pi}{3}$ for $\theta \in [0, \pi]$:

$$
6\theta = 2n\pi \pm \frac{2\pi}{3} \implies \theta = \frac{n\pi}{3} \pm \frac{\pi}{9}, \quad n \in I
$$

Listing all values in $[0, \pi]$:
- $n = 0$ ($+$): $\frac{\pi}{9}$
- $n = 1$ ($\pm$): $\frac{\pi}{3} - \frac{\pi}{9} = \frac{2\pi}{9}$ and $\frac{\pi}{3} + \frac{\pi}{9} = \frac{4\pi}{9}$
- $n = 2$ ($\pm$): $\frac{2\pi}{3} - \frac{\pi}{9} = \frac{5\pi}{9}$ and $\frac{2\pi}{3} + \frac{\pi}{9} = \frac{7\pi}{9}$
- $n = 3$ ($-$): $\pi - \frac{\pi}{9} = \frac{8\pi}{9}$

That gives $6$ solutions from Case 2, plus $2$ solutions ($0, \pi$) from Case 1.

**Final Answer:** There are **$8$** real solutions in $[0, \pi]$.

---

## Quick Formula Summary

| Concept | Formula | Condition / Domain |
| :--- | :--- | :--- |
| Sum of sines | $\sin C + \sin D = 2\sin\left(\frac{C+D}{2}\right)\cos\left(\frac{C-D}{2}\right)$ | Valid for all $C, D \in \mathbb{R}$ |
| Difference of sines | $\sin C - \sin D = 2\cos\left(\frac{C+D}{2}\right)\sin\left(\frac{C-D}{2}\right)$ | Valid for all $C, D \in \mathbb{R}$ |
| Sum of cosines | $\cos C + \cos D = 2\cos\left(\frac{C+D}{2}\right)\cos\left(\frac{C-D}{2}\right)$ | Valid for all $C, D \in \mathbb{R}$ |
| Difference of cosines | $\cos C - \cos D = -2\sin\left(\frac{C+D}{2}\right)\sin\left(\frac{C-D}{2}\right)$ | Valid for all $C, D \in \mathbb{R}$ |
| Product: $\sin A \cos B$ | $2\sin A \cos B = \sin(A+B) + \sin(A-B)$ | Valid for all $A, B \in \mathbb{R}$ |
| Product: $\cos A \sin B$ | $2\cos A \sin B = \sin(A+B) - \sin(A-B)$ | Valid for all $A, B \in \mathbb{R}$ |
| Product: $\cos A \cos B$ | $2\cos A \cos B = \cos(A+B) + \cos(A-B)$ | Valid for all $A, B \in \mathbb{R}$ |
| Product: $\sin A \sin B$ | $2\sin A \sin B = \cos(A-B) - \cos(A+B)$ | Difference first, sum second |

---

## Common Mistakes and JEE Traps

1. **Cancelling a Common Trigonometric Factor Instead of Factoring It**
   - **Wrong:** In $\sin 3\theta (2\cos 2\theta - 1) = 0$ or $2\sin 3x \cos 2x = 2\sin 3x \cos x$, dividing both sides by $\sin 3\theta$ or $\sin 3x$ leaves only $\cos 2\theta = \frac{1}{2}$ or $\cos 2x = \cos x$.
   - **Right:** Never divide by a variable expression! Always bring all terms to one side and factor, because $\sin 3\theta = 0$ (or $\sin 3x = 0$) contributes valid roots that would otherwise be lost.

2. **Sign Error in $\cos C - \cos D$ and $2\sin A \sin B$**
   - **Wrong:** Writing $\cos C - \cos D = 2\sin\left(\frac{C+D}{2}\right)\sin\left(\frac{C-D}{2}\right)$ or $2\sin A \sin B = \cos(A+B) - \cos(A-B)$.
   - **Right:** Both formulas carry a minus sign / reversed difference: $\cos C - \cos D = -2\sin\left(\frac{C+D}{2}\right)\sin\left(\frac{C-D}{2}\right)$ and $2\sin A \sin B = \cos(A-B) - \cos(A+B)$.

3. **Forgetting to Check Interval Endpoints and Duplicate Roots**
   - **Wrong:** Writing the general solution correctly (e.g., $\theta = \frac{k\pi}{3}$ and $\theta = n\pi \pm \frac{\pi}{6}$) and then miscounting how many values fall inside $[0, \pi]$ or double-counting overlapping roots.
   - **Right:** Explicitly list every value in the given interval, check both endpoints ($0$ and $\pi$), and verify that no root appears twice across different branches.

---

## Quick Check (Try It Yourself)

### Question 1
Find the general solution of $\sin 2x + \sin 4x = 0$.

<details>
<summary>Show Answer & Explanation</summary>

Apply $\sin C + \sin D = 2\sin\left(\frac{C+D}{2}\right)\cos\left(\frac{C-D}{2}\right)$:

$$
2\sin 3x \cos x = 0
$$

- Either $\sin 3x = 0 \implies 3x = n\pi \implies x = \frac{n\pi}{3}$, $n \in I$.
- Or $\cos x = 0 \implies x = (2m + 1)\frac{\pi}{2}$, $m \in I$.

**Answer:** $x = \frac{n\pi}{3}$ or $x = (2m + 1)\frac{\pi}{2}$, where $n, m \in I$.

</details>

### Question 2
Find the number of solutions of $\cos x + \cos 3x + \cos 5x = 0$ in $[0, \pi]$.

<details>
<summary>Show Answer & Explanation</summary>

Group $\cos x + \cos 5x$:

$$
2\cos 3x \cos 2x + \cos 3x = 0 \implies \cos 3x (2\cos 2x + 1) = 0
$$

- **Case 1:** $\cos 3x = 0 \implies x = (2n + 1)\frac{\pi}{6}$. In $[0, \pi]$: $\frac{\pi}{6}, \frac{\pi}{2}, \frac{5\pi}{6}$ ($3$ solutions).
- **Case 2:** $\cos 2x = -\frac{1}{2} \implies 2x = 2m\pi \pm \frac{2\pi}{3} \implies x = m\pi \pm \frac{\pi}{3}$. In $[0, \pi]$: $\frac{\pi}{3}, \frac{2\pi}{3}$ ($2$ solutions).

All $5$ values are distinct.

**Answer:** **$5$** solutions.

</details>

### Question 3
Solve $\sin 4x \cos 2x = \sin 5x \cos x$ for $x \in \mathbb{R}$.

<details>
<summary>Show Answer & Explanation</summary>

Multiply both sides by $2$ and apply $2\sin A \cos B = \sin(A+B) + \sin(A-B)$:

$$
\sin 6x + \sin 2x = \sin 6x + \sin 4x
$$

Cancel $\sin 6x$:

$$
\sin 4x - \sin 2x = 0 \implies 2\sin 2x \cos 2x - \sin 2x = 0 \implies \sin 2x (2\cos 2x - 1) = 0
$$

- $\sin 2x = 0 \implies x = \frac{n\pi}{2}$, $n \in I$.
- $\cos 2x = \frac{1}{2} \implies 2x = 2m\pi \pm \frac{\pi}{3} \implies x = m\pi \pm \frac{\pi}{6}$, $m \in I$.

**Answer:** $x = \frac{n\pi}{2}$ or $x = m\pi \pm \frac{\pi}{6}$, where $n, m \in I$.

</details>

