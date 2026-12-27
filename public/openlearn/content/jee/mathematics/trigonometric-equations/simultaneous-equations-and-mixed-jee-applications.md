# Simultaneous Equations and Mixed JEE Applications

## Introduction

In JEE Mathematics, solving a single trigonometric equation is only half the story. Exam problems frequently require you to find angles that satisfy **two trigonometric conditions at the same time**, or to solve **hybrid equations** that blend exponentials, rational expressions, half-angle substitutions, and domain traps.

Think of simultaneous trigonometric equations like two security locks on the same door: an angle $\theta$ only opens the door if it satisfies the first lock *and* the second lock simultaneously. Because trigonometric functions repeat every $2\pi$ radians, finding all common solutions becomes simple once you locate the overlap inside a single fundamental cycle $[0, 2\pi)$ and then shift it by $2n\pi$.

**Prerequisites:** Before starting this lesson, you should be comfortable with:
- Standard general solutions for $\sin\theta = \sin\alpha$, $\cos\theta = \cos\alpha$, and $\tan\theta = \tan\alpha$.
- Principal solutions in the interval $[0, 2\pi)$ and quadrant sign rules (ASTC).
- Fundamental identities such as $\sin^2 x + \cos^2 x = 1$, $\sec^2 x - \tan^2 x = 1$, and double-angle formulas.

---

## Simultaneous Trigonometric Equations

![Unit circle showing standard angles in degrees and radians with (cos theta, sin theta) coordinates](assets/unit-circle-angles.webp)
*Figure: Standard angles on the unit circle in [0, 2π) used to locate common solutions of simultaneous trigonometric equations.*

### Concept & Method

When a problem asks for the **most general solution** of two simultaneous equations, say $f(\theta) = a$ and $g(\theta) = b$:

1. **Solve each equation separately in $[0, 2\pi)$:** List all principal values of $\theta$ in $[0, 2\pi)$ that satisfy the first equation, and all principal values in $[0, 2\pi)$ that satisfy the second equation.
2. **Take the intersection:** Identify the common angle(s) $\alpha \in [0, 2\pi)$ that appear in *both* lists. (On the unit circle, this corresponds to the exact terminal ray where both trigonometric ratios have the required values and signs.)
3. **Generalize using periodicity $2\pi$:** Since every standard trigonometric function repeats its full cycle of values after $2\pi$, any common angle $\alpha \in [0, 2\pi)$ generalizes to:

$$
\theta = 2n\pi + \alpha, \quad n \in I
$$

If there is no common angle in $[0, 2\pi)$, the system has **no solution** ($\phi$).

```mermaid
flowchart TD
    A["Given: Eq (1) and Eq (2)"] --> B["Find principal solutions of Eq (1) in [0, 2π)"]
    A --> C["Find principal solutions of Eq (2) in [0, 2π)"]
    B --> D["Take common angle(s) α in [0, 2π)"]
    C --> D
    D -->|Common α exists| E["Generalize: θ = 2nπ + α, n ∈ I"]
    D -->|No common α| F["No solution (ϕ)"]
```

### Example 1: Common Solutions of Tangent and Cosine

Find the most general solution of $\tan\theta = -1$ and $\cos\theta = \frac{1}{\sqrt{2}}$.

**Idea / Strategy:** Find the principal solutions of both equations in $[0, 2\pi)$, pick the common angle, and add $2n\pi$.

**Step 1:** Solve $\tan\theta = -1$ for $\theta \in [0, 2\pi)$.
Since $\tan\theta < 0$, $\theta$ lies in Quadrant II or Quadrant IV:

$$
\theta = \frac{3\pi}{4}, \frac{7\pi}{4}
$$

**Step 2:** Solve $\cos\theta = \frac{1}{\sqrt{2}}$ for $\theta \in [0, 2\pi)$.
Since $\cos\theta > 0$, $\theta$ lies in Quadrant I or Quadrant IV:

$$
\theta = \frac{\pi}{4}, \frac{7\pi}{4}
$$

**Step 3:** Find the intersection in $[0, 2\pi)$ and generalize.
The only common value in $[0, 2\pi)$ is $\theta = \frac{7\pi}{4}$.

Adding $2n\pi$ for $n \in I$, the most general solution is:

$$
\theta = 2n\pi + \frac{7\pi}{4}, \quad n \in I
$$

### Example 2: Common Solutions of Tangent and Cosecant

Find the most general solution of $\tan\theta = \sqrt{3}$ and $\csc\theta = -\frac{2}{\sqrt{3}}$.

**Idea / Strategy:** Determine the angles in $[0, 2\pi)$ for each equation separately, identify the shared Quadrant III angle, and generalize with $2n\pi$.

**Step 1:** Solve $\tan\theta = \sqrt{3}$ for $\theta \in [0, 2\pi)$.
Since $\tan\theta > 0$, $\theta$ lies in Quadrant I or Quadrant III:

$$
\theta = \frac{\pi}{3}, \frac{4\pi}{3}
$$

