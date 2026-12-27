# Summation of Inverse Trigonometric Series

## Introduction

Inverse trigonometric series appear frequently in JEE Main and Advanced because they combine algebraic manipulation, domain awareness, and telescoping cancellation into a single problem. At first glance, a sum like $\sum_{n=1}^{\infty} \tan^{-1}\left(\frac{1}{n^2 - n + 1}\right)$ looks impossible to evaluate term by term there is no simple addition rule for dozens of different $\tan^{-1}$ angles!

The breakthrough is **telescoping** (think of a collapsible spyglass or a row of falling dominoes): if we rewrite each term $T_n$ as a difference $f(n) - f(n-1)$ of two consecutive angles, then adjacent terms cancel in pairs when we add them up, leaving only the first and last terms.

Before diving in, make sure you are comfortable with:
- Principal value ranges of $\sin^{-1} x \in \left[-\frac{\pi}{2}, \frac{\pi}{2}\right]$, $\tan^{-1} x \in \left(-\frac{\pi}{2}, \frac{\pi}{2}\right)$, and $\cot^{-1} x \in (0, \pi)$.
- The complementary angle identity $\tan^{-1} x + \cot^{-1} x = \frac{\pi}{2}$ for $x \in \mathbb{R}$, and $\tan^{-1}\left(\frac{1}{x}\right) = \cot^{-1} x$ for $x > 0$.
- The addition and subtraction formulas for $\tan^{-1} x \pm \tan^{-1} y$.

```mermaid
flowchart TD
    A["Given general term T_n = tan^-1(N / D)"] --> B["Rewrite denominator D as 1 + u_n * v_n"]
    B --> C{"Does numerator N equal u_n - v_n?"}
    C -- Yes --> D["Split into tan^-1(u_n) - tan^-1(v_n)"]
    C -- No --> E["Divide N and D by a constant k to get 1 + u_n * v_n"]
    E --> D
    D --> F["Write out n = 1, 2, ..., N and cancel adjacent terms"]
    F --> G["Combine surviving terms (check uv < 1 vs uv > 1!)"]
```

---

## Comparing Inverse Trigonometric Expressions Using Monotonicity

Before summing long series, you often need to compare or bound inverse trigonometric expressions. Because $\sin^{-1} x$ and $\tan^{-1} x$ are strictly increasing functions on their domains, they preserve inequalities:

![Graph of y = arctan(x) showing it is strictly increasing with horizontal asymptotes](assets/arctan-curve.webp)
*Figure: The graph of $y = \tan^{-1} x$ is strictly increasing over all real numbers, which justifies preserving inequalities when comparing values.*

- For $x, y \in \mathbb{R}$:
  

$$
x > y \iff \tan^{-1} x > \tan^{-1} y
$$

- For $x, y \in [-1, 1]$:
  

$$
x > y \iff \sin^{-1} x > \sin^{-1} y
$$

When a term has a multiplier like $3\sin^{-1} x$, we can also convert it into a single $\sin^{-1}$ expression using the triple-angle identity:

$$
3\sin^{-1} x = \sin^{-1}(3x - 4x^3), \quad \text{for } |x| \le \frac{1}{2}
$$

### Example 1: Comparing $2\tan^{-1}(2\sqrt{2} - 1)$ and $3\sin^{-1}(1/3) + \sin^{-1}(3/5)$

If $A = 2\tan^{-1}(2\sqrt{2} - 1)$ and $B = 3\sin^{-1}\left(\frac{1}{3}\right) + \sin^{-1}\left(\frac{3}{5}\right)$, show that $A > B$.

**Idea / Strategy:** Use $\frac{2\pi}{3}$ as a benchmark! Show $A > \frac{2\pi}{3}$ using the monotonicity of $\tan^{-1} x$, and show $B < \frac{2\pi}{3}$ by bounding each of its two terms below $\frac{\pi}{3}$ using $3\sin^{-1} x = \sin^{-1}(3x - 4x^3)$ and the monotonicity of $\sin^{-1} x$.

