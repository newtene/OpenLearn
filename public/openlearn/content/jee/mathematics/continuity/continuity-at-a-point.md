## Introduction

When you trace a curve on paper, most well-behaved functions let you draw smoothly through a point without ever lifting your pen. In JEE Calculus, **continuity at a point** turns that visual intuition into an exact algebraic test connecting limits to function values. Mastering this single-point test is essential because continuity on intervals, differentiability, and the Intermediate Value Theorem all depend on it.

**Prerequisites:** Before starting, you should be comfortable with evaluating one-sided limits (left-hand limit and right-hand limit), standard trigonometric and exponential limits (such as $\lim_{x \to 0} (1 + kx)^{1/x} = e^k$), and basic Taylor expansions of $\sin x$ and $\cos x$ around $x = 0$.

---

## Intuitive and Formal Definition of Continuity at a Point

### Intuitive Idea

A function $f(x)$ is **continuous** if a small change in the independent variable $x$ causes only a small change in the dependent variable $f(x)$, with no sudden jump or break. Naively, $f(x)$ is continuous at a fixed point $x = a$ if we can draw the graph of the function around $x = a$ without lifting the pen from the plane of the paper.

![Graph of a continuous function drawn smoothly without lifting the pen](assets/continuous-function.webp)
*Figure: A continuous curve can be traced without any break or jump.*

### Formal Definition at $x = a$

To translate "no sudden jump" into algebra, two things must happen at $x = a$:
1. As $x$ approaches $a$ from the left and from the right, $f(x)$ must approach the **same finite value** (so $\lim_{x \to a} f(x)$ exists).
2. The actual value of the function at $x = a$, namely $f(a)$, must equal that limit.

Symbolically, a function $f(x)$ is said to be **continuous at $x = a$** if $\lim_{x \to a} f(x)$ exists and is equal to $f(a)$:

$$
\lim_{x \to a} f(x) = f(a)
$$

Writing the limit in terms of $h > 0$:

$$
\lim_{h \to 0} f(a - h) = \lim_{h \to 0} f(a + h) = f(a) = \text{finite quantity}
$$

Equivalently:

$$
\left.\text{LHL}\right|_{x=a} = \left.\text{RHL}\right|_{x=a} = \left.f(x)\right|_{x=a} = \text{finite quantity}
$$

```mermaid
flowchart TD
    A["Check if x = a is in Domain(f)"] -->|"No"| B["Cannot discuss continuity at x = a"]
    A -->|"Yes"| C["Compute LHL, RHL, and f(a)"]
    C --> D{"Are LHL, RHL, and f(a) all finite and equal?"}
    D -->|"Yes"| E["f(x) is continuous at x = a"]
    D -->|"No"| F["f(x) is discontinuous at x = a"]
```

### Example 1: Checking Continuity of a Piecewise Function at $x = 1$ (Easy)

Let

$$
f(x) = \begin{cases} \sin \dfrac{x}{2}, & x < 1 \\ [x], & x \ge 1 \end{cases}
$$

where $[\cdot]$ denotes the greatest integer function. Determine whether $f(x)$ is continuous at $x = 1$.

**Idea / Strategy:** Because the formula for $f(x)$ switches at $x = 1$, compute $f(1)$, the left-hand limit $\lim_{x \to 1^-} f(x)$, and the right-hand limit $\lim_{x \to 1^+} f(x)$ separately, and check whether all three are finite and equal.

**Step 1: Domain check.**
The function is defined for all $x < 1$ and all $x \ge 1$, so $x = 1$ is in the domain of $f$.

**Step 2: Value of the function at $x = 1$.**
For $x \ge 1$, $f(x) = [x]$, so:

$$
f(1) = [1] = 1
$$

**Step 3: Right-hand limit (RHL) at $x = 1$.**
For $x \to 1^+$, $x$ is slightly greater than $1$ (e.g., $1 < x < 2$), where $[x] = 1$:

$$
\lim_{x \to 1^+} f(x) = \lim_{x \to 1^+} [x] = 1
$$

**Step 4: Left-hand limit (LHL) at $x = 1$.**
For $x < 1$, the left branch gives:

$$
\lim_{x \to 1^-} f(x) = \lim_{x \to 1^-} \sin \frac{x}{2} = \sin \frac{1}{2}
$$

