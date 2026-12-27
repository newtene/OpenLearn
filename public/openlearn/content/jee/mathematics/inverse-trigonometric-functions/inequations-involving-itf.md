# Inequations Involving Inverse Trigonometric Functions

## Introduction

Solving an equation with inverse trigonometric functions (I.T.F.) gives you specific isolated values of $x$, whereas solving an **inequation** gives you an entire interval of valid values. In JEE Main and Advanced, inequalities involving $\sin^{-1} x$, $\cos^{-1} x$, $\tan^{-1} x$, and $\cot^{-1} x$ appear frequently often combined with quadratics, greatest integer functions $[\cdot]$, or $\sin^{-1}(\sin \theta)$ simplifications.

**Intuition / Analogy:** Think of an inverse trigonometric function as a one-way escalator between numbers and angles:
- Some escalators ($\sin^{-1} x$ and $\tan^{-1} x$) go **uphill**: a larger input always gives a larger angle, so applying or removing the function **preserves** the inequality sign.
- Other escalators ($\cos^{-1} x$ and $\cot^{-1} x$) go **downhill**: a larger input always gives a smaller angle, so applying or removing the function **flips** the inequality sign.

Before we start, make sure you are comfortable with the principal **domains and ranges** of the inverse trigonometric functions:

| Function | Domain | Principal Range | Behavior |
| :--- | :--- | :--- | :--- |
| $\sin^{-1} x$ | $[-1, 1]$ | $\left[-\frac{\pi}{2}, \frac{\pi}{2}\right]$ | Strictly increasing |
| $\cos^{-1} x$ | $[-1, 1]$ | $[0, \pi]$ | Strictly decreasing |
| $\tan^{-1} x$ | $\mathbb{R}$ | $\left(-\frac{\pi}{2}, \frac{\pi}{2}\right)$ | Strictly increasing |
| $\cot^{-1} x$ | $\mathbb{R}$ | $(0, \pi)$ | Strictly decreasing |

---

## Monotonicity of $\sin^{-1} x$ and $\cos^{-1} x$ (When $|x| < 1, |y| < 1$)

![Graphs of y = arcsin(x) and y = arccos(x) on the interval -1 to 1 with y-axis in units of pi](assets/arcsin-arccos-pi-axis.webp)
*Figure: On [-1, 1], arcsin(x) is strictly increasing from -pi/2 to pi/2 while arccos(x) is strictly decreasing from pi to 0, explaining why inequalities preserve direction for sin^-1 and flip for cos^-1.*

### Rule and Intuition

For any $x, y$ with $|x| < 1$ and $|y| < 1$ (and extending to the domain endpoints $[-1, 1]$):

$$
x > y \iff \sin^{-1} x > \sin^{-1} y \iff \cos^{-1} x < \cos^{-1} y
$$

**Why does this work? (Step-by-step derivation):**
1. Let $\alpha = \sin^{-1} x$ and $\beta = \sin^{-1} y$, so $\alpha, \beta \in \left(-\frac{\pi}{2}, \frac{\pi}{2}\right)$ with $\sin \alpha = x$ and $\sin \beta = y$. On the interval $\left[-\frac{\pi}{2}, \frac{\pi}{2}\right]$, $\sin \theta$ is strictly increasing, so $\sin \alpha > \sin \beta \iff \alpha > \beta$, i.e., $x > y \iff \sin^{-1} x > \sin^{-1} y$.
2. For $\cos^{-1}$, we know the identity $\sin^{-1} x + \cos^{-1} x = \frac{\pi}{2}$ for all $x \in [-1, 1]$. Therefore:

$$
\cos^{-1} x = \frac{\pi}{2} - \sin^{-1} x
$$

Since $\sin^{-1} x > \sin^{-1} y$, multiplying by $-1$ reverses the inequality:

$$
-\sin^{-1} x < -\sin^{-1} y \implies \frac{\pi}{2} - \sin^{-1} x < \frac{\pi}{2} - \sin^{-1} y \implies \cos^{-1} x < \cos^{-1} y
$$

Always check the **domain** $|x| \le 1$ whenever $\sin^{-1} x$ or $\cos^{-1} x$ appears in an inequality!