**Step 2:** Solve $\csc\theta = -\frac{2}{\sqrt{3}}$ (equivalently, $\sin\theta = -\frac{\sqrt{3}}{2}$) for $\theta \in [0, 2\pi)$.
Since $\sin\theta < 0$, $\theta$ lies in Quadrant III or Quadrant IV:

$$
\theta = \frac{4\pi}{3}, \frac{5\pi}{3}
$$

**Step 3:** Find the intersection in $[0, 2\pi)$ and generalize.
The common solution in $[0, 2\pi)$ is $\theta = \frac{4\pi}{3}$.

Therefore, the most general solution is:

$$
\theta = 2n\pi + \frac{4\pi}{3}, \quad n \in I
$$

---

## Domain Restrictions and Extraneous-Root Elimination

### Why Solutions Get Rejected

When solving a trigonometric equation, algebraic steps such as applying an identity, clearing a denominator, or squaring both sides can produce **extraneous roots** that do not satisfy the *original* equation:

1. **Undefined Trigonometric Ratios:** $\tan x$ and $\sec x$ are undefined at $x = (2k + 1)\frac{\pi}{2}$; $\cot x$ and $\csc x$ are undefined at $x = k\pi$ ($k \in I$).
2. **Zero Denominators:** If an equation has the form $\frac{N(x)}{D(x)} = c$, any root of $N(x) - c D(x) = 0$ that also makes $D(x) = 0$ must be rejected.
3. **Squaring Both Sides:** Squaring $A = B$ gives $A^2 = B^2$, which also includes solutions of $A = -B$. Always substitute candidate roots back into the original unsquared equation to verify signs.

### Example 3: Tangent Difference Identity and Hidden Undefined Angles

Find the general solution of $\frac{\tan 3x - \tan 2x}{1 + \tan 3x \tan 2x} = 1$.

**Idea / Strategy:** Recognize the LHS as $\tan(3x - 2x)$, solve for $x$, and then test whether $\tan 3x$ and $\tan 2x$ are actually defined at those candidate values.

**Step 1:** Apply the tangent difference identity $\tan(A - B) = \frac{\tan A - \tan B}{1 + \tan A \tan B}$:

$$
\tan(3x - 2x) = 1 \implies \tan x = 1
$$

**Step 2:** Write the candidate general solution:

$$
x = n\pi + \frac{\pi}{4}, \quad n \in I
$$

**Step 3:** Check the domain of the original equation.
For $x = n\pi + \frac{\pi}{4}$, compute $2x$:

$$
2x = 2n\pi + \frac{\pi}{2}
$$

At $2x = 2n\pi + \frac{\pi}{2}$, $\tan 2x$ is **undefined**. Since the original equation contains $\tan 2x$, every candidate root lies outside the domain.

Hence, **no solution is possible**, and the solution set is $\phi$.

### Example 4: Rational Cosine Equation and Zero-Denominator Exclusion

Find the general solution of $\frac{\cos 3\theta}{2\cos 2\theta - 1} = \frac{1}{2}$.

**Idea / Strategy:** Cross-multiply and express everything in terms of $\cos\theta$, factor the resulting cubic, and reject any factor that makes the denominator $2\cos 2\theta - 1$ zero.

**Step 1:** Cross-multiply (noting $2\cos 2\theta - 1 \ne 0$):

$$
2\cos 3\theta = 2\cos 2\theta - 1
$$

**Step 2:** Substitute $\cos 3\theta = 4\cos^3\theta - 3\cos\theta$ and $\cos 2\theta = 2\cos^2\theta - 1$:

$$
2(4\cos^3\theta - 3\cos\theta) = 2(2\cos^2\theta - 1) - 1
$$

$$
8\cos^3\theta - 4\cos^2\theta - 6\cos\theta + 3 = 0
$$

**Step 3:** Factor by grouping:

$$
4\cos^2\theta(2\cos\theta - 1) - 3(2\cos\theta - 1) = 0
$$

$$
(4\cos^2\theta - 3)(2\cos\theta - 1) = 0
$$

**Step 4:** Check each factor against the domain condition $2\cos 2\theta - 1 \ne 0$.
- If $4\cos^2\theta - 3 = 0$, then $\cos^2\theta = \frac{3}{4}$. Substituting into the denominator gives:

$$
2\cos 2\theta - 1 = 2(2\cos^2\theta - 1) - 1 = 4\cos^2\theta - 3 = 0
$$

Since the denominator becomes $0$, all roots from $4\cos^2\theta - 3 = 0$ are **rejected**.
- If $2\cos\theta - 1 = 0$, then $\cos\theta = \frac{1}{2}$. Here $\cos 2\theta = 2\left(\frac{1}{4}\right) - 1 = -\frac{1}{2}$, so $2\cos 2\theta - 1 = -2 \ne 0$.

Thus, $\cos\theta = \frac{1}{2} = \cos\frac{\pi}{3}$, giving the general solution:

$$
\theta = 2n\pi \pm \frac{\pi}{3}, \quad n \in I
$$

### Example 5: Squaring Both Sides and Checking Signs