*(Note: In the coaching text, this limit is evaluated as $\sin \frac{\pi}{2} = 1$, which corresponds to the branch $\sin \frac{\pi x}{2}$ and makes $\text{LHL} = \text{RHL} = f(1) = 1$, i.e., continuous at $x = 1$. With $\sin \frac{x}{2}$ literally as written, $\sin \frac{1}{2} \neq 1$, so $\text{LHL} \neq \text{RHL}$ and $f(x)$ is discontinuous at $x = 1$.)*

---

### Example 2: Testing Continuity at Multiple Boundary Points (Medium)

Discuss the continuity of

$$
f(x) = \begin{cases} |x + 1|, & x < -2 \\ 2x + 3, & -2 \le x < 0 \\ x^2 + 3, & 0 \le x < 3 \\ x^3 - 15, & x \ge 3 \end{cases}
$$

at the transition points $x = -2$, $x = 0$, and $x = 3$.

**Idea / Strategy:** First simplify $|x + 1|$ for $x < -2$. Since each piece is a polynomial on its open subinterval, $f(x)$ is automatically continuous on $(-\infty, -2)$, $(-2, 0)$, $(0, 3)$, and $(3, \infty)$. We only need to test the three boundary points $x = -2, 0, 3$.

**Step 1: Rewrite the first branch.**
For $x < -2$, we have $x + 1 < -1 < 0$, so $|x + 1| = -(x + 1) = -x - 1$.

**Step 2: Check continuity at $x = -2$.**

$$
\lim_{x \to -2^-} f(x) = \lim_{x \to -2^-} (-x - 1) = -(-2) - 1 = 1
$$

$$
\lim_{x \to -2^+} f(x) = \lim_{x \to -2^+} (2x + 3) = 2(-2) + 3 = -1
$$

Since $\text{LHL} \neq \text{RHL}$ ($1 \neq -1$), $\lim_{x \to -2} f(x)$ does not exist. Thus, $f(x)$ is **discontinuous at $x = -2$**.

**Step 3: Check continuity at $x = 0$.**

$$
\lim_{x \to 0^-} f(x) = \lim_{x \to 0^-} (2x + 3) = 3
$$

$$
\lim_{x \to 0^+} f(x) = \lim_{x \to 0^+} (x^2 + 3) = 3
$$

$$
f(0) = 0^2 + 3 = 3
$$

Since $\text{LHL} = \text{RHL} = f(0) = 3$, $f(x)$ is **continuous at $x = 0$**.

**Step 4: Check continuity at $x = 3$.**

$$
\lim_{x \to 3^-} f(x) = \lim_{x \to 3^-} (x^2 + 3) = 3^2 + 3 = 12
$$

$$
\lim_{x \to 3^+} f(x) = \lim_{x \to 3^+} (x^3 - 15) = 3^3 - 15 = 12
$$

$$
f(3) = 3^3 - 15 = 12
$$

Since $\text{LHL} = \text{RHL} = f(3) = 12$, $f(x)$ is **continuous at $x = 3$**.

Hence, $f(x)$ is continuous at all points in $\mathbb{R}$ except $x = -2$.

---

## Graphical Interpretation and Types of Discontinuity

### Continuous vs. Discontinuous Graphs (Figures 1 to 6)

Graphs make the three-part condition $\text{LHL} = \text{RHL} = f(a) = \text{finite}$ immediately visible:

![Graph showing a removable discontinuity where the limit exists but does not equal the function value](assets/removable-discontinuity.webp)
*Figure: A removable discontinuity where LHL equals RHL, but the function value at that point differs.*

![Graph showing a jump discontinuity where left-hand and right-hand limits differ](assets/jump-discontinuity.webp)
*Figure: A jump discontinuity where the left-hand limit and right-hand limit are finite but unequal.*

- **Figure (1)   Continuous at $x = a$:** The curve passes smoothly through $x = a$ with no hole, jump, or vertical asymptote.
- **Figure (2)   Continuous at $x = 0$ (even with breaks elsewhere):** A function can be discontinuous at $x = -1$ (jump) and $x = 1$ (open circle), yet still be **continuous at $x = 0$**, where the graph passes smoothly through the filled point $(0, 0)$ without lifting the pen.
- **Figures (3) to (6)   Discontinuous at $x = a$:** Whenever any part of $\text{LHL} = \text{RHL} = f(a) = \text{finite}$ fails, a discontinuity occurs.

