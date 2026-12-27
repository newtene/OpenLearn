# Addition and Subtraction Formulas for Inverse Trigonometric Functions

## Introduction

In trigonometry, sum and difference formulas such as $\sin(A + B)$, $\cos(A - B)$, and $\tan(A + B)$ let us combine two angles into a single trigonometric ratio. In **Inverse Trigonometric Functions (ITF)**, we do the exact reverse: we combine two or more inverse trigonometric expressions each representing an angle into a single inverse trigonometric expression.

For first-time learners and JEE aspirants, there is one golden rule that separates a correct solution from a classic trap: **inverse trigonometric functions have restricted principal value ranges**. Because $\tan^{-1} x \in \left(-\frac{\pi}{2}, \frac{\pi}{2}\right)$, $\sin^{-1} x \in \left[-\frac{\pi}{2}, \frac{\pi}{2}\right]$, and $\cos^{-1} x \in [0, \pi]$, the sum of two principal angles can easily spill outside the principal range. When it does, we must adjust the formula by $\pi$ (adding or subtracting $\pi$) to bring the result back into the valid principal branch.

**Prerequisites:**
- Principal value ranges of $\sin^{-1} x$, $\cos^{-1} x$, $\tan^{-1} x$, and $\cot^{-1} x$.
- Negative-argument identities: $\sin^{-1}(-x) = -\sin^{-1} x$, $\tan^{-1}(-x) = -\tan^{-1} x$, and $\cos^{-1}(-x) = \pi - \cos^{-1} x$.
- Basic triangle conversions (for example, converting $\sin^{-1} x$ to $\tan^{-1}$ for positive $x$).

---

## Tangent Addition and Subtraction Formulas

![Graphs of arctan(x) and arccot(x) showing their principal value ranges](assets/arctan-arccot.webp)
*Figure: Principal value ranges of arctan(x) and arccot(x), explaining why adding two positive arctan angles can exceed pi/2.*

### Intuition and Derivation of $\tan^{-1} x + \tan^{-1} y$ ($x > 0, y > 0$)

Because $x > 0$ and $y > 0$, both angles $\alpha = \tan^{-1} x$ and $\beta = \tan^{-1} y$ lie in $\left(0, \frac{\pi}{2}\right)$. Their sum $\alpha + \beta$ therefore lies in $(0, \pi)$.

Taking the tangent of $\alpha + \beta$ gives:

$$
\tan(\alpha + \beta) = \frac{\tan\alpha + \tan\beta}{1 - \tan\alpha \tan\beta} = \frac{x + y}{1 - xy}
$$

Now we compare $\alpha + \beta$ against the principal range $\left(-\frac{\pi}{2}, \frac{\pi}{2}\right)$ of $\tan^{-1}$:

| Condition on $xy$ | Sign of $1 - xy$ | Interval of $\alpha + \beta$ | Formula for $\tan^{-1} x + \tan^{-1} y$ |
|---|---|---|---|
| $xy < 1$ | Positive ($> 0$) | $\left(0, \frac{\pi}{2}\right)$ | $\tan^{-1}\left(\frac{x+y}{1-xy}\right)$ |
| $xy = 1$ | Zero ($= 0$) | $\alpha + \beta = \frac{\pi}{2}$ | $\frac{\pi}{2}$ |
| $xy > 1$ | Negative ($< 0$) | $\left(\frac{\pi}{2}, \pi\right)$ | $\pi + \tan^{-1}\left(\frac{x+y}{1-xy}\right)$ |

Why do we add $\pi$ when $xy > 1$? When $xy > 1$, $\frac{x+y}{1-xy} < 0$, so $\tan^{-1}\left(\frac{x+y}{1-xy}\right)$ returns a negative angle in $\left(-\frac{\pi}{2}, 0\right)$. Adding $\pi$ shifts that angle into $\left(\frac{\pi}{2}, \pi\right)$, which is where $\alpha + \beta$ actually lives.

```mermaid
flowchart TD
    A["Evaluate tan^-1(x) + tan^-1(y) for x > 0, y > 0"] --> B{"Check product xy"}
    B -->|"xy < 1"| C["tan^-1((x + y) / (1 - xy))"]
    B -->|"xy = 1"| D["pi / 2"]
    B -->|"xy > 1"| E["pi + tan^-1((x + y) / (1 - xy))"]
```

### Formula for $\tan^{-1} x + \tan^{-1} y$ ($x > 0, y > 0$)