Find the number of values of $x$ in the interval $[0, 5\pi]$ satisfying the equation $\frac{\sqrt{3}}{2}\sin x - \cos x = \cos^2 x$.

**Idea / Strategy:** Isolate $\frac{\sqrt{3}}{2}\sin x$, square both sides to form a polynomial in $\cos x$, factor it, and test every candidate in the original equation to discard extraneous roots.

**Step 1:** Rearrange and square both sides:

$$
\frac{\sqrt{3}}{2}\sin x = \cos^2 x + \cos x
$$

$$
\frac{3}{4}(1 - \cos^2 x) = (\cos^2 x + \cos x)^2 = \cos^2 x(1 + \cos x)^2
$$

**Step 2:** Bring all terms to one side and factor out $(1 + \cos x)$:

$$
3(1 - \cos x)(1 + \cos x) - 4\cos^2 x(1 + \cos x)^2 = 0
$$

$$
(1 + \cos x)\left[3 - 3\cos x - 4\cos^2 x - 4\cos^3 x\right] = 0
$$

Notice that $\cos x = \frac{1}{2}$ makes the cubic factor zero: $3 - \frac{3}{2} - 1 - \frac{1}{2} = 0$. Factoring out $\left(\cos x - \frac{1}{2}\right)$:

$$
-(1 + \cos x)\left(\cos x - \frac{1}{2}\right)(4\cos^2 x + 6\cos x + 6) = 0
$$

**Step 3:** Solve each factor:
- $4\cos^2 x + 6\cos x + 6 = 0$ has discriminant $D = 36 - 96 < 0$, so it gives no real roots.
- $\cos x = -1 \implies x = (2n + 1)\pi$. Checking in the original equation: LHS $= 0 - (-1) = 1$ and RHS $= (-1)^2 = 1$. Valid!
- $\cos x = \frac{1}{2} \implies x = 2n\pi \pm \frac{\pi}{3}$.
  - For $x = 2n\pi + \frac{\pi}{3}$: $\sin x = \frac{\sqrt{3}}{2}$, so LHS $= \frac{3}{4} - \frac{1}{2} = \frac{1}{4}$ and RHS $= \frac{1}{4}$. Valid!
  - For $x = 2n\pi - \frac{\pi}{3}$ (e.g., $\frac{5\pi}{3}$): $\sin x = -\frac{\sqrt{3}}{2}$, so LHS $= -\frac{3}{4} - \frac{1}{2} = -\frac{5}{4} \ne \frac{1}{4}$. **Extraneous   rejected!**

**Step 4:** Count the valid solutions in $[0, 5\pi]$:
- From $x = (2n + 1)\pi$: $\pi, 3\pi, 5\pi$ (3 solutions).
- From $x = 2n\pi + \frac{\pi}{3}$: $\frac{\pi}{3}, \frac{7\pi}{3}, \frac{13\pi}{3}$ (3 solutions).

Total number of valid solutions in $[0, 5\pi]$ is **$6$**.

---

## Exponential-Trigonometric Equations and Range Bounds

### Concept & Method

When trigonometric expressions appear in exponents (such as $a^{\cos^2 x}$ and $a^{\sin^2 x}$), use $\sin^2 x = 1 - \cos^2 x$ or $\cos 2x = 2\cos^2 x - 1$ to rewrite every exponential in terms of a single base $t = a^{\cos^2 x}$.

Because $0 \le \cos^2 x \le 1$, any valid real solution must satisfy the **exponential range bound**:

$$
1 \le a^{\cos^2 x} \le a \quad (\text{for } a > 1)
$$

Any algebraic root $t$ outside $[1, a]$ must be discarded immediately.

### Example 6: Exponential Equation with Double-Angle Cosine

Solve $2^{\cos 2x} = 3 \cdot 2^{\cos^2 x} - 4$.

**Idea / Strategy:** Express $\cos 2x$ as $2\cos^2 x - 1$, substitute $t = 2^{\cos^2 x}$, solve the quadratic, and apply $1 \le t \le 2$.

**Step 1:** Rewrite $2^{\cos 2x}$ using $\cos 2x = 2\cos^2 x - 1$:

$$
2^{2\cos^2 x - 1} = 3 \cdot 2^{\cos^2 x} - 4 \implies \frac{\left(2^{\cos^2 x}\right)^2}{2} = 3 \cdot 2^{\cos^2 x} - 4
$$

**Step 2:** Let $t = 2^{\cos^2 x}$. Since $0 \le \cos^2 x \le 1$, we must have $1 \le t \le 2$:

$$
\frac{t^2}{2} = 3t - 4 \implies t^2 - 6t + 8 = 0 \implies (t - 2)(t - 4) = 0
$$

So $t = 2$ or $t = 4$.

**Step 3:** Apply the range bound $1 \le t \le 2$:
- $t = 4$ is rejected because $4 > 2$.
- $t = 2 \implies 2^{\cos^2 x} = 2^1 \implies \cos^2 x = 1$.

Since $\cos^2 x = 1$ means $\sin^2 x = 0$ (or $\cos x = \pm 1$), the general solution is:

$$
x = n\pi, \quad n \in I
$$

### Example 7: Symmetric Exponential Sum in Sine and Cosine

Find the total number of solutions of $16^{\cos^2 x} + 16^{\sin^2 x} = 10$ in $x \in [0, 3\pi]$.

**Idea / Strategy:** Use $\sin^2 x = 1 - \cos^2 x$ to convert the equation into a reciprocal quadratic in $y = 16^{\cos^2 x}$, then count roots of $\cos^2 x$ in $[0, 3\pi]$.

**Step 1:** Replace $\sin^2 x$ with $1 - \cos^2 x$:

$$
16^{\cos^2 x} + 16^{1 - \cos^2 x} = 10
$$

Let $y = 16^{\cos^2 x}$ (with $1 \le y \le 16$):

$$
y + \frac{16}{y} = 10 \implies y^2 - 10y + 16 = 0 \implies (y - 2)(y - 8) = 0
$$

So $y = 2$ or $y = 8$ (both lie in $[1, 2]$).

**Step 2:** Solve for $\cos^2 x$:
- $16^{\cos^2 x} = 2 \implies 2^{4\cos^2 x} = 2^1 \implies \cos^2 x = \frac{1}{4}$.
- $16^{\cos^2 x} = 8 \implies 2^{4\cos^2 x} = 2^3 \implies \cos^2 x = \frac{3}{4}$.

**Step 3:** List all solutions in $x \in [0, 3\pi]$:
- From $\cos^2 x = \frac{1}{4}$ ($\cos x = \pm \frac{1}{2}$):

$$
x = \frac{\pi}{3}, \frac{2\pi}{3}, \frac{4\pi}{3}, \frac{5\pi}{3}, \frac{7\pi}{3}, \frac{8\pi}{3} \quad (6 \text{ solutions})
$$

- From $\cos^2 x = \frac{3}{4}$ ($\cos x = \pm \frac{\sqrt{3}}{2}$):

$$
x = \frac{\pi}{6}, \frac{5\pi}{6}, \frac{7\pi}{6}, \frac{11\pi}{6}, \frac{13\pi}{6}, \frac{17\pi}{6} \quad (6 \text{ solutions})
$$

Total number of solutions in $[0, 3\pi]$ is **$12$**.

---

## Half-Angle Tangent Substitution and Homogeneous Forms

### Concept & Method

1. **Half-Angle Substitution ($t = \tan\frac{x}{2}$):**
   Any rational equation in $\sin x$, $\cos x$, and $\tan\frac{x}{2}$ can be converted into a polynomial in $t = \tan\frac{x}{2}$ using:

$$
\sin x = \frac{2t}{1 + t^2}, \qquad \cos x = \frac{1 - t^2}{1 + t^2}
$$

   **Boundary Check:** Because $\tan\frac{x}{2}$ is undefined when $\frac{x}{2} = (2n + 1)\frac{\pi}{2}$, i.e., $x = (2n + 1)\pi$, always check $x = (2n + 1)\pi$ ($\cos x = -1, \sin x = 0$) separately in the original equation so you never lose a root!

2. **Homogeneous Equations in $\sin x$ and $\cos x$:**
   If every term has degree $2$ in $\sin x$ and $\cos x$ (for instance, $a\sin^2 x + b\sin x\cos x + c\cos^2 x = 0$):
   - **Case I ($\cos x \ne 0$):** Divide through by $\cos^2 x$ to get a quadratic in $\tan x$.
   - **Case II ($\cos x = 0$):** Test $\cos x = 0$ (where $\sin x = \pm 1$) directly in the equation. Never divide by $\cos x$ without checking $\cos x = 0$!

### Example 8: Linear Equation via Half-Angle Tangent Substitution

Solve $\cos x + \sqrt{3}\sin x = \sqrt{3}$ using half-angle tangent substitution.

**Idea / Strategy:** Check $x = (2n + 1)\pi$ first, then substitute $\cos x = \frac{1-t^2}{1+t^2}$ and $\sin x = \frac{2t}{1+t^2}$ with $t = \tan\frac{x}{2}$.

**Step 1:** Check the boundary $x = (2n + 1)\pi$:
$\cos x = -1$ and $\sin x = 0$, giving LHS $= -1 \ne \sqrt{3}$, so $x = (2n + 1)\pi$ is not a solution.

**Step 2:** Substitute $t = \tan\frac{x}{2}$:

$$
\frac{1 - t^2}{1 + t^2} + \sqrt{3}\left(\frac{2t}{1 + t^2}\right) = \sqrt{3}
$$

Multiply by $1 + t^2$:

$$
1 - t^2 + 2\sqrt{3}t = \sqrt{3} + \sqrt{3}t^2
$$

$$
(\sqrt{3} + 1)t^2 - 2\sqrt{3}t + (\sqrt{3} - 1) = 0
$$

**Step 3:** Factor the quadratic:

$$
(\sqrt{3} + 1)t^2 - (\sqrt{3} + 1)t - (\sqrt{3} - 1)t + (\sqrt{3} - 1) = 0
$$

