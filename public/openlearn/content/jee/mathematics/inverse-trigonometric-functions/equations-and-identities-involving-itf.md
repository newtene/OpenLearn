## Introduction

Solving equations and proving identities that involve **inverse trigonometric functions (ITFs)** is a classic JEE topic because you cannot treat $\sin^{-1} x$, $\cos^{-1} x$, or $\tan^{-1} x$ like ordinary algebraic variables. Every inverse trigonometric function represents a **specific angle** restricted to a principal-value range, and its input is strictly constrained by its **domain**.

In an ordinary algebraic equation, squaring or applying a function to both sides might only introduce a few extra roots. In ITF equations, forgetting the domain $[-1, 1]$ or ignoring which quadrant an angle lies in can lead to completely wrong answers or miss the fact that an equation has **no solution at all**.

### Prerequisites

Before diving in, make sure you are comfortable with the standard domains and principal-value ranges:

| Function | Domain | Principal-Value Range |
| :--- | :--- | :--- |
| $\sin^{-1} x$ | $[-1, 1]$ | $\left[-\frac{\pi}{2}, \frac{\pi}{2}\right]$ |
| $\cos^{-1} x$ | $[-1, 1]$ | $[0, \pi]$ |
| $\tan^{-1} x$ | $\mathbb{R}$ | $\left(-\frac{\pi}{2}, \frac{\pi}{2}\right)$ |

You will also use the complementary identity $\sin^{-1} x + \cos^{-1} x = \frac{\pi}{2}$ (for $|x| \le 1$) and the $\tan^{-1}$ addition formulas.

---

## Complementary Identity Equations

![Graphs of arcsin(x) and arccos(x) on (-1, 1) with y-axis in units of pi](assets/arcsin-arccos-pi-axis.webp)
*Figure: Graphs of y = sin^-1(x) and y = cos^-1(x) on [-1, 1], illustrating their complementary symmetry about y = pi/4 so that sin^-1(x) + cos^-1(x) = pi/2.*

### Intuition and Formula

For any $x \in [-1, 1]$, the angles $\sin^{-1} x$ and $\cos^{-1} x$ are complementary:

$$
\sin^{-1} x + \cos^{-1} x = \frac{\pi}{2}, \quad x \in [-1, 1]
$$

Now suppose an equation has two *different* expressions inside $\sin^{-1}$ and $\cos^{-1}$:

$$
\sin^{-1}(f(x)) + \cos^{-1}(g(x)) = \frac{\pi}{2}
$$

Rearranging gives:

$$
\sin^{-1}(f(x)) = \frac{\pi}{2} - \cos^{-1}(g(x))
$$

Provided $g(x) \in [-1, 1]$, we know $\frac{\pi}{2} - \cos^{-1}(g(x)) = \sin^{-1}(g(x))$. Since $\sin^{-1}$ is a one-to-one (strictly increasing) function on $[-1, 1]$, $\sin^{-1}(f(x)) = \sin^{-1}(g(x))$ holds if and only if $f(x) = g(x)$ and both inputs lie in $[-1, 1]$.

**Key Equivalence:**

$$
\sin^{-1}(f(x)) + \cos^{-1}(g(x)) = \frac{\pi}{2} \iff f(x) = g(x) \quad \text{and} \quad -1 \le f(x), g(x) \le 1
$$

### Example 1: Solving a Quadratic Complementary Equation

Solve $\sin^{-1}(x^2 - 2x + 1) + \cos^{-1}(x^2 - x) = \frac{\pi}{2}$.

**Idea / Strategy:** Use the equivalence $\sin^{-1}(f(x)) + \cos^{-1}(g(x)) = \frac{\pi}{2} \iff f(x) = g(x)$ along with the domain condition $-1 \le f(x), g(x) \le 1$.

**Step 1: Equate the arguments.**

$$
x^2 - 2x + 1 = x^2 - x
$$

$$
-2x + 1 = -x \implies x = 1
$$

**Step 2: Verify the domain condition.**

Substitute $x = 1$ into both arguments:

$$
f(1) = 1^2 - 2(1) + 1 = 0 \in [-1, 1]
$$

$$
g(1) = 1^2 - 1 = 0 \in [-1, 1]
$$

Since both values lie in $[-1, 1]$, $x = 1$ is accepted as a valid solution.

**Answer:** $x = 1$

### Example 2: Simplifying an Expression Using the Complementary Identity

Find the value of $\cos(2\cos^{-1} x + \sin^{-1} x)$ when $x = \frac{1}{5}$.

**Idea / Strategy:** Split $2\cos^{-1} x$ into $\cos^{-1} x + \cos^{-1} x$ so that $\cos^{-1} x + \sin^{-1} x$ collapses to $\frac{\pi}{2}$.

**Step 1: Rewrite the angle using $\sin^{-1} x + \cos^{-1} x = \frac{\pi}{2}$.**

Since $x = \frac{1}{5} \in [-1, 1]$, we have:

$$
\cos\left(2\cos^{-1}\frac{1}{5} + \sin^{-1}\frac{1}{5}\right) = \cos\left(\cos^{-1}\frac{1}{5} + \sin^{-1}\frac{1}{5} + \cos^{-1}\frac{1}{5}\right)
$$

$$
= \cos\left(\frac{\pi}{2} + \cos^{-1}\frac{1}{5}\right)
$$

**Step 2: Apply the allied-angle identity $\cos\left(\frac{\pi}{2} + \theta\right) = -\sin\theta$.**

$$
= -\sin\left(\cos^{-1}\frac{1}{5}\right)
$$

**Step 3: Evaluate $\sin\left(\cos^{-1}\frac{1}{5}\right)$.**

Let $\theta = \cos^{-1}\frac{1}{5}$. Since $\frac{1}{5} > 0$, $\theta \in \left(0, \frac{\pi}{2}\right)$ and $\cos\theta = \frac{1}{5}$, so:

$$
\sin\theta = \sqrt{1 - \cos^2\theta} = \sqrt{1 - \left(\frac{1}{5}\right)^2} = \sqrt{\frac{24}{25}} = \frac{2\sqrt{6}}{5}
$$

Therefore:

$$
\cos\left(2\cos^{-1}\frac{1}{5} + \sin^{-1}\frac{1}{5}\right) = -\frac{2\sqrt{6}}{5}
$$

**Answer:** $-\frac{2\sqrt{6}}{5}$

---

## Domain-Clamping Equations

### Intuition and Strategy

Sometimes an equation contains $\sin^{-1}(h(x))$ or $\cos^{-1}(h(x))$ where $h(x)$ is *almost always* outside $[-1, 1]$, except at one or two isolated points. Because the domain of $\sin^{-1}$ and $\cos^{-1}$ is strictly $[-1, 1]$, the requirement $-1 \le h(x) \le 1$ **clamps** $x$ to a single value (or a tiny discrete set) before you even touch the rest of the equation!

Always check $-1 \le h(x) \le 1$ first when you see a squared term like $-(x - k)^2$ or $1 + (x - k)^2$ inside $\sin^{-1}$ or $\cos^{-1}$.

### Example 3: Clamping a Quadratic Argument to the Domain Boundary

Find the value of $a$ if the equation $ax + \sin^{-1}\{-1 - (x - 2)^2\} + \cos^{-1}\{-1 - (x - 2)^2\} = 0$ has a real solution.

**Idea / Strategy:** Force the argument $-1 - (x - 2)^2$ to lie inside $[-1, 1]$. Since $(x - 2)^2 \ge 0$, this immediately pins down $x$.

**Step 1: Apply the domain constraint.**

For $\sin^{-1}\{-1 - (x - 2)^2\}$ and $\cos^{-1}\{-1 - (x - 2)^2\}$ to be defined:

$$
-1 \le -1 - (x - 2)^2 \le 1
$$

Focus on the left inequality:

$$
-1 \le -1 - (x - 2)^2 \implies (x - 2)^2 \le 0
$$