**Step 1: Bound $A$ from below.**
Approximate $2\sqrt{2} - 1$: since $\sqrt{2} \approx 1.414$, we have $2\sqrt{2} - 1 \approx 2.828 - 1 = 1.828$.
Compare $1.828$ with $\sqrt{3} \approx 1.732$:

$$
2\sqrt{2} - 1 > \sqrt{3}
$$

Since $\tan^{-1} x$ is strictly increasing on $\mathbb{R}$:

$$
\tan^{-1}(2\sqrt{2} - 1) > \tan^{-1}(\sqrt{3}) = \frac{\pi}{3}
$$

Multiplying both sides by $2$:

$$
A = 2\tan^{-1}(2\sqrt{2} - 1) > \frac{2\pi}{3}
$$

**Step 2: Bound the first term of $B$, namely $3\sin^{-1}\left(\frac{1}{3}\right)$.**
Notice that $\frac{1}{3} < \frac{1}{2}$, so the triple-angle formula $3\sin^{-1} x = \sin^{-1}(3x - 4x^3)$ applies without any branch shift (and $\sin^{-1}(1/3) < \sin^{-1}(1/2) = \frac{\pi}{6} \implies 3\sin^{-1}(1/3) < \frac{\pi}{2}$):

$$
3\sin^{-1}\left(\frac{1}{3}\right) = \sin^{-1}\left(3 \cdot \frac{1}{3} - 4\left(\frac{1}{3}\right)^3\right) = \sin^{-1}\left(1 - \frac{4}{27}\right) = \sin^{-1}\left(\frac{23}{27}\right)
$$

Now compare $\frac{23}{27} \approx 0.852$ with $\frac{\sqrt{3}}{2} \approx 0.866$:

$$
\frac{23}{27} < \frac{\sqrt{3}}{2}
$$

Since $\sin^{-1} x$ is strictly increasing on $[-1, 1]$:

$$
3\sin^{-1}\left(\frac{1}{3}\right) = \sin^{-1}\left(\frac{23}{27}\right) < \sin^{-1}\left(\frac{\sqrt{3}}{2}\right) = \frac{\pi}{3}
$$

**Step 3: Bound the second term of $B$, namely $\sin^{-1}\left(\frac{3}{5}\right)$.**
Since $\frac{3}{5} = 0.6 < 0.866 \approx \frac{\sqrt{3}}{2}$:

$$
\sin^{-1}\left(\frac{3}{5}\right) < \sin^{-1}\left(\frac{\sqrt{3}}{2}\right) = \frac{\pi}{3}
$$

**Step 4: Combine the bounds for $B$ and conclude.**
Adding the two inequalities for $B$:

$$
B = 3\sin^{-1}\left(\frac{1}{3}\right) + \sin^{-1}\left(\frac{3}{5}\right) < \frac{\pi}{3} + \frac{\pi}{3} = \frac{2\pi}{3}
$$

Since $A > \frac{2\pi}{3}$ and $B < \frac{2\pi}{3}$, we conclude that $A > B$.

---

## The Telescoping Difference Identity for $\tan^{-1}$

The workhorse of inverse trigonometric series is the difference identity:

![Geometric diagram illustrating arctan(1/2) = arctan(1/3) + arctan(1/7) and arctan(1/2) + arctan(1/3) = pi/4](assets/arctan-areas.webp)
*Figure: Geometric interpretation of arctangent addition and subtraction identities using triangle areas.*

$$
\tan^{-1} x - \tan^{-1} y = \tan^{-1}\left(\frac{x - y}{1 + xy}\right), \quad \text{where } x > 0, \; y > 0
$$

(More generally, it holds whenever $xy > -1$, and in series problems we almost always ensure $x \ge 0$ and $y \ge 0$ so $1 + xy \ge 1 > 0$.)

**Proof:**
Let $\alpha = \tan^{-1} x$ and $\beta = \tan^{-1} y$. Since $x > 0$ and $y > 0$, both $\alpha, \beta \in \left(0, \frac{\pi}{2}\right)$, which guarantees that their difference lies in the principal range of $\tan^{-1}$:

$$
-\frac{\pi}{2} < \alpha - \beta < \frac{\pi}{2}
$$

Taking the tangent of $\alpha - \beta$:

$$
\tan(\alpha - \beta) = \frac{\tan \alpha - \tan \beta}{1 + \tan \alpha \tan \beta} = \frac{x - y}{1 + xy}
$$

Because $\alpha - \beta \in \left(-\frac{\pi}{2}, \frac{\pi}{2}\right)$, applying $\tan^{-1}$ to both sides gives:

$$
\alpha - \beta = \tan^{-1}\left(\frac{x - y}{1 + xy}\right) \implies \tan^{-1} x - \tan^{-1} y = \tan^{-1}\left(\frac{x - y}{1 + xy}\right)
$$

**How to spot the split in any $T_n$:**
1. Look at the denominator $D$ inside $\tan^{-1}\left(\frac{N}{D}\right)$ and force a "$1 + \text{product}$" structure: write $D = 1 + (D - 1)$.
2. Factor $D - 1$ into two factors $u_n \cdot v_n$ such that $u_n - v_n = N$.
3. Replace $T_n$ with $\tan^{-1}(u_n) - \tan^{-1}(v_n)$ and sum from $n = 1$ to $N$.

### Example 2: Infinite Telescoping Sum $\sum_{n=1}^{\infty} \tan^{-1}\left(\frac{1}{n^2 - n + 1}\right)$

If $\sum_{n=1}^{\infty} \tan^{-1}\left(\frac{1}{n^2 - n + 1}\right) = \frac{\pi}{a}$, find the value of $a$.

**Idea / Strategy:** Factor $n^2 - n$ in the denominator as $n(n - 1)$ and write the numerator $1$ as $n - (n - 1)$ to telescope the series.

**Step 1: Rewrite the general term $T_n$.**

$$
T_n = \tan^{-1}\left(\frac{1}{1 + n(n - 1)}\right) = \tan^{-1}\left(\frac{n - (n - 1)}{1 + n(n - 1)}\right)
$$

For $n \ge 1$, we have $n \ge 1 > 0$ and $n - 1 \ge 0$, so $n(n - 1) \ge 0 > -1$. Applying the difference formula:

$$
T_n = \tan^{-1}(n) - \tan^{-1}(n - 1)
$$

**Step 2: Write out the partial sum $S_n$ to observe cancellation.**

$$
T_1 = \tan^{-1}(1) - \tan^{-1}(0)
$$

$$
T_2 = \tan^{-1}(2) - \tan^{-1}(1)
$$

$$
T_3 = \tan^{-1}(3) - \tan^{-1}(2)
$$

$$
\vdots
$$

$$
T_n = \tan^{-1}(n) - \tan^{-1}(n - 1)
$$

Adding all $n$ equations, every intermediate term cancels in pairs, leaving:

$$
S_n = \tan^{-1}(n) - \tan^{-1}(0) = \tan^{-1}(n)
$$

**Step 3: Take the limit as $n \to \infty$.**

$$
S_\infty = \lim_{n \to \infty} \tan^{-1}(n) = \frac{\pi}{2}
$$

Comparing with $\frac{\pi}{a}$, we get $a = 2$.

### Example 3: General Telescoping Chain with Parameters $c_1, c_2, \dots, c_n$

Prove that for positive real numbers $c_1, c_2, \dots, c_n$ and $x, y > 0$:

$$
\tan^{-1}\left(\frac{c_1 x - y}{c_1 y + x}\right) + \tan^{-1}\left(\frac{c_2 - c_1}{1 + c_2 c_1}\right) + \tan^{-1}\left(\frac{c_3 - c_2}{1 + c_3 c_2}\right) + \dots + \tan^{-1}\left(\frac{c_n - c_{n-1}}{1 + c_n c_{n-1}}\right) + \tan^{-1}\left(\frac{1}{c_n}\right) = \tan^{-1}\left(\frac{x}{y}\right)
$$

**Idea / Strategy:** Divide the numerator and denominator of the first term by $c_1 y$ so its denominator becomes $1 + \left(\frac{x}{y}\right)\left(\frac{1}{c_1}\right)$, then telescope the middle chain and use $\tan^{-1}(1/c) + \tan^{-1} c = \frac{\pi}{2}$ at both ends.