$$
\left[(\sqrt{3} + 1)t - (\sqrt{3} - 1)\right](t - 1) = 0
$$

Thus, $t = 1$ or $t = \frac{\sqrt{3} - 1}{\sqrt{3} + 1}$.

**Step 4:** Solve for $x$:
- $\tan\frac{x}{2} = 1 = \tan\frac{\pi}{4} \implies \frac{x}{2} = n\pi + \frac{\pi}{4} \implies x = 2n\pi + \frac{\pi}{2}, \; n \in I$.
- $\tan\frac{x}{2} = \frac{\sqrt{3} - 1}{\sqrt{3} + 1} = \frac{1 - \frac{1}{\sqrt{3}}}{1 + \frac{1}{\sqrt{3}}} = \tan\left(\frac{\pi}{4} - \frac{\pi}{6}\right) = \tan\frac{\pi}{12} \implies \frac{x}{2} = n\pi + \frac{\pi}{12} \implies x = 2n\pi + \frac{\pi}{6}, \; n \in I$.

The general solution is $x = 2n\pi + \frac{\pi}{2}$ or $x = 2n\pi + \frac{\pi}{6}$, $n \in I$.

### Example 9: Cubic Equation in Half-Angle Tangent

Find the number of values of $x$ in the interval $[0, 10\pi]$ satisfying $1 + 2\csc x = -\frac{1}{2}\sec^2\left(\frac{x}{2}\right)$.

**Idea / Strategy:** Multiply by $\sin x = 2\sin\frac{x}{2}\cos\frac{x}{2}$ (noting $\sin x \ne 0$ and $\cos\frac{x}{2} \ne 0$) to reveal $\tan\frac{x}{2}$, then convert to a cubic in $t = \tan\frac{x}{2}$.

**Step 1:** Rewrite $\csc x = \frac{1}{\sin x}$ and $\sec^2\left(\frac{x}{2}\right) = \frac{1}{\cos^2(x/2)}$:

$$
\frac{\sin x + 2}{2\sin\frac{x}{2}\cos\frac{x}{2}} = -\frac{1}{2\cos^2\frac{x}{2}}
$$

Multiply both sides by $2\sin\frac{x}{2}\cos\frac{x}{2}$ (valid since $\sin x \ne 0$ and $\cos\frac{x}{2} \ne 0$):

$$
\sin x + 2 = -\tan\frac{x}{2}
$$

**Step 2:** Substitute $t = \tan\frac{x}{2}$ and $\sin x = \frac{2t}{1 + t^2}$:

$$
\frac{2t}{1 + t^2} + 2 = -t \implies 2t + 2 + 2t^2 = -t - t^3
$$

$$
t^3 + 2t^2 + 3t + 2 = 0
$$

**Step 3:** Factor the cubic (testing $t = -1$: $-1 + 2 - 3 + 2 = 0$):

$$
(t + 1)(t^2 + t + 2) = 0
$$

Since $t^2 + t + 2 = 0$ has discriminant $D = 1 - 8 = -7 < 0$, the only real root is $t = -1$.

**Step 4:** Solve $\tan\frac{x}{2} = -1$ in $[0, 10\pi]$:

$$
\frac{x}{2} = n\pi - \frac{\pi}{4} \implies x = 2n\pi - \frac{\pi}{2}, \quad n \in I
$$

For $n = 1, 2, 3, 4, 5$, the values in $[0, 10\pi]$ are:

$$
x = \frac{3\pi}{2}, \frac{7\pi}{2}, \frac{11\pi}{2}, \frac{15\pi}{2}, \frac{19\pi}{2}
$$

All five satisfy $\sin x \ne 0$ and $\cos\frac{x}{2} \ne 0$. Hence, there are **$5$** solutions.

### Example 10: Homogeneous Equation and the $\cos x = 0$ Case

Solve $\sin^2 x - \cos 2x = 2 - \sin 2x$ and check which standard family of solutions satisfies it.

**Idea / Strategy:** Convert $\cos 2x$ and $\sin 2x$ into $\sin x$ and $\cos x$ to get a homogeneous degree-$2$ equation, then split into $\cos x \ne 0$ and $\cos x = 0$.

**Step 1:** Substitute $\cos 2x = 1 - 2\sin^2 x$ and $\sin 2x = 2\sin x \cos x$:

$$
\sin^2 x - (1 - 2\sin^2 x) = 2 - 2\sin x \cos x
$$

$$
3\sin^2 x + 2\sin x \cos x = 3
$$

**Step 2:** Split into two cases:
- **Case I ($\cos x \ne 0$):** Divide both sides by $\cos^2 x$ (using $\frac{1}{\cos^2 x} = \sec^2 x = 1 + \tan^2 x$):

$$
3\tan^2 x + 2\tan x = 3(1 + \tan^2 x) \implies 2\tan x = 3 \implies \tan x = \frac{3}{2}
$$