| Graph Case | Visual Feature at $x = a$ | Algebraic Condition | Type of Discontinuity |
| :--- | :--- | :--- | :--- |
| **Figure (3)** | Left and right branches approach different heights; filled dot sits on the right branch | $\text{LHL} \neq \text{RHL}$ and $f(a) = \text{RHL}$ | Jump discontinuity (right-continuous only) |
| **Figure (4)** | Left and right branches approach different heights (both open circles); filled dot lies strictly between them | $\text{LHL} \neq \text{RHL}$ and $\text{LHL} < f(a) < \text{RHL}$ | Jump discontinuity |
| **Figure (5)** | Left and right branches meet at an open circle; filled dot is placed at a different finite height | $\text{LHL} = \text{RHL} \neq f(a)$ (both finite) | Removable discontinuity |
| **Figure (6)** | Both branches shoot upward toward $+\infty$ along a vertical line; filled dot is at a finite height | $\lim_{x \to a^-} f(x) = \lim_{x \to a^+} f(x) = +\infty$, $f(a)$ finite | Infinite discontinuity |

### Example 3: Continuity of a Product When One Factor is Discontinuous (Medium)

Let

$$
f(x) = x \quad \text{and} \quad g(x) = \begin{cases} \sin \dfrac{1}{x}, & x \neq 0 \\ 0, & x = 0 \end{cases}
$$

Examine the continuity of $g(x)$ and the product $\phi(x) = f(x)g(x)$ at $x = 0$.

**Idea / Strategy:** A discontinuous factor multiplied by a continuous factor that vanishes at $x = a$ can "absorb" the discontinuity. Check $\lim_{x \to 0} g(x)$ first, then apply the limit definition to $\phi(x) = x \sin(1/x)$.

**Step 1: Check $g(x)$ at $x = 0$.**
As $x \to 0$, $\frac{1}{x} \to \pm\infty$, so $\sin \frac{1}{x}$ oscillates infinitely between $-1$ and $1$ without settling to a single value. Thus $\lim_{x \to 0} g(x)$ does not exist, so $g(x)$ is **discontinuous at $x = 0$**.

**Step 2: Check $\phi(x) = f(x)g(x)$ at $x = 0$.**
At $x = 0$:

$$
\phi(0) = f(0)g(0) = 0 \cdot 0 = 0
$$

For $x \neq 0$, $|\sin(1/x)| \le 1$, so:

$$
-|x| \le x \sin \frac{1}{x} \le |x|
$$

As $x \to 0$, both $-|x| \to 0$ and $|x| \to 0$. By the Sandwich Theorem:

$$
\lim_{x \to 0} \phi(x) = \lim_{x \to 0} x \sin \frac{1}{x} = 0 = \phi(0)
$$

Since $\text{LHL} = \text{RHL} = \phi(0) = 0$, $\phi(x)$ is **continuous at $x = 0$** even though $g(x)$ is discontinuous at $x = 0$.

---

### Example 4: Finding Unknown Parameters Using Taylor Expansions and Exponential Limits (JEE Level)

Let

$$
f(x) = \begin{cases} \dfrac{a(1 - x \sin x) + b \cos x + 5}{x^2}, & x < 0 \\ 3, & x = 0 \\ \left(1 + \dfrac{cx + dx^3}{x^2}\right)^{1/x}, & x > 0 \end{cases}
$$

If $f(x)$ is continuous at $x = 0$, find the values of $a$, $b$, $c$, and $d$.

**Idea / Strategy:** Continuity at $x = 0$ requires $\lim_{x \to 0^-} f(x) = \lim_{x \to 0^+} f(x) = f(0) = 3$. For the left-hand limit, expand $\sin x$ and $\cos x$ in powers of $x$ and force the constant term in the numerator to vanish so the $x^2$ in the denominator cancels. For the right-hand limit, force the $1^\infty$ indeterminate form so the exponential limit exists finitely.

**Step 1: Evaluate the left-hand limit ($\lim_{x \to 0^-} f(x) = 3$).**
Recall the Taylor expansions around $x = 0$:

$$
\sin x = x - \frac{x^3}{6} + \dots \implies 1 - x \sin x = 1 - x^2 + \frac{x^4}{6} - \dots
$$

$$
\cos x = 1 - \frac{x^2}{2} + \frac{x^4}{24} - \dots
$$

Substitute these into the numerator for $x < 0$:

$$
a(1 - x \sin x) + b \cos x + 5 = (a + b + 5) + \left(-a - \frac{b}{2}\right)x^2 + \left(\frac{a}{6} + \frac{b}{24}\right)x^4 + \dots
$$

Dividing by $x^2$ and taking $x \to 0^-$:

$$
\lim_{x \to 0^-} \frac{(a + b + 5) + \left(-a - \frac{b}{2}\right)x^2 + \dots}{x^2} = 3
$$

For this limit to exist as a finite number, the constant term must be zero, and the coefficient of $x^2$ must equal $3$:

$$
a + b + 5 = 0
$$

$$
-a - \frac{b}{2} = 3
$$

Adding the two equations eliminates $a$:

$$
\frac{b}{2} + 5 = 3 \implies \frac{b}{2} = -2 \implies b = -4
$$

Substituting $b = -4$ into $a + b + 5 = 0$:

$$
a - 4 + 5 = 0 \implies a = -1
$$

**Step 2: Evaluate the right-hand limit ($\lim_{x \to 0^+} f(x) = 3$).**
For $x > 0$:

$$
\lim_{x \to 0^+} \left(1 + \frac{cx + dx^3}{x^2}\right)^{1/x} = \lim_{x \to 0^+} \left(1 + \frac{c}{x} + dx\right)^{1/x}
$$

For this limit to exist finitely, the term inside the parentheses added to $1$ must approach $0$ as $x \to 0^+$ (giving the $1^\infty$ form):

$$
\lim_{x \to 0^+} \frac{cx + dx^3}{x^2} = 0 \implies c = 0
$$

With $c = 0$, the expression simplifies to:

$$
\lim_{x \to 0^+} (1 + dx)^{1/x} = \lim_{x \to 0^+} \left[(1 + dx)^{1/(dx)}\right]^d = e^d
$$

Equating this to $f(0) = 3$:

$$
e^d = 3 \implies d = \ln 3
$$

Therefore, $a = -1$, $b = -4$, $c = 0$, and $d = \ln 3$.

---

## Domain Restriction and Isolated Points

Two critical rules govern **where** continuity at a point can even be asked:

1. **Note 1 (Domain Requirement):** Continuity of a function must be discussed **only at points which are in the domain** of the function. If $f(a)$ is not defined, we do not call $f$ continuous at $x = a$ (and in standard calculus, we only test continuity at domain points).
2. **Note 2 (Isolated Points):** If $x = a$ is an **isolated point** of the domain (meaning there is no other point of the domain in some small neighborhood around $x = a$), then $f(x)$ is **always considered to be continuous at $x = a$**. Intuitively, you cannot approach $a$ from within the domain to create a jump!

### Example 5: Continuity of a Rational-Irrational Piecewise Function (JEE Level)

If

$$
f(x) = \begin{cases} x, & x \in \mathbb{Q} \\ -x, & x \notin \mathbb{Q} \end{cases}
$$

find all points $x = a \in \mathbb{R}$ where $f(x)$ is continuous.

**Idea / Strategy:** Every neighborhood of any real number $a$ contains both rational numbers ($\mathbb{Q}$) and irrational numbers ($\mathbb{R} \setminus \mathbb{Q}$). For $\lim_{x \to a} f(x)$ to exist, the limit along rational sequences must equal the limit along irrational sequences.

**Step 1: Domain check.**
Every real number is either rational or irrational, so the domain of $f$ is $\mathbb{R}$, and no point is isolated.

**Step 2: Equate limits along rationals and irrationals at $x = a$.**

$$
\lim_{\substack{x \to a \\ x \in \mathbb{Q}}} f(x) = \lim_{x \to a} x = a
$$

$$
\lim_{\substack{x \to a \\ x \notin \mathbb{Q}}} f(x) = \lim_{x \to a} (-x) = -a
$$