Since $(x - 2)^2 \ge 0$ for all real $x$, the only way $(x - 2)^2 \le 0$ holds is:

$$
x - 2 = 0 \implies x = 2
$$

**Step 2: Substitute $x = 2$ into the equation.**

At $x = 2$, the argument inside both inverse functions is $-1 - 0 = -1$. Using $\sin^{-1}(-1) + \cos^{-1}(-1) = \frac{\pi}{2}$ (or directly $-\frac{\pi}{2} + \pi = \frac{\pi}{2}$):

$$
2a + \frac{\pi}{2} = 0 \implies a = -\frac{\pi}{4}
$$

**Answer:** $a = -\frac{\pi}{4}$

---

## Range-Feasibility Checks and Principal-Value Reduction

![Graph of arctan(x) with horizontal asymptotes at y = -pi/2 and y = pi/2](assets/arctan-pi-axis.webp)
*Figure: Graph of y = tan^-1(x) showing its principal-value range (-pi/2, pi/2), which governs both principal-value reduction and sign checks.*

### Intuition and Strategy

Before doing heavy algebra on an equation of the form $\text{LHS} = \text{RHS}$, compare the **possible output values (ranges)** of both sides:

1. Reduce any composite expression such as $\tan^{-1}(\tan \theta)$ to its principal-value branch $\left(-\frac{\pi}{2}, \frac{\pi}{2}\right)$. Remember that $\tan^{-1}(\tan \theta) = \theta$ **only** when $\theta \in \left(-\frac{\pi}{2}, \frac{\pi}{2}\right)$. For $\theta \in \left(\frac{\pi}{2}, \frac{3\pi}{2}\right)$, we shift by $\pi$: $\tan^{-1}(\tan \theta) = \theta - \pi$.
2. Check whether the simplified value is compatible with the range of the other side (for instance, a squared quantity like $\tan^2 x$ is always $\ge 0$).

### Example 4: Range-Feasibility Trap with $\tan^{-1}(\tan 3)$

Find the value of $x$ that satisfies $\tan^{-1}(\tan 3) = \tan^2 x$:
(A) $3 - \pi$  (B) $\pi - 3$  (C) $2\pi - 3$  (D) not possible

**Idea / Strategy:** Simplify $\tan^{-1}(\tan 3)$ into the principal-value range $\left(-\frac{\pi}{2}, \frac{\pi}{2}\right)$ and check its sign against $\tan^2 x \ge 0$.

**Step 1: Reduce $\tan^{-1}(\tan 3)$ to the principal branch.**

Note that $3$ radians lies in $\left(\frac{\pi}{2}, \frac{3\pi}{2}\right)$ because $\frac{\pi}{2} \approx 1.57 < 3 < \pi \approx 3.14$. Subtracting $\pi$ puts $3 - \pi$ inside $\left(-\frac{\pi}{2}, \frac{\pi}{2}\right)$, and $\tan(3 - \pi) = \tan 3$:

$$
\tan^{-1}(\tan 3) = \tan^{-1}(\tan(3 - \pi)) = 3 - \pi
$$

**Step 2: Check range feasibility.**

The equation becomes:

$$
\tan^2 x = 3 - \pi
$$

Since $\pi > 3$, we have $3 - \pi < 0$. However, for every real $x$ (where $\tan x$ is defined), $\tan^2 x \ge 0$. A non-negative quantity cannot equal a negative number, so no real $x$ satisfies the equation.

**Answer:** (D) not possible

---

## Tangent-Inverse Equations and Extraneous Root Rejection

### Intuition and Formula

When an equation involves sums or multiples of $\tan^{-1}$, we use the addition and double-angle identities:

$$
\tan^{-1} x + \tan^{-1} y = \begin{cases} \tan^{-1}\left(\dfrac{x + y}{1 - xy}\right), & x > 0, y > 0, xy < 1 \\ \dfrac{\pi}{2}, & x > 0, y > 0, xy = 1 \\ \pi + \tan^{-1}\left(\dfrac{x + y}{1 - xy}\right), & x > 0, y > 0, xy > 1 \end{cases}
$$