$$
\tan^{-1} x + \tan^{-1} y = \begin{cases} \tan^{-1}\left(\dfrac{x+y}{1-xy}\right), & x > 0, \, y > 0, \, xy < 1 \\ \pi + \tan^{-1}\left(\dfrac{x+y}{1-xy}\right), & x > 0, \, y > 0, \, xy > 1 \\ \dfrac{\pi}{2}, & x > 0, \, y > 0, \, xy = 1 \end{cases}
$$

### Example 1: Four-Term $\tan^{-1}$ Sum (Easy)

**Question:** Evaluate $\tan^{-1}\left(\frac{1}{5}\right) + \tan^{-1}\left(\frac{1}{7}\right) + \tan^{-1}\left(\frac{1}{3}\right) + \tan^{-1}\left(\frac{1}{8}\right)$.

**Idea / Strategy:** Pair the terms in twos so the fractions stay small and $xy < 1$ holds at every step, then combine the two resulting $\tan^{-1}$ terms.

**Step 1:** Combine the first two terms. Here $x = \frac{1}{5} > 0$, $y = \frac{1}{7} > 0$, and $xy = \frac{1}{35} < 1$:

$$
\tan^{-1}\left(\frac{1}{5}\right) + \tan^{-1}\left(\frac{1}{7}\right) = \tan^{-1}\left(\frac{\frac{1}{5} + \frac{1}{7}}{1 - \frac{1}{5} \cdot \frac{1}{7}}\right) = \tan^{-1}\left(\frac{\frac{12}{35}}{\frac{34}{35}}\right) = \tan^{-1}\left(\frac{6}{17}\right)
$$

**Step 2:** Combine the last two terms. Here $x = \frac{1}{3} > 0$, $y = \frac{1}{8} > 0$, and $xy = \frac{1}{24} < 1$:

$$
\tan^{-1}\left(\frac{1}{3}\right) + \tan^{-1}\left(\frac{1}{8}\right) = \tan^{-1}\left(\frac{\frac{1}{3} + \frac{1}{8}}{1 - \frac{1}{3} \cdot \frac{1}{8}}\right) = \tan^{-1}\left(\frac{\frac{11}{24}}{\frac{23}{24}}\right) = \tan^{-1}\left(\frac{11}{23}\right)
$$

**Step 3:** Combine the two results. Check $xy = \frac{6}{17} \cdot \frac{11}{23} = \frac{66}{391} < 1$:

$$
\tan^{-1}\left(\frac{6}{17}\right) + \tan^{-1}\left(\frac{11}{23}\right) = \tan^{-1}\left(\frac{\frac{6}{17} + \frac{11}{23}}{1 - \frac{6}{17} \cdot \frac{11}{23}}\right) = \tan^{-1}\left(\frac{\frac{138 + 187}{391}}{\frac{391 - 66}{391}}\right) = \tan^{-1}\left(\frac{325}{325}\right) = \tan^{-1}(1) = \frac{\pi}{4}
$$

### Example 2: Mixed Inverse Functions with $xy > 1$ (Medium)

**Question:** Prove that $\sin^{-1}\left(\frac{12}{13}\right) + \cot^{-1}\left(\frac{4}{3}\right) + \tan^{-1}\left(\frac{63}{16}\right) = \pi$.

**Idea / Strategy:** Convert every term to $\tan^{-1}$ with positive arguments using right-triangle definitions, then check whether $xy > 1$ before adding the first two terms.

**Step 1:** Convert $\sin^{-1}\left(\frac{12}{13}\right)$ and $\cot^{-1}\left(\frac{4}{3}\right)$ to $\tan^{-1}$:
- For $\sin^{-1}\left(\frac{12}{13}\right)$, the opposite side is $12$ and the hypotenuse is $13$, so the adjacent side is $\sqrt{13^2 - 12^2} = 5$. Thus $\sin^{-1}\left(\frac{12}{13}\right) = \tan^{-1}\left(\frac{12}{5}\right)$.
- Since $\frac{4}{3} > 0$, $\cot^{-1}\left(\frac{4}{3}\right) = \tan^{-1}\left(\frac{3}{4}\right)$.

So the left-hand side becomes:

$$
\text{L.H.S.} = \tan^{-1}\left(\frac{12}{5}\right) + \tan^{-1}\left(\frac{3}{4}\right) + \tan^{-1}\left(\frac{63}{16}\right)
$$

**Step 2:** Combine the first two terms. Check the product:

$$
xy = \frac{12}{5} \cdot \frac{3}{4} = \frac{9}{5} > 1
$$

Because $xy > 1$, we must use the $\pi + \tan^{-1}(\dots)$ branch:

$$
\tan^{-1}\left(\frac{12}{5}\right) + \tan^{-1}\left(\frac{3}{4}\right) = \pi + \tan^{-1}\left(\frac{\frac{12}{5} + \frac{3}{4}}{1 - \frac{12}{5} \cdot \frac{3}{4}}\right) = \pi + \tan^{-1}\left(\frac{\frac{63}{20}}{-\frac{16}{20}}\right) = \pi + \tan^{-1}\left(-\frac{63}{16}\right)
$$

**Step 3:** Using $\tan^{-1}(-u) = -\tan^{-1}(u)$ and adding the third term:

$$
\text{L.H.S.} = \pi - \tan^{-1}\left(\frac{63}{16}\right) + \tan^{-1}\left(\frac{63}{16}\right) = \pi = \text{R.H.S.}
$$

### Example 3: Solving an Equation Using $\tan^{-1}$ Addition (JEE Level)

**Question:** Find the number of values of $x$ satisfying $\tan^{-1} x + \tan^{-1}(1 - x) = \frac{3\pi}{16} \tan\left(2\tan^{-1}\frac{1}{2}\right)$.

**Idea / Strategy:** Simplify the right-hand side first using $\tan(2\theta) = \frac{2\tan\theta}{1 - \tan^2\theta}$, then take the tangent of both sides and verify all candidate roots in the original equation.

**Step 1:** Simplify the right-hand side. Let $\theta = \tan^{-1}\left(\frac{1}{2}\right)$, so $\tan\theta = \frac{1}{2}$:

$$
\tan\left(2\tan^{-1}\frac{1}{2}\right) = \tan(2\theta) = \frac{2\left(\frac{1}{2}\right)}{1 - \left(\frac{1}{2}\right)^2} = \frac{1}{\frac{3}{4}} = \frac{4}{3}
$$

Therefore, the equation becomes:

$$
\tan^{-1} x + \tan^{-1}(1 - x) = \frac{3\pi}{16} \cdot \frac{4}{3} = \frac{\pi}{4}
$$

**Step 2:** Take the tangent of both sides (noting that $\tan\left(\frac{\pi}{4}\right) = 1$):

$$
\frac{x + (1 - x)}{1 - x(1 - x)} = 1 \implies \frac{1}{1 - x + x^2} = 1
$$

$$
1 - x + x^2 = 1 \implies x^2 - x = 0 \implies x(x - 1) = 0 \implies x = 0 \text{ or } x = 1
$$

**Step 3:** Domain and edge-case check in the original equation:
- For $x = 0$: $\tan^{-1}(0) + \tan^{-1}(1) = 0 + \frac{\pi}{4} = \frac{\pi}{4}$ (valid).
- For $x = 1$: $\tan^{-1}(1) + \tan^{-1}(0) = \frac{\pi}{4} + 0 = \frac{\pi}{4}$ (valid).

Hence, there are **$2$** values of $x$ satisfying the equation.

---

## Tangent Subtraction and Three-Term Addition Formulas

### Intuition and Formulas

For $x > 0$ and $y > 0$, both $\alpha = \tan^{-1} x$ and $\beta = \tan^{-1} y$ lie in $\left(0, \frac{\pi}{2}\right)$. Their difference $\alpha - \beta$ always lies strictly inside $\left(-\frac{\pi}{2}, \frac{\pi}{2}\right)$ the principal range of $\tan^{-1}$! Because $\alpha - \beta$ can never leave the principal branch, **there is no $\pi$ adjustment needed for $\tan^{-1} x - \tan^{-1} y$**:

$$
\tan^{-1} x - \tan^{-1} y = \tan^{-1}\left(\frac{x - y}{1 + xy}\right), \quad x > 0, \, y > 0
$$

For three positive numbers $x, y, z > 0$, applying the addition formula twice gives the three-term formula whenever the sum of the three angles stays below $\frac{\pi}{2}$ (which happens when $xy + yz + zx < 1$):

$$
\tan^{-1} x + \tan^{-1} y + \tan^{-1} z = \tan^{-1}\left(\frac{x + y + z - xyz}{1 - xy - yz - zx}\right), \quad x, y, z > 0, \, xy + yz + zx < 1
$$

### Example 4: Telescoping Series Using $\tan^{-1} x - \tan^{-1} y$ (Medium)

**Question:** Find the value of $\sum_{n=1}^{\infty} \tan^{-1}\left(\frac{1}{n^2 - n + 1}\right)$.