### Example 1: Solving an Inequality Using $\sin^{-1}(\sin \theta)$ Reduction

Solve the inequality:

$$
\pi - \sin^{-1}\left(\sin\left(\frac{2x^2 + 3}{x^2 + 1}\right)\right) \le 3
$$

**(A)** $[1, 2]$ $\quad$ **(B)** $(2, 3]$ $\quad$ **(C)** $\mathbb{R}^+$ $\quad$ **(D)** $\mathbb{R}$

**Idea / Strategy:** First find the range of the inner angle $\theta = \frac{2x^2 + 3}{x^2 + 1}$ so we can simplify $\sin^{-1}(\sin \theta)$ into a plain algebraic expression before solving the inequality.

**Step 1: Bound the inner expression $\frac{2x^2 + 3}{x^2 + 1}$.**
Rewrite the numerator in terms of $x^2 + 1$:

$$
\frac{2x^2 + 3}{x^2 + 1} = \frac{2(x^2 + 1) + 1}{x^2 + 1} = 2 + \frac{1}{x^2 + 1}
$$

For all $x \in \mathbb{R}$, we have $x^2 \ge 0$, so $x^2 + 1 \ge 1$. Taking reciprocals gives:

$$
0 < \frac{1}{x^2 + 1} \le 1
$$

Adding $2$ to all parts:

$$
2 < 2 + \frac{1}{x^2 + 1} \le 3 \implies 2 < \frac{2x^2 + 3}{x^2 + 1} \le 3
$$

**Step 2: Simplify $\sin^{-1}\left(\sin\left(\frac{2x^2 + 3}{x^2 + 1}\right)\right)$.**
Let $\theta = \frac{2x^2 + 3}{x^2 + 1}$. Since $\frac{\pi}{2} \approx 1.57 < 2$ and $3 < \pi \approx 3.14$, we have $\theta \in \left(\frac{\pi}{2}, \pi\right)$.
This means $\pi - \theta \in \left(0, \frac{\pi}{2}\right) \subset \left[-\frac{\pi}{2}, \frac{\pi}{2}\right]$.
Using $\sin(\pi - \theta) = \sin \theta$, we obtain:

$$
\sin^{-1}(\sin \theta) = \sin^{-1}(\sin(\pi - \theta)) = \pi - \theta = \pi - \frac{2x^2 + 3}{x^2 + 1}
$$

**Step 3: Substitute back and solve the inequality.**

$$
\pi - \left(\pi - \frac{2x^2 + 3}{x^2 + 1}\right) \le 3 \implies \frac{2x^2 + 3}{x^2 + 1} \le 3
$$

Since $x^2 + 1 > 0$ for every real $x$, multiplying both sides by $x^2 + 1$ preserves the inequality:

$$
2x^2 + 3 \le 3x^2 + 3 \implies x^2 \ge 0
$$

This is true for all $x \in \mathbb{R}$. Hence, the correct option is **(D) $\mathbb{R}$**.

---

### Example 2: Quadratic Inequality Involving $\sin^{-1}(\sin 5)$

Find the complete solution set of:

$$
\sin^{-1}(\sin 5) > x^2 - 4x
$$

**Idea / Strategy:** $\sin^{-1}(\sin 5)$ is a constant, not $5$, because $5$ radians lies outside $\left[-\frac{\pi}{2}, \frac{\pi}{2}\right]$. Shift $5$ by a multiple of $2\pi$ to bring it into the principal range, then solve the resulting quadratic inequality.

**Step 1: Evaluate $\sin^{-1}(\sin 5)$.**
Note that $\frac{\pi}{2} \approx 1.57$ and $2\pi \approx 6.283$, so $5 - 2\pi \approx -1.283 \in \left[-\frac{\pi}{2}, \frac{\pi}{2}\right]$.
Since $\sin(5 - 2\pi) = \sin 5$, we have:

$$
\sin^{-1}(\sin 5) = \sin^{-1}(\sin(5 - 2\pi)) = 5 - 2\pi
$$

**Step 2: Form the quadratic inequality.**
Substitute $5 - 2\pi$ into the given inequality:

$$
5 - 2\pi > x^2 - 4x \implies x^2 - 4x + (2\pi - 5) < 0
$$