For $\lim_{x \to a} f(x)$ to exist:

$$
a = -a \implies 2a = 0 \implies a = 0
$$

**Step 3: Verify at $x = 0$.**
At $a = 0$, $f(0) = 0$, and both the rational and irrational limits equal $0$. Thus, $f(x)$ is continuous **only at $x = 0$** (and discontinuous everywhere else).

---

## Quick Formula Summary

| Concept | Formula | Condition / Domain |
| :--- | :--- | :--- |
| Continuity at $x = a$ | $\lim_{x \to a} f(x) = f(a)$ | $a \in \text{Domain}(f)$ and $f(a)$ is finite |
| One-sided form ($h > 0$) | $\lim_{h \to 0} f(a - h) = \lim_{h \to 0} f(a + h) = f(a)$ | All three must exist and be finite |
| Removable discontinuity | $\text{LHL} = \text{RHL} \neq f(a)$ | Limit exists finitely, but differs from $f(a)$ |
| Jump discontinuity | $\text{LHL} \neq \text{RHL}$ | Both one-sided limits are finite but unequal |
| Infinite discontinuity | $\text{LHL}$ or $\text{RHL} = \pm\infty$ | $f(a)$ may be finite, as in Figure (6) |
| Isolated point continuity | $f$ is continuous at $x = a$ | $a$ is an isolated point of $\text{Domain}(f)$ |

---

## Common Mistakes and JEE Traps

| Common Mistake (Wrong) | Correct Approach (Right) |
| :--- | :--- |
| Checking only $\lim_{x \to a} f(x)$ exists and concluding $f$ is continuous at $x = a$. | You must ALSO verify that $f(a)$ is defined and equals $\lim_{x \to a} f(x)$ (otherwise it is a removable discontinuity, as in Figure 5). |
| Claiming an isolated point of the domain is discontinuous because LHL and RHL do not exist. | By Note 2, an isolated point $x = a$ of the domain is **always continuous**. |
| Assuming $f(x)g(x)$ must be discontinuous at $x = a$ if $g(x)$ is discontinuous at $x = a$. | If $f(x)$ is continuous with $f(a) = 0$ and $g(x)$ is bounded near $a$ (e.g., $x \sin(1/x)$ at $x = 0$), the product can still be continuous. |

---

## Quick Check (Try It Yourself)

1. For a function $f(x)$ at $x = a$, suppose $\lim_{x \to a^-} f(x) = 4$, $\lim_{x \to a^+} f(x) = 4$, and $f(a) = 7$. Is $f(x)$ continuous at $x = a$? If not, classify the discontinuity.

<details>
<summary>Show Answer & Explanation</summary>

No, $f(x)$ is **discontinuous at $x = a$** with a **removable discontinuity**. Here $\text{LHL} = \text{RHL} = 4$, so $\lim_{x \to a} f(x) = 4$ exists finitely, but $\lim_{x \to a} f(x) \neq f(a)$ since $4 \neq 7$ (corresponding to Figure 5).

</details>

2. Suppose $x = 2$ is an isolated point in the domain of a function $f(x)$, with $f(2) = 5$. What can you say about the continuity of $f(x)$ at $x = 2$?

<details>
<summary>Show Answer & Explanation</summary>

$f(x)$ is **continuous at $x = 2$**. By Note 2, any isolated point of the domain of a function is always considered continuous.

</details>

3. If $f(x) = \begin{cases} \dfrac{k(1 - \cos x)}{x^2}, & x < 0 \\ 4, & x = 0 \\ \left(1 + \dfrac{mx}{1}\right)^{1/x}, & x > 0 \end{cases}$ is continuous at $x = 0$, find $k$ and $m$.

<details>
<summary>Show Answer & Explanation</summary>

Equating $\text{LHL} = f(0) = 4$:

$$\lim_{x \to 0^-} \frac{k(1 - \cos x)}{x^2} = \lim_{x \to 0^-} \frac{k\left(\frac{x^2}{2} - \dots\right)}{x^2} = \frac{k}{2} = 4 \implies k = 8$$

Equating $\text{RHL} = f(0) = 4$:

$$\lim_{x \to 0^+} (1 + mx)^{1/x} = e^m = 4 \implies m = \ln 4$$

</details>