**Idea / Strategy:** Rewrite the denominator as $1 + n(n-1)$ and the numerator as $n - (n-1)$ so each term splits via $\tan^{-1} x - \tan^{-1} y$.

**Step 1:** Rewrite the $n$-th term $T_n$:

$$
T_n = \tan^{-1}\left(\frac{1}{1 + n(n - 1)}\right) = \tan^{-1}\left(\frac{n - (n - 1)}{1 + n(n - 1)}\right)
$$

For $n \ge 1$, $n > 0$ and $n - 1 \ge 0$, so by the subtraction formula:

$$
T_n = \tan^{-1}(n) - \tan^{-1}(n - 1)
$$

**Step 2:** Write out the partial sum $S_n = \sum_{k=1}^{n} T_k$:
- $T_1 = \tan^{-1}(1) - \tan^{-1}(0)$
- $T_2 = \tan^{-1}(2) - \tan^{-1}(1)$
- $\dots$
- $T_n = \tan^{-1}(n) - \tan^{-1}(n - 1)$

All intermediate terms cancel, leaving:

$$
S_n = \tan^{-1}(n) - \tan^{-1}(0) = \tan^{-1}(n)
$$

**Step 3:** Take the limit as $n \to \infty$:

$$
S_{\infty} = \lim_{n \to \infty} \tan^{-1}(n) = \frac{\pi}{2}
$$

### Example 5: Shifted Telescoping Series with $xy > 1$ at the End (JEE Level)

**Question:** Evaluate $\sum_{r=1}^{\infty} \tan^{-1}\left(\frac{2}{(r + 1)^2}\right)$.

**Idea / Strategy:** Express $(r+1)^2 = 1 + r(r+2)$ and $2 = (r+2) - r$ to telescope the series with a gap of $2$, then carefully combine the surviving terms at infinity.

**Step 1:** Factor the $r$-th term:

$$
T_r = \tan^{-1}\left(\frac{2}{r^2 + 2r + 1}\right) = \tan^{-1}\left(\frac{(r + 2) - r}{1 + r(r + 2)}\right) = \tan^{-1}(r + 2) - \tan^{-1}(r)
$$

**Step 2:** Sum from $r = 1$ to $n$:

$$
S_n = \left(\tan^{-1} 3 - \tan^{-1} 1\right) + \left(\tan^{-1} 4 - \tan^{-1} 2\right) + \left(\tan^{-1} 5 - \tan^{-1} 3\right) + \dots + \left(\tan^{-1}(n + 2) - \tan^{-1} n\right)
$$

Canceling overlapping terms gives:

$$
S_n = \tan^{-1}(n + 1) + \tan^{-1}(n + 2) - \tan^{-1}(1) - \tan^{-1}(2)
$$

**Step 3:** Take $n \to \infty$ and simplify using $\tan^{-1} x + \tan^{-1} y$ with $xy > 1$:

$$
S_{\infty} = \frac{\pi}{2} + \frac{\pi}{2} - \left(\tan^{-1} 1 + \tan^{-1} 2\right) = \pi - \left[\pi + \tan^{-1}\left(\frac{1 + 2}{1 - 1 \cdot 2}\right)\right]
$$

$$
S_{\infty} = -\tan^{-1}(-3) = \tan^{-1}(3)
$$

---

## Sine Addition and Subtraction Formulas

![Graphs of arcsin(x) and arccos(x) with y-axis in multiples of pi](assets/arcsin-arccos.webp)
*Figure: Principal value branches of arcsin(x) in [-pi/2, pi/2] and arccos(x) in [0, pi], illustrating why arcsin(x) + arcsin(y) requires a pi - arcsin(...) adjustment when x^2 + y^2 > 1.*

### Intuition and Derivation of $\sin^{-1} x \pm \sin^{-1} y$ ($x > 0, y > 0$)

Let $\alpha = \sin^{-1} x$ and $\beta = \sin^{-1} y$ with $x, y \in (0, 1]$. Then $\alpha, \beta \in \left(0, \frac{\pi}{2}\right]$, so $\cos\alpha = \sqrt{1 - x^2} \ge 0$ and $\cos\beta = \sqrt{1 - y^2} \ge 0$.

Using $\sin(\alpha + \beta) = \sin\alpha\cos\beta + \cos\alpha\sin\beta$:

$$
\sin(\alpha + \beta) = x\sqrt{1 - y^2} + y\sqrt{1 - x^2}
$$

The sum $\alpha + \beta$ lies in $(0, \pi]$, whereas the principal range of $\sin^{-1}$ is $\left[-\frac{\pi}{2}, \frac{\pi}{2}\right]$. When does $\alpha + \beta$ cross $\frac{\pi}{2}$?