- **Case II ($\cos x = 0$):** Then $\sin x = \pm 1$. Substituting into $3\sin^2 x + 2\sin x \cos x = 3$:

$$
3(1) + 2(\pm 1)(0) = 3
$$

This is true! Therefore, $\cos x = 0$ is a valid solution, giving:

$$
x = (2n + 1)\frac{\pi}{2}, \quad n \in I
$$

Together, the solutions are $x = (2n + 1)\frac{\pi}{2}$ or $x = n\pi + \tan^{-1}\left(\frac{3}{2}\right)$, $n \in I$.

---

## Multi-Angle Tangent Identities, Sum-to-Product, and Graphical Root Counting

![Graphs of sin(x) and cos(x) over multiple periods with pi-unit ticks on the horizontal axis](content/jee/mathematics/functions/assets/sine-cosine-graph.webp)
*Figure: Periodic graphs of sin(x) and cos(x) over π-scaled intervals, illustrating how horizontal-line intersections determine root counts.*

### Concept & Method

1. **Three-Angle Tangent Equations:** Using $\tan(A + B) = \frac{\tan A + \tan B}{1 - \tan A \tan B}$, an equation of the form $\tan A + \tan B + \tan C = \tan A \tan B \tan C$ rearranges to $\tan(A + B) = -\tan C$, provided denominators are nonzero.
2. **Sum/Difference to Product:** Expressions like $\cos A - \cos B = 0$ factor immediately via $\cos A - \cos B = -2\sin\left(\frac{A+B}{2}\right)\sin\left(\frac{A-B}{2}\right)$.
3. **Graphical Root Counting in $[0, \frac{n\pi}{2}]$:** After reducing an equation to $\cos x = k$ (with $|k| < 1$), sketch $y = \cos x$ and the horizontal line $y = k$ across intervals of length $\frac{\pi}{2}$ to count intersections without missing a boundary.

### Example 11: Three-Angle Tangent Identity Equation

Find the general solution of $\tan\theta + \tan 4\theta + \tan 7\theta = \tan\theta \tan 4\theta \tan 7\theta$.

**Idea / Strategy:** Group $\tan\theta + \tan 4\theta$ on one side and $\tan 7\theta$ on the other to form $\tan(\theta + 4\theta) = -\tan 7\theta$, then check domain exclusions.

**Step 1:** Rearrange the equation:

$$
\tan\theta + \tan 4\theta = -\tan 7\theta(1 - \tan\theta \tan 4\theta)
$$

Check if $1 - \tan\theta \tan 4\theta = 0$ is possible: if $\tan\theta \tan 4\theta = 1$, then the equation gives $\tan\theta + \tan 4\theta = 0 \implies \tan\theta = -\tan 4\theta$, so $\tan\theta \tan 4\theta = -\tan^2\theta = 1$, which has no real solution. Thus $1 - \tan\theta \tan 4\theta \ne 0$.

**Step 2:** Divide by $1 - \tan\theta \tan 4\theta$:

$$
\frac{\tan\theta + \tan 4\theta}{1 - \tan\theta \tan 4\theta} = -\tan 7\theta \implies \tan 5\theta = \tan(-7\theta)
$$

**Step 3:** Solve using $\tan A = \tan B \implies A = n\pi + B$:

$$
5\theta = n\pi - 7\theta \implies 12\theta = n\pi \implies \theta = \frac{n\pi}{12}, \quad n \in I
$$

**Step 4:** Exclude values where $\tan\theta$, $\tan 4\theta$, or $\tan 7\theta$ is undefined:
$\tan\theta$ and $\tan 7\theta$ are undefined when $\theta = (2k + 1)\frac{\pi}{2} = \frac{6(2k+1)\pi}{12}$ (i.e., when $n$ is an odd multiple of $6$).

Hence, $\theta = \frac{n\pi}{12}$, $n \in I$, where $n \ne 6(2k + 1)$, $k \in I$.

### Example 12: Converting Cotangent and Double-Angle Sine to Cosine Equality

Find the number of values of $x$ in the interval $[0, 2\pi]$ satisfying $\cot x - 2\sin 2x = 1$.

**Idea / Strategy:** Write $\cot x = \frac{\cos x}{\sin x}$ (with $\sin x \ne 0$), clear the denominator, apply product-to-sum $2\sin 2x \sin x = \cos x - \cos 3x$, and factor $\sin x = \cos 3x$.

**Step 1:** Note the domain restriction $\sin x \ne 0$ ($x \ne 0, \pi, 2\pi$). Rewrite the equation:

$$
\frac{\cos x}{\sin x} - 1 = 2\sin 2x \implies \frac{\cos x - \sin x}{\sin x} = 2\sin 2x
$$

$$
\cos x - \sin x = 2\sin 2x \sin x
$$

**Step 2:** Use $2\sin A \sin B = \cos(A - B) - \cos(A + B)$ on the RHS:

$$
\cos x - \sin x = \cos x - \cos 3x \implies \cos 3x = \sin x
$$