$$
2\tan^{-1} x = \tan^{-1}\left(\frac{2x}{1 - x^2}\right) \quad \text{for } |x| < 1
$$

**Why Extraneous Roots Appear:** If you take $\tan$ on both sides of an equation like $\alpha + \beta = \gamma$, you get $\tan(\alpha + \beta) = \tan\gamma$. Because $\tan$ is periodic with period $\pi$, $\tan(\alpha + \beta) = \tan\gamma$ only guarantees $\alpha + \beta = \gamma + n\pi$ ($n \in \mathbb{Z}$), **not** necessarily $\alpha + \beta = \gamma$. Therefore, taking $\tan$ is a one-way implication you **must substitute every candidate root back into the original equation** to reject extraneous roots.

### Example 5: Solving a $\tan^{-1}$ Sum Equation with Double-Angle Evaluation

Find the number of values of $x$ satisfying $\tan^{-1} x + \tan^{-1}(1 - x) = \frac{3\pi}{16}\tan\left(2\tan^{-1}\frac{1}{2}\right)$:
(A) $0$  (B) $1$  (C) $2$  (D) Infinite

**Idea / Strategy:** Evaluate the RHS first using $\tan(2\theta) = \frac{2\tan\theta}{1 - \tan^2\theta}$, then solve the $\tan^{-1}$ sum equation and verify all roots.

**Step 1: Simplify the RHS.**

Let $\theta = \tan^{-1}\frac{1}{2}$, so $\tan\theta = \frac{1}{2}$. Then:

$$
\tan\left(2\tan^{-1}\frac{1}{2}\right) = \tan 2\theta = \frac{2\tan\theta}{1 - \tan^2\theta} = \frac{2\left(\frac{1}{2}\right)}{1 - \left(\frac{1}{2}\right)^2} = \frac{1}{\frac{3}{4}} = \frac{4}{3}
$$

Multiply by $\frac{3\pi}{16}$:

$$
\text{RHS} = \frac{3\pi}{16} \cdot \frac{4}{3} = \frac{\pi}{4}
$$

**Step 2: Solve $\tan^{-1} x + \tan^{-1}(1 - x) = \frac{\pi}{4}$.**

Taking $\tan$ on both sides:

$$
\frac{x + (1 - x)}{1 - x(1 - x)} = \tan\frac{\pi}{4} = 1
$$

$$
\frac{1}{1 - x + x^2} = 1 \implies 1 - x + x^2 = 1 \implies x^2 - x = 0 \implies x(x - 1) = 0
$$

This gives two candidate values: $x = 0$ and $x = 1$.

**Step 3: Verify both candidates in the original equation.**

- For $x = 0$: $\tan^{-1}(0) + \tan^{-1}(1) = 0 + \frac{\pi}{4} = \frac{\pi}{4}$ (valid).
- For $x = 1$: $\tan^{-1}(1) + \tan^{-1}(0) = \frac{\pi}{4} + 0 = \frac{\pi}{4}$ (valid).

Both values satisfy the equation, so there are $2$ solutions.

**Answer:** (C) $2$

### Example 6: Algebraic Reduction of $4\tan^{-1} x$ and Proving a Polynomial Root

If $\tan^{-1} y = 4\tan^{-1} x$, where $|x| < \tan\frac{\pi}{8}$, find $y$ as an algebraic function of $x$ and hence prove that $\tan\frac{\pi}{8}$ is a root of the equation $x^4 - 6x^2 + 1 = 0$.

**Idea / Strategy:** Apply the $2\tan^{-1} u = \tan^{-1}\left(\frac{2u}{1 - u^2}\right)$ formula twice, checking at each step that $|u| < 1$ so no $\pi$-shift occurs.

**Step 1: First application of $2\tan^{-1} x$.**

Since $|x| < \tan\frac{\pi}{8} < 1$:

$$
\tan^{-1} y = 4\tan^{-1} x = 2\left(2\tan^{-1} x\right) = 2\tan^{-1}\left(\frac{2x}{1 - x^2}\right)
$$