**Step 1: Rewrite the first term.**
Divide both the numerator and denominator of $\frac{c_1 x - y}{c_1 y + x}$ by $c_1 y$:

$$
\frac{c_1 x - y}{c_1 y + x} = \frac{\frac{x}{y} - \frac{1}{c_1}}{1 + \frac{x}{y} \cdot \frac{1}{c_1}}
$$

Since $\frac{x}{y} > 0$ and $\frac{1}{c_1} > 0$, we have:

$$
\tan^{-1}\left(\frac{c_1 x - y}{c_1 y + x}\right) = \tan^{-1}\left(\frac{x}{y}\right) - \tan^{-1}\left(\frac{1}{c_1}\right)
$$

**Step 2: Expand the middle telescoping chain.**
Each middle term $\tan^{-1}\left(\frac{c_k - c_{k-1}}{1 + c_k c_{k-1}}\right)$ splits directly into $\tan^{-1} c_k - \tan^{-1} c_{k-1}$. Substituting all terms into the L.H.S.:

$$
\text{L.H.S.} = \left[\tan^{-1}\left(\frac{x}{y}\right) - \tan^{-1}\left(\frac{1}{c_1}\right)\right] + (\tan^{-1} c_2 - \tan^{-1} c_1) + (\tan^{-1} c_3 - \tan^{-1} c_2) + \dots + (\tan^{-1} c_n - \tan^{-1} c_{n-1}) + \tan^{-1}\left(\frac{1}{c_n}\right)
$$

**Step 3: Cancel intermediate terms and simplify the endpoints.**
All terms from $\tan^{-1} c_2$ through $\tan^{-1} c_{n-1}$ cancel, leaving:

$$
\text{L.H.S.} = \tan^{-1}\left(\frac{x}{y}\right) - \tan^{-1}\left(\frac{1}{c_1}\right) - \tan^{-1} c_1 + \tan^{-1} c_n + \tan^{-1}\left(\frac{1}{c_n}\right)
$$

Since $c_1 > 0$ and $c_n > 0$, we have $\tan^{-1}\left(\frac{1}{c_1}\right) = \cot^{-1} c_1$ and $\tan^{-1}\left(\frac{1}{c_n}\right) = \cot^{-1} c_n$:

$$
\text{L.H.S.} = \tan^{-1}\left(\frac{x}{y}\right) - (\cot^{-1} c_1 + \tan^{-1} c_1) + (\tan^{-1} c_n + \cot^{-1} c_n)
$$

Using $\tan^{-1} c + \cot^{-1} c = \frac{\pi}{2}$:

$$
\text{L.H.S.} = \tan^{-1}\left(\frac{x}{y}\right) - \frac{\pi}{2} + \frac{\pi}{2} = \tan^{-1}\left(\frac{x}{y}\right) = \text{R.H.S.}
$$

---

## Non-Unit Step Telescoping and Handling $xy > 1$

In harder JEE problems, the two terms inside $\tan^{-1} u_n - \tan^{-1} v_n$ are separated by $2$ steps instead of $1$ (for example, $f(n+1) - f(n-1)$ or $f(r+2) - f(r)$). When this happens:
1. Terms cancel **two positions apart** ($T_1$ cancels with $T_3$, $T_2$ with $T_4$, and so on).
2. **Two terms survive at the beginning** and **two terms survive at the end**.

![Plot of arctan(x) and arccot(x) on (-5, 5) with vertical axis in multiples of pi](assets/arctan-arccot.webp)
*Figure: Comparison of $y = \tan^{-1} x$ and $y = \cot^{-1} x$ showing their principal ranges and asymptotic behavior.*

When combining the two surviving $\tan^{-1}$ terms at the end of a finite sum, always check the product $uv$ in the addition formula:

$$
\tan^{-1} u + \tan^{-1} v = \begin{cases} \tan^{-1}\left(\dfrac{u + v}{1 - uv}\right), & u > 0, \; v > 0, \; uv < 1 \\ \dfrac{\pi}{2}, & u > 0, \; v > 0, \; uv = 1 \\ \pi + \tan^{-1}\left(\dfrac{u + v}{1 - uv}\right), & u > 0, \; v > 0, \; uv > 1 \end{cases}
$$