**Step 3: Find the roots and write the solution interval.**
Using the quadratic formula on $x^2 - 4x + (2\pi - 5) = 0$:

$$
x = \frac{4 \pm \sqrt{16 - 4(2\pi - 5)}}{2} = \frac{4 \pm \sqrt{36 - 8\pi}}{2} = 2 \pm \sqrt{9 - 2\pi}
$$

Since $2\pi \approx 6.283 < 9$, we have $9 - 2\pi > 0$, so both roots are real and distinct. Because the coefficient of $x^2$ is positive, the quadratic expression is negative strictly between its roots:

$$
2 - \sqrt{9 - 2\pi} < x < 2 + \sqrt{9 - 2\pi}
$$

Therefore, the complete solution set is $x \in \left(2 - \sqrt{9 - 2\pi},\, 2 + \sqrt{9 - 2\pi}\right)$.

---

## Monotonicity of $\tan^{-1} x$ and $\cot^{-1} x$ (For $x, y \in \mathbb{R}$)

![Graphs of arctan(x) and arccot(x) showing monotonicity](assets/arctan-arccot.webp)
*Figure: arctan(x) is strictly increasing while arccot(x) is strictly decreasing over all real numbers.*

### Rule and Intuition

Unlike $\sin^{-1} x$ and $\cos^{-1} x$, both $\tan^{-1} x$ and $\cot^{-1} x$ are defined for **all real numbers** $x \in \mathbb{R}$:

- **$\tan^{-1} x$ is strictly increasing on $\mathbb{R}$:**

$$
x > y \iff \tan^{-1} x > \tan^{-1} y
$$

- **$\cot^{-1} x$ is strictly decreasing on $\mathbb{R}$:**

$$
x > y \iff \cot^{-1} x < \cot^{-1} y
$$

**Why does $\cot^{-1} x$ flip the inequality? (Step-by-step derivation):**
Using the identity $\tan^{-1} x + \cot^{-1} x = \frac{\pi}{2}$ for all $x \in \mathbb{R}$:

$$
\cot^{-1} x = \frac{\pi}{2} - \tan^{-1} x
$$

If $x > y$, then $\tan^{-1} x > \tan^{-1} y$, so multiplying by $-1$ reverses the inequality:

$$
-\tan^{-1} x < -\tan^{-1} y \implies \frac{\pi}{2} - \tan^{-1} x < \frac{\pi}{2} - \tan^{-1} y \implies \cot^{-1} x < \cot^{-1} y
$$

Equivalently, when you take $\cot$ on both sides of an inequality whose angles lie in $(0, \pi)$, the inequality sign **flips**.

### Example 3: Natural Number Bound Using $\cot^{-1}$ Monotonicity

If $\cot^{-1}\left(\frac{n}{\pi}\right) > \frac{\pi}{6}$ where $n \in \mathbb{N}$, then find the maximum value of $n$.

**(A)** $1$ $\quad$ **(B)** $5$ $\quad$ **(C)** $9$ $\quad$ **(D)** none of these

**Idea / Strategy:** Both $\cot^{-1}\left(\frac{n}{\pi}\right)$ and $\frac{\pi}{6}$ lie in $(0, \pi)$, where $\cot \theta$ is strictly decreasing. Applying $\cot$ to both sides removes $\cot^{-1}$ and flips the inequality.

**Step 1: Apply $\cot$ to both sides (and flip the sign).**

$$
\cot^{-1}\left(\frac{n}{\pi}\right) > \frac{\pi}{6} \implies \cot\left(\cot^{-1}\left(\frac{n}{\pi}\right)\right) < \cot\left(\frac{\pi}{6}\right)
$$

$$
\frac{n}{\pi} < \sqrt{3}
$$

**Step 2: Solve for $n$ and apply the natural number constraint.**
Multiply both sides by $\pi > 0$:

$$
n < \pi\sqrt{3}
$$

Using $\pi \approx 3.1416$ and $\sqrt{3} \approx 1.732$, we get $\pi\sqrt{3} \approx 5.44$ (approximately $5.5$).
Since $n \in \mathbb{N} = \{1, 2, 3, \dots\}$, the valid values are $n \in \{1, 2, 3, 4, 5\}$.
Thus, the maximum value of $n$ is $5$. Hence, the correct option is **(B) $5$**.