$$
\alpha + \beta \le \frac{\pi}{2} \iff \alpha \le \frac{\pi}{2} - \beta \iff \sin\alpha \le \cos\beta \iff x \le \sqrt{1 - y^2} \iff x^2 + y^2 \le 1
$$

- If $x^2 + y^2 \le 1$, then $\alpha + \beta \in \left(0, \frac{\pi}{2}\right]$, so $\alpha + \beta = \sin^{-1}\left(x\sqrt{1 - y^2} + y\sqrt{1 - x^2}\right)$.
- If $x^2 + y^2 > 1$, then $\alpha + \beta \in \left(\frac{\pi}{2}, \pi\right]$, so $\pi - (\alpha + \beta) \in \left[0, \frac{\pi}{2}\right)$, giving $\alpha + \beta = \pi - \sin^{-1}\left(x\sqrt{1 - y^2} + y\sqrt{1 - x^2}\right)$.

For the difference $\alpha - \beta$, since $\alpha, \beta \in \left(0, \frac{\pi}{2}\right]$, we always have $\alpha - \beta \in \left(-\frac{\pi}{2}, \frac{\pi}{2}\right)$, so no $\pi$ adjustment is needed.

### Formulas for $\sin^{-1} x \pm \sin^{-1} y$ ($x > 0, y > 0$)

$$
\sin^{-1} x + \sin^{-1} y = \begin{cases} \sin^{-1}\left(x\sqrt{1 - y^2} + y\sqrt{1 - x^2}\right), & x > 0, \, y > 0, \, x^2 + y^2 \le 1 \\ \pi - \sin^{-1}\left(x\sqrt{1 - y^2} + y\sqrt{1 - x^2}\right), & x > 0, \, y > 0, \, x^2 + y^2 > 1 \end{cases}
$$

$$
\sin^{-1} x - \sin^{-1} y = \sin^{-1}\left(x\sqrt{1 - y^2} - y\sqrt{1 - x^2}\right), \quad x > 0, \, y > 0
$$

### Example 6: Sum of Two $\sin^{-1}$ Terms with $x^2 + y^2 \le 1$ (Easy)

**Question:** Prove that $\sin^{-1}\left(\frac{5}{13}\right) + \sin^{-1}\left(\frac{3}{5}\right) = \sin^{-1}\left(\frac{56}{65}\right)$.

**Idea / Strategy:** Check $x^2 + y^2$ first to select the right branch of the $\sin^{-1} x + \sin^{-1} y$ formula, then compute $\sqrt{1 - x^2}$ and $\sqrt{1 - y^2}$.

**Step 1:** Check the condition on $x = \frac{5}{13} > 0$ and $y = \frac{3}{5} > 0$:

$$
x^2 + y^2 = \left(\frac{5}{13}\right)^2 + \left(\frac{3}{5}\right)^2 = \frac{25}{169} + \frac{9}{25} = \frac{625 + 1521}{4225} = \frac{2146}{4225} \le 1
$$

**Step 2:** Since $x^2 + y^2 \le 1$, apply the first branch:

$$
\sin^{-1}\left(\frac{5}{13}\right) + \sin^{-1}\left(\frac{3}{5}\right) = \sin^{-1}\left(\frac{5}{13}\sqrt{1 - \frac{9}{25}} + \frac{3}{5}\sqrt{1 - \frac{25}{169}}\right)
$$

$$
= \sin^{-1}\left(\frac{5}{13} \cdot \frac{4}{5} + \frac{3}{5} \cdot \frac{12}{13}\right) = \sin^{-1}\left(\frac{20 + 36}{65}\right) = \sin^{-1}\left(\frac{56}{65}\right)
$$

### Example 7: Comparing $\sin^{-1}$ Sum When $x^2 + y^2 > 1$ (Medium)

**Question:** Evaluate $\sin^{-1}\left(\frac{4}{5}\right) + \sin^{-1}\left(\frac{12}{13}\right)$ as a single expression.

**Idea / Strategy:** Test $x^2 + y^2$ against $1$; since it exceeds $1$, use the $\pi - \sin^{-1}(\dots)$ branch.

**Step 1:** Check $x^2 + y^2$ for $x = \frac{4}{5}$ and $y = \frac{12}{13}$:

$$
x^2 + y^2 = \frac{16}{25} + \frac{144}{169} = \frac{2704 + 3600}{4225} = \frac{6304}{4225} > 1
$$

**Step 2:** Apply the second branch:

$$
\sin^{-1}\left(\frac{4}{5}\right) + \sin^{-1}\left(\frac{12}{13}\right) = \pi - \sin^{-1}\left(\frac{4}{5}\sqrt{1 - \frac{144}{169}} + \frac{12}{13}\sqrt{1 - \frac{16}{25}}\right)
$$

$$
= \pi - \sin^{-1}\left(\frac{4}{5} \cdot \frac{5}{13} + \frac{12}{13} \cdot \frac{3}{5}\right) = \pi - \sin^{-1}\left(\frac{20 + 36}{65}\right) = \pi - \sin^{-1}\left(\frac{56}{65}\right)
$$

---

## Cosine Addition and Subtraction Formulas

### Intuition and Derivation of $\cos^{-1} x \pm \cos^{-1} y$ ($x > 0, y > 0$)

Let $\alpha = \cos^{-1} x$ and $\beta = \cos^{-1} y$ with $x, y \in (0, 1]$. Both $\alpha, \beta$ lie in $\left[0, \frac{\pi}{2}\right)$, so $\sin\alpha = \sqrt{1 - x^2} \ge 0$ and $\sin\beta = \sqrt{1 - y^2} \ge 0$.

- For the sum $\alpha + \beta$: Since $\alpha, \beta \in \left[0, \frac{\pi}{2}\right)$, we have $\alpha + \beta \in [0, \pi)$, which is **already inside the principal range $[0, \pi]$ of $\cos^{-1}$**! Therefore, $\cos^{-1} x + \cos^{-1} y$ needs only one formula.
- For the difference $\alpha - \beta$: Because $\cos^{-1}$ is a **strictly decreasing** function, $x < y \iff \alpha > \beta \iff \alpha - \beta > 0$ (which lies in $[0, \frac{\pi}{2})$), whereas $x > y \iff \alpha < \beta \iff \alpha - \beta < 0$ (which is negative, so we need a minus sign outside $\cos^{-1}$).

### Formulas for $\cos^{-1} x \pm \cos^{-1} y$ ($x > 0, y > 0$)

$$
\cos^{-1} x + \cos^{-1} y = \cos^{-1}\left(xy - \sqrt{1 - x^2}\sqrt{1 - y^2}\right), \quad x > 0, \, y > 0
$$

$$
\cos^{-1} x - \cos^{-1} y = \begin{cases} \cos^{-1}\left(xy + \sqrt{1 - x^2}\sqrt{1 - y^2}\right), & x < y, \, x, y > 0 \\ -\cos^{-1}\left(xy + \sqrt{1 - x^2}\sqrt{1 - y^2}\right), & x > y, \, x, y > 0 \end{cases}
$$

### Example 8: Evaluating $\cos^{-1} x + \cos^{-1} y$ and $\cos^{-1} x - \cos^{-1} y$ (Easy)

**Question:** Evaluate $\cos^{-1}\left(\frac{4}{5}\right) + \cos^{-1}\left(\frac{12}{13}\right)$ and $\cos^{-1}\left(\frac{4}{5}\right) - \cos^{-1}\left(\frac{12}{13}\right)$.

**Idea / Strategy:** Both arguments are positive. For the sum, apply the single $\cos^{-1} x + \cos^{-1} y$ formula directly; for the difference, compare $x = \frac{4}{5}$ and $y = \frac{12}{13}$ to choose the sign.

**Step 1 (Sum):** Compute $\sqrt{1 - x^2} = \frac{3}{5}$ and $\sqrt{1 - y^2} = \frac{5}{13}$:

$$
\cos^{-1}\left(\frac{4}{5}\right) + \cos^{-1}\left(\frac{12}{13}\right) = \cos^{-1}\left(\frac{4}{5} \cdot \frac{12}{13} - \frac{3}{5} \cdot \frac{5}{13}\right) = \cos^{-1}\left(\frac{48 - 15}{65}\right) = \cos^{-1}\left(\frac{33}{65}\right)
$$

**Step 2 (Difference):** Compare $x = \frac{4}{5} = \frac{52}{65}$ and $y = \frac{12}{13} = \frac{60}{65}$. Since $x < y$, we use the positive branch:

$$
\cos^{-1}\left(\frac{4}{5}\right) - \cos^{-1}\left(\frac{12}{13}\right) = \cos^{-1}\left(\frac{4}{5} \cdot \frac{12}{13} + \frac{3}{5} \cdot \frac{5}{13}\right) = \cos^{-1}\left(\frac{48 + 15}{65}\right) = \cos^{-1}\left(\frac{63}{65}\right)
$$