Forgetting the $+\pi$ when $uv > 1$ is one of the most common JEE traps!

### Example 4: Finite Sum Equation $\sum_{n=1}^{x} \tan^{-1}\left(\frac{4}{n^2 + 3}\right) = \pi - \tan^{-1}\left(\frac{26}{7}\right)$

If $\sum_{n=1}^{x} \tan^{-1}\left(\frac{4}{n^2 + 3}\right) = \pi - \tan^{-1}\left(\frac{26}{7}\right)$ is satisfied by $x \in \mathbb{N}$, find the value of $\left[\sin^{-1}(\cos x)\right]$, where $[\cdot]$ denotes the greatest integer function.

**Idea / Strategy:** Divide numerator and denominator by $4$ to create $1 + \frac{n^2 - 1}{4} = 1 + \left(\frac{n+1}{2}\right)\left(\frac{n-1}{2}\right)$, telescope with a 2-step lag, and carefully apply the $\pi + \tan^{-1}(\dots)$ branch when combining the final two terms.

**Step 1: Rewrite the general term $T_n$.**

$$
T_n = \tan^{-1}\left(\frac{4}{n^2 + 3}\right) = \tan^{-1}\left(\frac{1}{\frac{n^2 + 3}{4}}\right) = \tan^{-1}\left(\frac{1}{1 + \frac{n^2 - 1}{4}}\right)
$$

Notice that $\frac{n^2 - 1}{4} = \left(\frac{n+1}{2}\right)\left(\frac{n-1}{2}\right)$ and $\frac{n+1}{2} - \frac{n-1}{2} = 1$:

$$
T_n = \tan^{-1}\left(\frac{\frac{n+1}{2} - \frac{n-1}{2}}{1 + \left(\frac{n+1}{2}\right)\left(\frac{n-1}{2}\right)}\right) = \tan^{-1}\left(\frac{n+1}{2}\right) - \tan^{-1}\left(\frac{n-1}{2}\right)
$$

**Step 2: Expand the sum from $n = 1$ to $x$.**

$$
T_1 = \tan^{-1}(1) - \tan^{-1}(0)
$$

$$
T_2 = \tan^{-1}\left(\frac{3}{2}\right) - \tan^{-1}\left(\frac{1}{2}\right)
$$

$$
T_3 = \tan^{-1}(2) - \tan^{-1}(1)
$$

$$
\vdots
$$

$$
T_{x-1} = \tan^{-1}\left(\frac{x}{2}\right) - \tan^{-1}\left(\frac{x-2}{2}\right)
$$

$$
T_x = \tan^{-1}\left(\frac{x+1}{2}\right) - \tan^{-1}\left(\frac{x-1}{2}\right)
$$

Summing and cancelling terms two steps apart (since $\tan^{-1}(0) = 0$):

$$
S_x = \tan^{-1}\left(\frac{x}{2}\right) + \tan^{-1}\left(\frac{x+1}{2}\right) - \tan^{-1}\left(\frac{1}{2}\right)
$$

**Step 3: Combine the first two terms and solve for $x$.**
Since the given sum is $\pi - \tan^{-1}\left(\frac{26}{7}\right) > \frac{\pi}{2}$, we must have $\frac{x}{2} \cdot \frac{x+1}{2} > 1$ (so $x \ge 2$). Applying $\tan^{-1} u + \tan^{-1} v = \pi + \tan^{-1}\left(\frac{u+v}{1-uv}\right)$:

$$
S_x = \pi + \tan^{-1}\left(\frac{\frac{x}{2} + \frac{x+1}{2}}{1 - \frac{x(x+1)}{4}}\right) - \tan^{-1}\left(\frac{1}{2}\right) = \pi - \tan^{-1}\left(\frac{4x + 2}{x^2 + x - 4}\right) - \tan^{-1}\left(\frac{1}{2}\right)
$$

Setting this equal to $\pi - \tan^{-1}\left(\frac{26}{7}\right)$:

$$
\tan^{-1}\left(\frac{4x + 2}{x^2 + x - 4}\right) + \tan^{-1}\left(\frac{1}{2}\right) = \tan^{-1}\left(\frac{26}{7}\right)
$$