**Step 2: Second application of $2\tan^{-1} u$.**

Because $|x| < \tan\frac{\pi}{8}$, we have $2\tan^{-1}|x| < \frac{\pi}{4}$, which means $\left|\frac{2x}{1 - x^2}\right| = \tan(2\tan^{-1}|x|) < \tan\frac{\pi}{4} = 1$. Thus we can apply the principal-branch $2\tan^{-1}$ formula a second time without any $\pi$ adjustment:

$$
\tan^{-1} y = \tan^{-1}\left(\frac{2\left(\frac{2x}{1 - x^2}\right)}{1 - \left(\frac{2x}{1 - x^2}\right)^2}\right)
$$

Simplify the fraction:

$$
\frac{\frac{4x}{1 - x^2}}{\frac{(1 - x^2)^2 - 4x^2}{(1 - x^2)^2}} = \frac{4x(1 - x^2)}{(1 - 2x^2 + x^4) - 4x^2} = \frac{4x(1 - x^2)}{x^4 - 6x^2 + 1}
$$

Therefore:

$$
\tan^{-1} y = \tan^{-1}\left(\frac{4x(1 - x^2)}{x^4 - 6x^2 + 1}\right) \implies y = \frac{4x(1 - x^2)}{x^4 - 6x^2 + 1}
$$

**Step 3: Deduce the polynomial equation for $x = \tan\frac{\pi}{8}$.**

If $x = \tan\frac{\pi}{8}$, then $\tan^{-1} y = 4\tan^{-1}\left(\tan\frac{\pi}{8}\right) = 4\left(\frac{\pi}{8}\right) = \frac{\pi}{2}$. Since $\tan\frac{\pi}{2}$ is not defined, $y$ is not defined, which forces the denominator of $y$ to be zero:

$$
x^4 - 6x^2 + 1 = 0
$$

Hence $\tan\frac{\pi}{8}$ is a root of $x^4 - 6x^2 + 1 = 0$.

### Example 7: Rejecting an Extraneous Root in a Rational $\tan^{-1}$ Equation

Let $x_1, x_2, x_3$ be the solutions of $\tan^{-1}\left(\frac{2x + 1}{x + 1}\right) + \tan^{-1}\left(\frac{2x - 1}{x - 1}\right) = 2\tan^{-1}(x + 1)$ where $x_1 < x_2 < x_3$. Find $2x_1 + x_2 + x_3^2$.

**Idea / Strategy:** Take $\tan$ on both sides to get a polynomial equation, find all candidate roots, and check each one against the original equation to reject any extraneous root.

**Step 1: Take $\tan$ on both sides.**

Let $\alpha = \tan^{-1}\left(\frac{2x + 1}{x + 1}\right)$, $\beta = \tan^{-1}\left(\frac{2x - 1}{x - 1}\right)$, and $\gamma = \tan^{-1}(x + 1)$, so $\alpha + \beta = 2\gamma$. Taking $\tan$ on both sides:

$$
\frac{\tan\alpha + \tan\beta}{1 - \tan\alpha\tan\beta} = \frac{2\tan\gamma}{1 - \tan^2\gamma}
$$

$$
\frac{\frac{2x + 1}{x + 1} + \frac{2x - 1}{x - 1}}{1 - \frac{4x^2 - 1}{x^2 - 1}} = \frac{2(x + 1)}{1 - (x + 1)^2}
$$

**Step 2: Simplify to a polynomial equation.**

$$
\frac{(2x + 1)(x - 1) + (2x - 1)(x + 1)}{(x^2 - 1) - (4x^2 - 1)} = \frac{2(x + 1)}{-x^2 - 2x}
$$

$$
\frac{(2x^2 - x - 1) + (2x^2 + x - 1)}{-3x^2} = \frac{2(x + 1)}{-(x^2 + 2x)}
$$

$$
\frac{2(2x^2 - 1)}{-3x^2} = \frac{2(x + 1)}{-(x^2 + 2x)}
$$