---

## Handling Negative Arguments (Property 3/4 First)

Every formula in Property 6 assumes $x > 0$ and $y > 0$. If any argument is negative, **first apply the negative-argument identities** to convert all arguments to positive values, and then apply Property 6:

- $\sin^{-1}(-x) = -\sin^{-1} x$ for $x \in [-1, 1]$
- $\tan^{-1}(-x) = -\tan^{-1} x$ for $x \in \mathbb{R}$
- $\cos^{-1}(-x) = \pi - \cos^{-1} x$ for $x \in [-1, 1]$
- $\cot^{-1}(-x) = \pi - \cot^{-1} x$ for $x \in \mathbb{R}$

### Example 9: Evaluating Expressions with Negative Arguments (Easy)

**Question:** Find the value of $\tan^{-1}(1) + \cos^{-1}\left(-\frac{1}{2}\right) + \sin^{-1}\left(-\frac{1}{2}\right)$.

**Idea / Strategy:** Pull out the negative signs first using $\cos^{-1}(-x) = \pi - \cos^{-1} x$ and $\sin^{-1}(-x) = -\sin^{-1} x$, then evaluate each principal angle.

**Step 1:** Apply negative-argument identities:

$$
\cos^{-1}\left(-\frac{1}{2}\right) = \pi - \cos^{-1}\left(\frac{1}{2}\right) = \pi - \frac{\pi}{3} = \frac{2\pi}{3}
$$

$$
\sin^{-1}\left(-\frac{1}{2}\right) = -\sin^{-1}\left(\frac{1}{2}\right) = -\frac{\pi}{6}
$$

**Step 2:** Sum all three terms:

$$
\tan^{-1}(1) + \cos^{-1}\left(-\frac{1}{2}\right) + \sin^{-1}\left(-\frac{1}{2}\right) = \frac{\pi}{4} + \frac{2\pi}{3} - \frac{\pi}{6} = \frac{\pi}{4} + \frac{\pi}{2} = \frac{3\pi}{4}
$$

---

## Quick Formula Summary

| Concept | Formula | Condition / Domain |
|---|---|---|
| $\tan^{-1} x + \tan^{-1} y$ | $\tan^{-1}\left(\frac{x+y}{1-xy}\right)$ | $x > 0, \, y > 0, \, xy < 1$ |
| $\tan^{-1} x + \tan^{-1} y$ | $\pi + \tan^{-1}\left(\frac{x+y}{1-xy}\right)$ | $x > 0, \, y > 0, \, xy > 1$ |
| $\tan^{-1} x + \tan^{-1} y$ | $\frac{\pi}{2}$ | $x > 0, \, y > 0, \, xy = 1$ |
| $\tan^{-1} x - \tan^{-1} y$ | $\tan^{-1}\left(\frac{x-y}{1+xy}\right)$ | $x > 0, \, y > 0$ |
| $\tan^{-1} x + \tan^{-1} y + \tan^{-1} z$ | $\tan^{-1}\left(\frac{x+y+z-xyz}{1-xy-yz-zx}\right)$ | $x, y, z > 0, \, xy + yz + zx < 1$ |
| $\sin^{-1} x + \sin^{-1} y$ | $\sin^{-1}\left(x\sqrt{1-y^2} + y\sqrt{1-x^2}\right)$ | $x > 0, \, y > 0, \, x^2 + y^2 \le 1$ |
| $\sin^{-1} x + \sin^{-1} y$ | $\pi - \sin^{-1}\left(x\sqrt{1-y^2} + y\sqrt{1-x^2}\right)$ | $x > 0, \, y > 0, \, x^2 + y^2 > 1$ |
| $\sin^{-1} x - \sin^{-1} y$ | $\sin^{-1}\left(x\sqrt{1-y^2} - y\sqrt{1-x^2}\right)$ | $x > 0, \, y > 0$ |
| $\cos^{-1} x + \cos^{-1} y$ | $\cos^{-1}\left(xy - \sqrt{1-x^2}\sqrt{1-y^2}\right)$ | $x > 0, \, y > 0$ |
| $\cos^{-1} x - \cos^{-1} y$ | $\cos^{-1}\left(xy + \sqrt{1-x^2}\sqrt{1-y^2}\right)$ | $0 < x < y$ |
| $\cos^{-1} x - \cos^{-1} y$ | $-\cos^{-1}\left(xy + \sqrt{1-x^2}\sqrt{1-y^2}\right)$ | $0 < y < x$ |

---

## Common Mistakes and JEE Traps