---

### Example 4: Greatest Integer Function with $\cot^{-1} x$

Find the complete solution set of:

$$
[\cot^{-1} x]^2 - 6[\cot^{-1} x] + 9 \le 0
$$

where $[\cdot]$ denotes the greatest integer function.

**Idea / Strategy:** Recognize the quadratic as a perfect square in $[\cot^{-1} x]$, isolate the exact integer value of $[\cot^{-1} x]$, convert it into a range inequality for $\cot^{-1} x$, intersect with the range $(0, \pi)$, and then apply $\cot$ (remembering to flip the inequality).

**Step 1: Factor the quadratic expression.**

$$
[\cot^{-1} x]^2 - 6[\cot^{-1} x] + 9 \le 0 \implies ([\cot^{-1} x] - 3)^2 \le 0
$$

Since the square of any real number is always $\ge 0$, the only way $([\cot^{-1} x] - 3)^2 \le 0$ can hold is when it equals $0$:

$$
[\cot^{-1} x] - 3 = 0 \implies [\cot^{-1} x] = 3
$$

**Step 2: Convert the greatest integer equation into an inequality.**
By definition of $[\cdot]$, $[t] = 3 \iff 3 \le t < 4$. Thus:

$$
3 \le \cot^{-1} x < 4
$$

**Step 3: Check the principal range of $\cot^{-1} x$.**
For all $x \in \mathbb{R}$, we know $\cot^{-1} x \in (0, \pi)$, where $\pi \approx 3.1416 < 4$.
So the upper bound $\cot^{-1} x < 4$ is automatically satisfied, and the condition simplifies to:

$$
3 \le \cot^{-1} x < \pi
$$

**Step 4: Apply $\cot$ (flipping the inequality).**
Since $\cot \theta$ is strictly decreasing on $(0, \pi)$, applying $\cot$ gives:

$$
\cot 3 \ge x \quad \text{and} \quad x > -\infty
$$

(Note that as $x \to -\infty$, $\cot^{-1} x \to \pi^-$.)
Therefore, the complete solution set is $x \in (-\infty, \cot 3]$.

---

## Quick Formula Summary

| Concept | Formula / Rule | Condition / Domain |
| :--- | :--- | :--- |
| $\sin^{-1}$ monotonicity | $x > y \iff \sin^{-1} x > \sin^{-1} y$ | $\|x\| < 1, \|y\| < 1$ (extends to $[-1, 1]$) |
| $\cos^{-1}$ monotonicity | $x > y \iff \cos^{-1} x < \cos^{-1} y$ | $\|x\| < 1, \|y\| < 1$ (extends to $[-1, 1]$) |
| $\tan^{-1}$ monotonicity | $x > y \iff \tan^{-1} x > \tan^{-1} y$ | $x, y \in \mathbb{R}$ |
| $\cot^{-1}$ monotonicity | $x > y \iff \cot^{-1} x < \cot^{-1} y$ | $x, y \in \mathbb{R}$ |
| $\sin^{-1}(\sin \theta)$ reduction | $\sin^{-1}(\sin \theta) = \theta$ (shift by $2k\pi$ or $\pi - \theta$ first if needed) | Reduced angle must lie in $\left[-\frac{\pi}{2}, \frac{\pi}{2}\right]$ |
| Greatest integer condition | $[f(x)] = n \iff n \le f(x) < n + 1$ | $n \in \mathbb{Z}$; intersect with range of $f(x)$ |

---

## Common Mistakes and JEE Traps