**Step 3:** Convert $\sin x$ to $\cos\left(\frac{\pi}{2} - x\right)$ and apply $\cos A - \cos B = -2\sin\left(\frac{A+B}{2}\right)\sin\left(\frac{A-B}{2}\right)$:

$$
\cos 3x - \cos\left(\frac{\pi}{2} - x\right) = 0 \implies \sin\left(x + \frac{\pi}{4}\right)\sin\left(2x - \frac{\pi}{4}\right) = 0
$$

Since $\sin\left(x + \frac{\pi}{4}\right) = \cos\left(\frac{\pi}{4} - x\right)$, we have:

$$
\cos\left(\frac{\pi}{4} - x\right)\sin\left(2x - \frac{\pi}{4}\right) = 0
$$

**Step 4:** Solve each factor in $[0, 2\pi]$:
- $\cos\left(\frac{\pi}{4} - x\right) = 0 \implies x - \frac{\pi}{4} = \frac{\pi}{2}, \frac{3\pi}{2} \implies x = \frac{3\pi}{4}, \frac{7\pi}{4}$ (2 solutions).
- $\sin\left(2x - \frac{\pi}{4}\right) = 0 \implies 2x - \frac{\pi}{4} = 0, \pi, 2\pi, 3\pi \implies x = \frac{\pi}{8}, \frac{5\pi}{8}, \frac{9\pi}{8}, \frac{13\pi}{8}$ (4 solutions).

None of these 6 values make $\sin x = 0$, so all **$6$** solutions are valid.

### Example 13: Graphical Root Counting in a Variable Interval

If $2\tan^2 x - 5\sec x - 1 = 0$ has $7$ distinct roots in $\left[0, \frac{n\pi}{2}\right]$, $n \in N$, find the greatest value of $n$.

**Idea / Strategy:** Convert $\tan^2 x$ to $\sec^2 x - 1$, solve the quadratic for $\sec x$, invert to $\cos x$, and count intersections of $y = \cos x$ with the horizontal line across intervals of $\frac{\pi}{2}$.

**Step 1:** Substitute $\tan^2 x = \sec^2 x - 1$:

$$
2(\sec^2 x - 1) - 5\sec x - 1 = 0 \implies 2\sec^2 x - 5\sec x - 3 = 0
$$

$$
(2\sec x + 1)(\sec x - 3) = 0 \implies \sec x = 3 \text{ or } \sec x = -\frac{1}{2}
$$

Since $|\sec x| \ge 1$, $\sec x = -\frac{1}{2}$ is rejected. Thus $\sec x = 3$, which means:

$$
\cos x = \frac{1}{3}
$$

**Step 2:** Count the roots of $\cos x = \frac{1}{3}$ starting from $x = 0$ using the graph of $y = \cos x$ and $y = \frac{1}{3}$:

| Interval | Sign / Range of $\cos x$ | Roots of $\cos x = \frac{1}{3}$ | Cumulative Roots |
| :--- | :--- | :--- | :--- |
| $\left[0, \frac{\pi}{2}\right]$ | Decreases from $1$ to $0$ | $1$ root | $1$ |
| $\left[\frac{\pi}{2}, \frac{3\pi}{2}\right]$ | $\cos x \le 0$ | $0$ roots | $1$ |
| $\left[\frac{3\pi}{2}, \frac{5\pi}{2}\right]$ | $0 \to 1 \to 0$ | $2$ roots | $3$ |
| $\left[\frac{5\pi}{2}, \frac{7\pi}{2}\right]$ | $\cos x \le 0$ | $0$ roots | $3$ |
| $\left[\frac{7\pi}{2}, \frac{9\pi}{2}\right]$ | $0 \to 1 \to 0$ | $2$ roots | $5$ |
| $\left[\frac{9\pi}{2}, \frac{11\pi}{2}\right]$ | $\cos x \le 0$ | $0$ roots | $5$ |
| $\left[\frac{11\pi}{2}, \frac{13\pi}{2}\right]$ | $0 \to 1 \to 0$ | $2$ roots | $7$ |
| $\left[\frac{13\pi}{2}, \frac{15\pi}{2}\right]$ | $\cos x \le 0$ | $0$ roots | $7$ |

The 8th root occurs just after $\frac{15\pi}{2}$ (in $\left(\frac{15\pi}{2}, \frac{17\pi}{2}\right)$). Therefore, for the interval $\left[0, \frac{n\pi}{2}\right]$ to contain *exactly* $7$ distinct roots, $\frac{n\pi}{2}$ can go all the way up to $\frac{15\pi}{2}$, giving the greatest value:

$$
n = 15
$$

---

## Quick Formula Summary