Note that $x = 0$ is a valid solution in the original equation (check: $\tan^{-1}(1) + \tan^{-1}(1) = \frac{\pi}{2}$ and $2\tan^{-1}(1) = \frac{\pi}{2}$). For $x \neq 0$, cross-multiplying gives:

$$
(2x^2 - 1)(x + 2) = 3x(x + 1)
$$

$$
2x^3 + 4x^2 - x - 2 = 3x^2 + 3x
$$

$$
2x^3 + x^2 - 4x - 2 = 0 \implies x^2(2x + 1) - 2(2x + 1) = 0 \implies (x^2 - 2)(2x + 1) = 0
$$

So the candidate roots are $x = 0, -\frac{1}{2}, \sqrt{2}, -\sqrt{2}$.

**Step 3: Check for extraneous roots.**

Test $x = -\sqrt{2}$:
- On the LHS, $\frac{2(-\sqrt{2}) + 1}{-\sqrt{2} + 1} = \frac{2\sqrt{2} - 1}{\sqrt{2} - 1} > 0$ and $\frac{2(-\sqrt{2}) - 1}{-\sqrt{2} - 1} = \frac{2\sqrt{2} + 1}{\sqrt{2} + 1} > 0$, so the LHS is strictly positive.
- On the RHS, $x + 1 = 1 - \sqrt{2} < 0$, so $2\tan^{-1}(1 - \sqrt{2}) < 0$.

A positive number cannot equal a negative number, so $x = -\sqrt{2}$ is **rejected**.

The three valid solutions are $x_1 = -\frac{1}{2}$, $x_2 = 0$, and $x_3 = \sqrt{2}$ (satisfying $x_1 < x_2 < x_3$).

**Step 4: Compute $2x_1 + x_2 + x_3^2$.**

$$
2x_1 + x_2 + x_3^2 = 2\left(-\frac{1}{2}\right) + 0 + (\sqrt{2})^2 = -1 + 0 + 2 = 1
$$

**Answer:** $1$

---

## Quick Formula Summary

| Concept | Formula | Condition / Domain |
| :--- | :--- | :--- |
| Complementary identity | $\sin^{-1} x + \cos^{-1} x = \frac{\pi}{2}$ | $-1 \le x \le 1$ |
| Complementary equation | $\sin^{-1}(f(x)) + \cos^{-1}(g(x)) = \frac{\pi}{2} \iff f(x) = g(x)$ | $-1 \le f(x), g(x) \le 1$ |
| Principal-value $\tan^{-1}(\tan\theta)$ | $\tan^{-1}(\tan\theta) = \theta - n\pi$ | Choose $n \in \mathbb{Z}$ so $\theta - n\pi \in \left(-\frac{\pi}{2}, \frac{\pi}{2}\right)$ |
| Sum of two $\tan^{-1}$ terms ($xy < 1$) | $\tan^{-1} x + \tan^{-1} y = \tan^{-1}\left(\frac{x + y}{1 - xy}\right)$ | $x > 0, y > 0, xy < 1$ |
| Sum of two $\tan^{-1}$ terms ($xy > 1$) | $\tan^{-1} x + \tan^{-1} y = \pi + \tan^{-1}\left(\frac{x + y}{1 - xy}\right)$ | $x > 0, y > 0, xy > 1$ |
| Double-angle $2\tan^{-1} x$ | $2\tan^{-1} x = \tan^{-1}\left(\frac{2x}{1 - x^2}\right)$ | $|x| < 1$ |

---

## Common Mistakes and JEE Traps

1. **Ignoring the $[-1, 1]$ domain check after solving $f(x) = g(x)$**
   - *Wrong:* Solving $\sin^{-1}(x^2) + \cos^{-1}(2x + 3) = \frac{\pi}{2}$ by setting $x^2 = 2x + 3 \implies x = 3, -1$ and accepting both.
   - *Right:* At $x = 3$, $f(3) = 9 > 1$, which is outside $[-1, 1]$. Only $x = -1$ (giving $f(-1) = 1 \in [-1, 1]$) is valid.