1. **Forgetting to check $xy > 1$ in $\tan^{-1} x + \tan^{-1} y$:**
   - **Wrong:** $\tan^{-1}(2) + \tan^{-1}(3) = \tan^{-1}\left(\frac{2+3}{1-6}\right) = \tan^{-1}(-1) = -\frac{\pi}{4}$. (Adding two positive angles cannot give a negative angle!)
   - **Right:** Since $xy = 6 > 1$, use $\pi + \tan^{-1}(-1) = \pi - \frac{\pi}{4} = \frac{3\pi}{4}$.

2. **Forgetting to check $x^2 + y^2 > 1$ in $\sin^{-1} x + \sin^{-1} y$:**
   - **Wrong:** Writing $\sin^{-1}\left(\frac{4}{5}\right) + \sin^{-1}\left(\frac{12}{13}\right) = \sin^{-1}\left(\frac{56}{65}\right)$.
   - **Right:** Because $\left(\frac{4}{5}\right)^2 + \left(\frac{12}{13}\right)^2 > 1$, the sum is obtuse, so it equals $\pi - \sin^{-1}\left(\frac{56}{65}\right)$.

3. **Sign error in $\cos^{-1} x - \cos^{-1} y$:**
   - **Wrong:** Assuming $\cos^{-1} x - \cos^{-1} y$ is positive when $x > y$.
   - **Right:** Because $\cos^{-1}$ is decreasing, $x > y$ means $\cos^{-1} x < \cos^{-1} y$, so $\cos^{-1} x - \cos^{-1} y = -\cos^{-1}\left(xy + \sqrt{1-x^2}\sqrt{1-y^2}\right)$.

4. **Plugging negative $x$ or $y$ directly into Property 6:**
   - **Wrong:** Using $\cos^{-1}\left(-\frac{1}{2}\right) + \cos^{-1}\left(\frac{1}{2}\right)$ directly in the $x, y > 0$ formula without converting $-\frac{1}{2}$.
   - **Right:** First rewrite $\cos^{-1}\left(-\frac{1}{2}\right) = \pi - \cos^{-1}\left(\frac{1}{2}\right)$, then simplify.

---

## Quick Check (Try It Yourself)

### Question 1
Evaluate $\tan^{-1}(2) + \tan^{-1}(3) + \tan^{-1}(1)$.

<details>
<summary>Show Answer & Explanation</summary>

Here $x = 2 > 0$, $y = 3 > 0$, and $xy = 6 > 1$. Using the $xy > 1$ branch:

$$\tan^{-1}(2) + \tan^{-1}(3) = \pi + \tan^{-1}\left(\frac{2 + 3}{1 - 2 \cdot 3}\right) = \pi + \tan^{-1}(-1) = \pi - \frac{\pi}{4} = \frac{3\pi}{4}$$

Adding $\tan^{-1}(1) = \frac{\pi}{4}$ gives:

$$\frac{3\pi}{4} + \frac{\pi}{4} = \pi$$

</details>

### Question 2
Evaluate $\sin^{-1}\left(\frac{3}{5}\right) - \sin^{-1}\left(\frac{8}{17}\right)$.

<details>
<summary>Show Answer & Explanation</summary>

Since $x = \frac{3}{5} > 0$ and $y = \frac{8}{17} > 0$, apply $\sin^{-1} x - \sin^{-1} y = \sin^{-1}\left(x\sqrt{1 - y^2} - y\sqrt{1 - x^2}\right)$:

$$\sin^{-1}\left(\frac{3}{5} \cdot \frac{15}{17} - \frac{8}{17} \cdot \frac{4}{5}\right) = \sin^{-1}\left(\frac{45 - 32}{85}\right) = \sin^{-1}\left(\frac{13}{85}\right)$$

</details>

### Question 3
Evaluate $\cos^{-1}\left(\frac{12}{13}\right) - \cos^{-1}\left(\frac{4}{5}\right)$.

<details>
<summary>Show Answer & Explanation</summary>

Here $x = \frac{12}{13} = \frac{60}{65}$ and $y = \frac{4}{5} = \frac{52}{65}$. Since $x > y > 0$, we use the $x > y$ branch:

$$\cos^{-1}\left(\frac{12}{13}\right) - \cos^{-1}\left(\frac{4}{5}\right) = -\cos^{-1}\left(\frac{12}{13} \cdot \frac{4}{5} + \frac{5}{13} \cdot \frac{3}{5}\right) = -\cos^{-1}\left(\frac{48 + 15}{65}\right) = -\cos^{-1}\left(\frac{63}{65}\right)$$

</details>