| Concept | Formula / Method | Condition / Domain |
| :--- | :--- | :--- |
| Simultaneous equations | Find common $\alpha \in [0, 2\pi)$, then $\theta = 2n\pi + \alpha$ | $n \in I$; must satisfy both equations |
| Half-angle substitution | $\sin x = \frac{2t}{1+t^2}, \; \cos x = \frac{1-t^2}{1+t^2}, \; t = \tan\frac{x}{2}$ | Check $x = (2n + 1)\pi$ separately |
| Homogeneous degree-$2$ form | Divide by $\cos^2 x$ to get quadratic in $\tan x$ | Check $\cos x = 0$ ($x = (2n+1)\frac{\pi}{2}$) separately |
| Exponential trig substitution | Set $t = a^{\cos^2 x}$ using $\sin^2 x = 1 - \cos^2 x$ | $1 \le t \le a$ (for $a > 1$) |
| Cosine difference to product | $\cos A - \cos B = -2\sin\left(\frac{A+B}{2}\right)\sin\left(\frac{A-B}{2}\right)$ | Valid for all real $A, B$ |

---

## Common Mistakes and JEE Traps

1. **Wrong:** Writing $\theta = n\pi + \frac{7\pi}{4}$ for $\tan\theta = -1$ and $\cos\theta = \frac{1}{\sqrt{2}}$.
   **Right:** Only $\tan\theta$ has period $\pi$; $\cos\theta$ has period $2\pi$. Adding $n\pi$ for $n=1$ lands in Quadrant II ($\frac{3\pi}{4}$), where $\cos\theta = -\frac{1}{\sqrt{2}}$. Always generalize common solutions with **$2n\pi$**.

2. **Wrong:** Dividing $3\sin^2 x + 2\sin x \cos x = 3$ by $\cos^2 x$ and stopping at $\tan x = \frac{3}{2}$.
   **Right:** Dividing by $\cos^2 x$ assumes $\cos x \ne 0$. You must always test $\cos x = 0$ separately here it gives $3(1) + 0 = 3$, so $x = (2n+1)\frac{\pi}{2}$ is a valid solution!

3. **Wrong:** Accepting $\tan(3x - 2x) = 1 \implies x = n\pi + \frac{\pi}{4}$ without checking the original expression.
   **Right:** At $x = n\pi + \frac{\pi}{4}$, $2x = 2n\pi + \frac{\pi}{2}$, which makes $\tan 2x$ undefined. The original equation has **no solution** ($\phi$).

4. **Wrong:** Keeping all roots obtained after squaring $\frac{\sqrt{3}}{2}\sin x - \cos x = \cos^2 x$.
   **Right:** Squaring introduces roots of $-\frac{\sqrt{3}}{2}\sin x = \cos^2 x + \cos x$ (such as $x = \frac{5\pi}{3}$). Always plug candidate roots back into the unsquared equation.

---

## Quick Check (Try It Yourself)

1. Find the most general solution of $\sin\theta = -\frac{1}{2}$ and $\tan\theta = \frac{1}{\sqrt{3}}$.

<details>
<summary>Show Answer & Explanation</summary>

In $[0, 2\pi)$:
- $\sin\theta = -\frac{1}{2} \implies \theta = \frac{7\pi}{6}, \frac{11\pi}{6}$ (Quadrants III and IV).
- $\tan\theta = \frac{1}{\sqrt{3}} \implies \theta = \frac{\pi}{6}, \frac{7\pi}{6}$ (Quadrants I and III).

The common solution in $[0, 2\pi)$ is $\theta = \frac{7\pi}{6}$. Generalizing by $2n\pi$:

$$
\theta = 2n\pi + \frac{7\pi}{6}, \quad n \in I
$$

</details>

2. How many solutions does $\sec^2 x + \tan x = 1$ have in $[0, 2\pi)$? Watch out for domain restrictions!

<details>
<summary>Show Answer & Explanation</summary>

Using $\sec^2 x = 1 + \tan^2 x$:

$$
1 + \tan^2 x + \tan x = 1 \implies \tan x(\tan x + 1) = 0
$$

So $\tan x = 0$ or $\tan x = -1$. Both $\sec x$ and $\tan x$ are defined wherever $\cos x \ne 0$, and neither $\tan x = 0$ nor $\tan x = -1$ occurs at $\cos x = 0$.
In $[0, 2\pi)$:
- $\tan x = 0 \implies x = 0, \pi$.
- $\tan x = -1 \implies x = \frac{3\pi}{4}, \frac{7\pi}{4}$.

Total: **$4$** solutions.

</details>

3. Find all values of $x \in [0, 2\pi]$ satisfying $4^{\sin^2 x} + 4^{\cos^2 x} = 5$.

<details>
<summary>Show Answer & Explanation</summary>

Let $t = 4^{\sin^2 x}$ (with $1 \le t \le 4$). Since $\cos^2 x = 1 - \sin^2 x$:

$$
t + \frac{4}{t} = 5 \implies t^2 - 5t + 4 = 0 \implies t = 1 \text{ or } t = 4
$$

- $4^{\sin^2 x} = 1 \implies \sin^2 x = 0 \implies \sin x = 0 \implies x = 0, \pi, 2\pi$.
- $4^{\sin^2 x} = 4 \implies \sin^2 x = 1 \implies \cos x = 0 \implies x = \frac{\pi}{2}, \frac{3\pi}{2}$.

Total: $5$ solutions: $0, \frac{\pi}{2}, \pi, \frac{3\pi}{2}, 2\pi$.

</details>