| Wrong Approach | Right Approach |
| :--- | :--- |
| **Keeping the inequality sign for $\cos^{-1}$ or $\cot^{-1}$:** Writing $\cot^{-1} x > \frac{\pi}{6} \implies x > \cot\frac{\pi}{6}$. | Both $\cos^{-1} x$ and $\cot^{-1} x$ are **strictly decreasing**, so applying $\cos$ or $\cot$ **flips** the inequality: $\cot^{-1} x > \frac{\pi}{6} \implies x < \cot\frac{\pi}{6}$. |
| **Assuming $\sin^{-1}(\sin 5) = 5$:** Treating $\sin^{-1}(\sin \theta)$ as $\theta$ for all $\theta \in \mathbb{R}$. | $\sin^{-1}(\sin \theta) = \theta$ **only** when $\theta \in \left[-\frac{\pi}{2}, \frac{\pi}{2}\right]$. For $\theta = 5$, use $5 - 2\pi \in \left[-\frac{\pi}{2}, \frac{\pi}{2}\right]$ so $\sin^{-1}(\sin 5) = 5 - 2\pi$. |
| **Ignoring the principal range with $[\cdot]$:** Solving $3 \le \cot^{-1} x < 4$ by writing $\cot 4 < x \le \cot 3$. | $\cot^{-1} x \in (0, \pi)$ and $\pi \approx 3.14 < 4$, so $\cot^{-1} x$ can never reach $4$ (where $\cot$ isn't even continuous on $(0, \pi)$!). Intersect with $(0, \pi)$ first to get $3 \le \cot^{-1} x < \pi \implies x \in (-\infty, \cot 3]$. |

---

## Quick Check (Try It Yourself)

1. Solve the inequality: $\cos^{-1}(2x - 1) > \frac{\pi}{3}$.

<details>
<summary>Show Answer & Explanation</summary>

First check the domain of $\cos^{-1}(2x - 1)$:

$$-1 \le 2x - 1 \le 1 \implies 0 \le 2x \le 2 \implies x \in [3]$$

Since $\cos^{-1}$ is strictly decreasing on $[-1, 1]$ (and $\cos \theta$ is strictly decreasing on $[0, \pi]$), applying $\cos$ flips the inequality:

$$2x - 1 < \cos\left(\frac{\pi}{3}\right) = \frac{1}{2} \implies 2x < \frac{3}{2} \implies x < \frac{3}{4}$$

Intersecting with the domain $x \in [3]$ gives $x \in \left[0, \frac{3}{4}\right)$.

</details>

2. Find the complete solution set of $\tan^{-1}(x^2 - 3x) \le \frac{\pi}{4}$.

<details>
<summary>Show Answer & Explanation</summary>

The domain of $\tan^{-1}$ is $\mathbb{R}$, so there are no domain restrictions on $x^2 - 3x$.
Since $\tan^{-1}$ is strictly increasing on $\mathbb{R}$, applying $\tan$ preserves the inequality:

$$x^2 - 3x \le \tan\left(\frac{\pi}{4}\right) = 1 \implies x^2 - 3x - 1 \le 0$$

The roots of $x^2 - 3x - 1 = 0$ are $x = \frac{3 \pm \sqrt{9 + 4}}{2} = \frac{3 \pm \sqrt{13}}{2}$.
Since the quadratic opens upward, $x^2 - 3x - 1 \le 0$ holds for:

$$x \in \left[\frac{3 - \sqrt{13}}{2},\, \frac{3 + \sqrt{13}}{2}\right]$$

</details>

3. Find the number of positive integers $n$ satisfying $\sin^{-1}\left(\frac{n}{5}\right) < \cos^{-1}\left(\frac{n}{5}\right)$.

<details>
<summary>Show Answer & Explanation</summary>

Using $\cos^{-1} y = \frac{\pi}{2} - \sin^{-1} y$ for $y = \frac{n}{5} \in [-1, 1]$ (so $n \in \{1, 2, 3, 4, 5\}$):

$$\sin^{-1}\left(\frac{n}{5}\right) < \frac{\pi}{2} - \sin^{-1}\left(\frac{n}{5}\right) \implies 2\sin^{-1}\left(\frac{n}{5}\right) < \frac{\pi}{2} \implies \sin^{-1}\left(\frac{n}{5}\right) < \frac{\pi}{4}$$

Since $\sin^{-1}$ is strictly increasing on $[-1, 1]$, applying $\sin$ preserves the inequality:

$$
\frac{n}{5} < \sin\left(\frac{\pi}{4}\right) = \frac{1}{\sqrt{2}} \implies n < \frac{5}{\sqrt{2}} \approx 3.535
$$

Since $n$ is a positive integer, $n \in \{1, 2, 3\}$. Thus, there are $3$ such positive integers.

</details>