Assuming the product of arguments is less than $1$:

$$
\frac{\frac{4x + 2}{x^2 + x - 4} + \frac{1}{2}}{1 - \frac{4x + 2}{2(x^2 + x - 4)}} = \frac{26}{7}
$$

Simplifying numerator and denominator:

$$
\frac{8x + 4 + x^2 + x - 4}{2x^2 + 2x - 8 - 4x - 2} = \frac{26}{7} \implies \frac{x^2 + 9x}{2x^2 - 2x - 10} = \frac{26}{7}
$$

Cross-multiplying:

$$
7x^2 + 63x = 52x^2 - 52x - 260 \implies 45x^2 - 115x - 260 = 0
$$

Dividing by $5$:

$$
9x^2 - 23x - 52 = 0 \implies (x - 4)(9x + 13) = 0
$$

Since $x \in \mathbb{N}$, we get $x = 4$. (Quick check: at $x = 4$, $\frac{4(4)+2}{16+4-4} = \frac{18}{16} = \frac{9}{8}$, and $\frac{9}{8} \cdot \frac{1}{2} = \frac{9}{16} < 1$, confirming the branch!)

**Step 4: Evaluate $\left[\sin^{-1}(\cos 4)\right]$.**
Since $\pi \approx 3.1416 < 4 < \frac{3\pi}{2} \approx 4.7124$, $4$ radians lies in Quadrant III, so $\cos 4 < 0$. Specifically, using $\cos 4 = \sin\left(4 - \frac{3\pi}{2}\right)$ where $-\frac{\pi}{2} < 4 - \frac{3\pi}{2} < 0$:

$$
\sin^{-1}(\cos 4) = 4 - \frac{3\pi}{2} \approx 4 - 4.7124 = -0.7124
$$

Taking the greatest integer:

$$
\left[\sin^{-1}(\cos 4)\right] = [-0.7124] = -1
$$

### Example 5: Evaluating $\tan\left(\sum_{r=1}^{\infty} \tan^{-1}\left(\frac{2}{(r+1)^2}\right)\right)$

Find the value of $\tan\left(\sum_{r=1}^{\infty} \tan^{-1}\left(\frac{2}{(r+1)^2}\right)\right)$.

**Idea / Strategy:** Expand $(r+1)^2 - 1 = r(r+2)$, write the numerator $2$ as $(r+2) - r$, telescope with a 2-step lag, and then take the limit as $n \to \infty$.

**Step 1: Rewrite the general term $T_r$.**
Notice that $(r + 1)^2 = 1 + (r^2 + 2r) = 1 + r(r + 2)$, and $(r + 2) - r = 2$:

$$
T_r = \tan^{-1}\left(\frac{2}{(r+1)^2}\right) = \tan^{-1}\left(\frac{(r + 2) - r}{1 + r(r + 2)}\right) = \tan^{-1}(r + 2) - \tan^{-1}(r)
$$

**Step 2: Find the finite sum $S_n$.**

$$
S_n = (\tan^{-1} 3 - \tan^{-1} 1) + (\tan^{-1} 4 - \tan^{-1} 2) + (\tan^{-1} 5 - \tan^{-1} 3) + \dots + (\tan^{-1}(n + 1) - \tan^{-1}(n - 1)) + (\tan^{-1}(n + 2) - \tan^{-1} n)
$$

Cancelling terms two steps apart:

$$
S_n = \tan^{-1}(n + 1) + \tan^{-1}(n + 2) - \tan^{-1} 1 - \tan^{-1} 2
$$

**Step 3: Take the limit as $n \to \infty$ and simplify.**
As $n \to \infty$, both $\tan^{-1}(n + 1) \to \frac{\pi}{2}$ and $\tan^{-1}(n + 2) \to \frac{\pi}{2}$:

$$
S_\infty = \frac{\pi}{2} + \frac{\pi}{2} - \tan^{-1} 1 - \tan^{-1} 2 = \pi - (\tan^{-1} 1 + \tan^{-1} 2)
$$