2. **Assuming $\tan^{-1}(\tan \theta) = \theta$ for all $\theta$**
   - *Wrong:* Writing $\tan^{-1}(\tan 3) = 3$ and solving $\tan^2 x = 3$.
   - *Right:* Since $3 \notin \left(-\frac{\pi}{2}, \frac{\pi}{2}\right)$, $\tan^{-1}(\tan 3) = 3 - \pi < 0$, which makes $\tan^2 x = 3 - \pi$ impossible.

3. **Accepting all polynomial roots after taking $\tan$ on both sides**
   - *Wrong:* Taking $\tan$ on both sides of a $\tan^{-1}$ equation and keeping every root of the resulting polynomial.
   - *Right:* Taking $\tan$ can introduce extraneous roots that differ by $\pi$ in angle sum. Always substitute each candidate root back into the original equation to verify sign and quadrant consistency.

---

## Quick Check (Try It Yourself)

1. Solve $\sin^{-1}(x^2 - 4x + 5) + \cos^{-1}(x^2 - 4x + 5) = \frac{\pi}{2}$.

<details>
<summary>Show Answer & Explanation</summary>

By the domain of $\sin^{-1}$ and $\cos^{-1}$, we require:

$$-1 \le x^2 - 4x + 5 \le 1$$

Completing the square gives $x^2 - 4x + 5 = (x - 2)^2 + 1 \ge 1$. The only way it can satisfy $\le 1$ is:

$$(x - 2)^2 + 1 = 1 \implies x = 2$$

At $x = 2$, $\sin^{-1}(1) + \cos^{-1}(1) = \frac{\pi}{2} + 0 = \frac{\pi}{2}$, which is satisfied.

**Answer:** $x = 2$

</details>

2. Find the value of $\sin(2\sin^{-1} x + \cos^{-1} x)$ when $x = \frac{3}{5}$.

<details>
<summary>Show Answer & Explanation</summary>

Split $2\sin^{-1} x$ as $\sin^{-1} x + \sin^{-1} x$ and use $\sin^{-1} x + \cos^{-1} x = \frac{\pi}{2}$:

$$\sin\left(2\sin^{-1}\frac{3}{5} + \cos^{-1}\frac{3}{5}\right) = \sin\left(\frac{\pi}{2} + \sin^{-1}\frac{3}{5}\right) = \cos\left(\sin^{-1}\frac{3}{5}\right)$$

Since $\sin\theta = \frac{3}{5}$ with $\theta \in \left(0, \frac{\pi}{2}\right)$, $\cos\theta = \sqrt{1 - \left(\frac{3}{5}\right)^2} = \frac{4}{5}$.

**Answer:** $\frac{4}{5}$

</details>

3. Solve $\tan^{-1}(2x) + \tan^{-1}(3x) = \frac{\pi}{4}$ for real $x$.

<details>
<summary>Show Answer & Explanation</summary>

Taking $\tan$ on both sides:

$$\frac{2x + 3x}{1 - (2x)(3x)} = \tan\frac{\pi}{4} = 1 \implies \frac{5x}{1 - 6x^2} = 1$$

$$6x^2 + 5x - 1 = 0 \implies (6x - 1)(x + 1) = 0 \implies x = \frac{1}{6} \text{ or } x = -1$$

Check both candidates in the original equation:
- For $x = -1$: $\tan^{-1}(-2) + \tan^{-1}(-3) < 0 \neq \frac{\pi}{4}$ (rejected).
- For $x = \frac{1}{6}$: $2x = \frac{1}{3} > 0$, $3x = \frac{1}{2} > 0$, and $(2x)(3x) = \frac{1}{6} < 1$, so $\tan^{-1}\frac{1}{3} + \tan^{-1}\frac{1}{2} = \tan^{-1}\left(\frac{5/6}{5/6}\right) = \frac{\pi}{4}$ (accepted).

**Answer:** $x = \frac{1}{6}$

</details>