Now check the product of $1$ and $2$: since $1 \cdot 2 = 2 > 1$, we use the $uv > 1$ branch:

$$
\tan^{-1} 1 + \tan^{-1} 2 = \pi + \tan^{-1}\left(\frac{1 + 2}{1 - 1 \cdot 2}\right) = \pi + \tan^{-1}(-3) = \pi - \tan^{-1} 3
$$

Substituting this back into $S_\infty$:

$$
S_\infty = \pi - (\pi - \tan^{-1} 3) = \tan^{-1} 3
$$

Therefore:

$$
\tan\left(\sum_{r=1}^{\infty} \tan^{-1}\left(\frac{2}{(r+1)^2}\right)\right) = \tan(\tan^{-1} 3) = 3
$$

---

## Quick Formula Summary

| Concept | Formula | Condition / Domain |
| :--- | :--- | :--- |
| Difference formula for $\tan^{-1}$ | $\tan^{-1} x - \tan^{-1} y = \tan^{-1}\left(\dfrac{x - y}{1 + xy}\right)$ | $x > 0, \; y > 0$ (or $xy > -1$) |
| Addition formula ($uv < 1$) | $\tan^{-1} u + \tan^{-1} v = \tan^{-1}\left(\dfrac{u + v}{1 - uv}\right)$ | $u > 0, \; v > 0, \; uv < 1$ |
| Addition formula ($uv = 1$) | $\tan^{-1} u + \tan^{-1} v = \dfrac{\pi}{2}$ | $u > 0, \; v > 0, \; uv = 1$ |
| Addition formula ($uv > 1$) | $\tan^{-1} u + \tan^{-1} v = \pi + \tan^{-1}\left(\dfrac{u + v}{1 - uv}\right)$ | $u > 0, \; v > 0, \; uv > 1$ |
| Reciprocal & complementary | $\tan^{-1}\left(\dfrac{1}{c}\right) = \cot^{-1} c$, and $\tan^{-1} c + \cot^{-1} c = \dfrac{\pi}{2}$ | $c > 0$ (for reciprocal); $c \in \mathbb{R}$ (for sum) |
| Monotonicity of $\tan^{-1} x$ | $x > y \iff \tan^{-1} x > \tan^{-1} y$ | $x, y \in \mathbb{R}$ |
| Triple-angle $\sin^{-1}$ identity | $3\sin^{-1} x = \sin^{-1}(3x - 4x^3)$ | $|x| \le \dfrac{1}{2}$ |

---

## Common Mistakes and JEE Traps

| Trap / Mistake | Wrong Approach | Right Approach |
| :--- | :--- | :--- |
| Ignoring $uv > 1$ when combining surviving terms | Writing $\tan^{-1} 1 + \tan^{-1} 2 = \tan^{-1}(-3)$ | Since $1 \cdot 2 = 2 > 1$, write $\pi + \tan^{-1}(-3) = \pi - \tan^{-1} 3$ |
| Missing surviving terms in a 2-step lag | Assuming only $T_{\text{last}}$ and $T_{\text{first}}$ survive like in a 1-step lag | In $\tan^{-1} f(n+2) - \tan^{-1} f(n)$, **two** terms survive at the start and **two** at the end |
| Using $\tan^{-1}(1/c) = \cot^{-1} c$ for negative $c$ | Applying $\tan^{-1}(1/c) = \cot^{-1} c$ when $c < 0$ | For $c < 0$, $\tan^{-1}(1/c) = \cot^{-1} c - \pi$; only for $c > 0$ is it $\cot^{-1} c$ |

---

## Quick Check (Try It Yourself)

### Question 1
Evaluate $\sum_{n=1}^{\infty} \tan^{-1}\left(\frac{1}{n^2 + n + 1}\right)$.

<details>
<summary>Show Answer & Explanation</summary>

Write the denominator as $1 + n(n+1)$ and the numerator as $(n+1) - n$:

$$
T_n = \tan^{-1}\left(\frac{(n+1) - n}{1 + n(n+1)}\right) = \tan^{-1}(n+1) - \tan^{-1}(n)
$$

Summing from $n = 1$ to $N$:

$$
S_N = \tan^{-1}(N+1) - \tan^{-1}(1) = \tan^{-1}(N+1) - \frac{\pi}{4}
$$

Taking $N \to \infty$:

$$
S_\infty = \frac{\pi}{2} - \frac{\pi}{4} = \frac{\pi}{4}
$$

</details>

### Question 2
Find the finite sum $S_n = \sum_{r=1}^{n} \tan^{-1}\left(\frac{2}{r^2 + 2r}\right)$ in terms of $n$, and state its value as $n \to \infty$.

<details>
<summary>Show Answer & Explanation</summary>

Wait rewrite $r^2 + 2r = (r+1)^2 - 1$, or check if $r^2 + 2r = 1 + (r^2 + 2r - 1)$? Better yet, notice that if we use $T_r = \tan^{-1}\left(\frac{2}{(r+1)^2}\right)$ (from Example 5), $r^2 + 2r + 1 = 1 + r(r+2)$. Here, for $\frac{2}{r^2 + 2r}$:

$$\frac{2}{r^2 + 2r} = \frac{1}{\frac{r(r+2)}{2}}$$

Wait: instead of forcing $r^2+2r$, let's check $\frac{1}{r} - \frac{1}{r+2} = \frac{2}{r(r+2)}$? No, that's without $\tan^{-1}$. For $\tan^{-1}\left(\frac{2}{r^2 + 2r}\right)$:
Let's check $1 + \frac{r(r+2) - 1}{1}$? Actually, $r^2 + 2r = 1 + (r^2 + 2r - 1)$ does not factor nicely over integers, whereas $\tan^{-1}\left(\frac{2}{(r+1)^2}\right)$ has $1 + r(r+2)$.
Wait: what about $\tan^{-1}\left(\frac{2}{r^2 + 2r}\right)$? No! Look: $\frac{2}{r^2 + 2r} = \frac{\frac{1}{r} - \frac{1}{r+2}}{1}$? No, there is no $1 + \frac{1}{r(r+2)}$ in the denominator!
Let's check: $\frac{\frac{1}{r} - \frac{1}{r+2}}{1 + \frac{1}{r(r+2)}} = \frac{2}{r^2 + 2r + 1} = \frac{2}{(r+1)^2}$!
Yes! $\frac{\frac{1}{r} - \frac{1}{r+2}}{1 + \frac{1}{r}\cdot\frac{1}{r+2}} = \frac{2}{r^2 + 2r + 1} = \frac{2}{(r+1)^2}$.
So $\tan^{-1}\left(\frac{2}{(r+1)^2}\right) = \tan^{-1}\left(\frac{1}{r}\right) - \tan^{-1}\left(\frac{1}{r+2}\right)$!
Let's check the finite sum of $\tan^{-1}\left(\frac{1}{r}\right) - \tan^{-1}\left(\frac{1}{r+2}\right)$ from $r=1$ to $n$:

$$S_n = \tan^{-1}(1) + \tan^{-1}\left(\frac{1}{2}\right) - \tan^{-1}\left(\frac{1}{n+1}\right) - \tan^{-1}\left(\frac{1}{n+2}\right)$$

As $n \to \infty$, $\tan^{-1}\left(\frac{1}{n+1}\right) \to 0$ and $\tan^{-1}\left(\frac{1}{n+2}\right) \to 0$, so:

$$S_\infty = \tan^{-1}(1) + \tan^{-1}\left(\frac{1}{2}\right) = \tan^{-1}\left(\frac{1 + \frac{1}{2}}{1 - \frac{1}{2}}\right) = \tan^{-1}(3)$$

(This is an alternative, even faster way to see Example 5!)

</details>

### Question 3
If $\sum_{n=1}^{10} \tan^{-1}\left(\frac{1}{n^2 - n + 1}\right) = \tan^{-1} k$, find $k$.

<details>
<summary>Show Answer & Explanation</summary>

From Example 2, $T_n = \tan^{-1}(n) - \tan^{-1}(n - 1)$, so the partial sum up to $10$ terms is:

$$S_{10} = \tan^{-1}(10) - \tan^{-1}(0) = \tan^{-1}(10)$$

Hence $k = 10$.

</details>

