# Sum of Infinite Series Using Definite Integration

## Introduction

In calculus, we often encounter limits of sums with a growing number of terms, such as

$$
\lim_{n \to \infty} \left( \frac{1}{n+1} + \frac{1}{n+2} + \dots + \frac{1}{4n} \right)
$$

Standard algebraic summation formulas (like arithmetic or geometric progressions) fail on such expressions because there is no simple closed form for the partial sum. However, if we recognize this sum as the combined area of $n$ increasingly thin rectangles under a curve, the limit transforms into a **definite integral** which we can evaluate in seconds using antiderivatives.

**Why it matters for JEE:** Converting infinite series limits into definite integrals is one of the highest-yield techniques in JEE Main and JEE Advanced calculus. It connects the geometric definition of integration (area as a limit of a sum) directly to series evaluation.

**Prerequisites:**
- Familiarity with sigma notation ($\sum$) and basic limits as $n \to \infty$
- Standard integration techniques (power rule, $\frac{1}{x}$, $\frac{1}{1+x^2}$, and $u$-substitution)

---

## Definite Integral as the Limit of a Sum (General Form)

**Intuition:** Suppose $f(x) > 0$ for all $x \in [a, b]$. Then $\int_a^b f(x)\,dx$ equals the area bounded by the curve $y = f(x)$, the $x$-axis, and the vertical lines $x = a$ and $x = b$. To approximate this area, we slice $[a, b]$ into $n$ equal vertical strips of width $h = \frac{b-a}{n}$.

![Left-handed Riemann sum rectangles approximating the area under a positive curve](assets/riemann-left-sum.webp)
*Figure: Left-endpoint rectangular strips of equal width approximating the area under y = f(x); as the number of strips approaches infinity, their total area converges to the definite integral.*

Let the partition points be:

$$
x_0 = a, \quad x_1 = a + h, \quad x_2 = a + 2h, \quad \dots, \quad x_r = a + rh, \quad \dots, \quad x_n = b = a + nh
$$

On each subinterval $[x_{r-1}, x_r]$, we can form a lower rectangle (area $\le$ strip area) and an upper rectangle (area $\ge$ strip area). Summing across all $n$ strips gives:

$$
s_n = h \sum_{r=0}^{n-1} f(x_r) \quad \text{and} \quad S_n = h \sum_{r=1}^{n} f(x_r)
$$

so that $s_n < \text{Area} < S_n$. As $n \to \infty$, the strip width $h = \frac{b-a}{n} \to 0$, and both sums converge to the exact area under the curve:

$$
\lim_{n \to \infty} s_n = \lim_{n \to \infty} S_n = \int_a^b f(x)\,dx
$$

Taking the left-hand endpoint height $f(a + rh)$ for each strip gives the **limit-of-a-sum definition**:

$$
\int_a^b f(x)\,dx = \lim_{h \to 0} h \left[ f(a) + f(a+h) + \dots + f(a + (n-1)h) \right] = \lim_{n \to \infty} h \sum_{r=0}^{n-1} f(a + rh)
$$

where $b - a = nh$. Equivalently, substituting $h = \frac{b-a}{n}$:

$$
\int_a^b f(x)\,dx = (b - a) \lim_{n \to \infty} \frac{1}{n} \sum_{r=0}^{n-1} f(a + rh)
$$

Evaluating an integral directly from this limit is called evaluating a definite integral **by first principles** (or the **ab-initio method**).

### Example 1: Evaluating a Definite Integral from First Principles (Easy)

Evaluate $\int_0^2 (x^2 + 1)\,dx$ as the limit of a sum.

**Idea / Strategy:** Identify $a$, $b$, $h = \frac{b-a}{n}$, and $f(x)$, then substitute into the limit-of-a-sum formula and simplify using standard sum-of-squares identities.

**Step 1: Identify parameters.**
Here $a = 0$, $b = 2$, $f(x) = x^2 + 1$, and

$$
h = \frac{2 - 0}{n} = \frac{2}{n}
$$

**Step 2: Set up the limit of the sum.**

$$
\int_0^2 (x^2 + 1)\,dx = 2 \lim_{n \to \infty} \frac{1}{n} \left[ f(0) + f\left(\frac{2}{n}\right) + f\left(\frac{4}{n}\right) + \dots + f\left(\frac{2(n-1)}{n}\right) \right]
$$

Substitute $f(x) = x^2 + 1$:

$$
= 2 \lim_{n \to \infty} \frac{1}{n} \left[ 1 + \left(\frac{2^2}{n^2} + 1\right) + \left(\frac{4^2}{n^2} + 1\right) + \dots + \left(\frac{(2n-2)^2}{n^2} + 1\right) \right]
$$

**Step 3: Group the constant $1$ terms and the squared terms.**
There are $n$ terms of $1$, and the remaining terms factor out $\frac{2^2}{n^2}$:

$$
= 2 \lim_{n \to \infty} \frac{1}{n} \left[ n + \frac{2^2}{n^2}\left(1^2 + 2^2 + \dots + (n-1)^2\right) \right]
$$

Using $\sum_{k=1}^{n-1} k^2 = \frac{(n-1)n(2n-1)}{6}$:

$$
= 2 \lim_{n \to \infty} \frac{1}{n} \left[ n + \frac{4}{n^2} \cdot \frac{(n-1)n(2n-1)}{6} \right] = 2 \lim_{n \to \infty} \left[ 1 + \frac{2}{3} \left(1 - \frac{1}{n}\right)\left(2 - \frac{1}{n}\right) \right]
$$

**Step 4: Take the limit as $n \to \infty$.**
Since $\frac{1}{n} \to 0$:

$$
= 2 \left[ 1 + \frac{2}{3}(1)(2) \right] = 2 \left[ 1 + \frac{4}{3} \right] = \frac{14}{3}
$$

---

## Standard Unit-Interval Form and the Four-Step Method

**Intuition:** When we set $a = 0$ and $b = 1$, we have $nh = 1$, so $h = \frac{1}{n}$. The general formula simplifies to the **unit-interval form**:

![Convergence of Riemann sums using left, right, minimum, and maximum sample points as subinterval width shrinks](assets/riemann-sum-convergence.webp)
*Figure: As the number of subintervals increases and their width shrinks toward zero, Riemann sums converge to the exact value of the definite integral.*

$$
\int_0^1 f(x)\,dx = \lim_{n \to \infty} \frac{1}{n} \sum_{r=0}^{n-1} f\left(\frac{r}{n}\right)
$$

Notice that for a continuous function $f$, adding or dropping a single boundary term (changing $r=0 \dots n-1$ to $r=1 \dots n$) changes the sum by $\frac{f(1)-f(0)}{n} \to 0$ as $n \to \infty$, so both give the same integral.

More generally, if the index $r$ runs from $r_1$ to $r_2$, the same substitution $\frac{r}{n} \to x$ and $\frac{1}{n} \to dx$ works over any interval $[a, b]$, where the limits of integration are determined by the limiting values of $\frac{r}{n}$ at the first and last terms:

```mermaid
flowchart TD
    A["Step 1: Factor out 1/n and write general term as (1/n) f(r/n)"] --> B["Step 2: Write series as lim_{n->infty} sum_{r=r1}^{r2} (1/n) f(r/n)"]
    B --> C["Step 3: Replace r/n -> x, 1/n -> dx, lim_{n->infty} sum -> integral"]
    C --> D["Step 4: Set lower limit = lim (r1/n) and upper limit = lim (r2/n)"]
```

**Summary of the Four-Step Method:**
1. **Isolate $\frac{1}{n}$:** Express the series in the form $\sum \frac{1}{n} f\left(\frac{r}{n}\right)$.
2. **Write the limit:** Express the required value as $\lim_{n \to \infty} \sum \frac{1}{n} f\left(\frac{r}{n}\right)$.
3. **Convert to integral:** Replace $\frac{r}{n}$ by $x$, $\frac{1}{n}$ by $dx$, and $\lim_{n \to \infty} \sum$ by $\int$.
4. **Determine limits of integration:**
   - Lower limit $a = \lim_{n \to \infty} \left(\frac{r_{\text{first}}}{n}\right)$
   - Upper limit $b = \lim_{n \to \infty} \left(\frac{r_{\text{last}}}{n}\right)$

### Example 2: Harmonic-Type Series on $[1]$ (Easy)

Evaluate $\lim_{n \to \infty} \left( \frac{1}{n} + \frac{1}{n+1} + \frac{1}{n+2} + \dots + \frac{1}{4n} \right)$.

**Idea / Strategy:** Rewrite the last denominator $4n$ as $n + 3n$ so the $r$-th term is $\frac{1}{n+r}$ for $r = 0$ to $3n$, then factor out $\frac{1}{n}$.

**Step 1: Write in sigma notation.**

$$
\lim_{n \to \infty} \sum_{r=0}^{3n} \frac{1}{n + r}
$$

**Step 2: Isolate $\frac{1}{n}$ and form $\frac{r}{n}$.**

$$
= \lim_{n \to \infty} \sum_{r=0}^{3n} \frac{1}{n\left(1 + \frac{r}{n}\right)}
$$

**Step 3: Convert to a definite integral and find limits.**
- Lower limit: $\lim_{n \to \infty} \frac{0}{n} = 0$
- Upper limit: $\lim_{n \to \infty} \frac{3n}{n} = 3$

$$
= \int_0^3 \frac{dx}{1 + x} = \left[ \ln(1 + x) \right]_0^3 = \ln 4 - \ln 1 = \ln 4
$$

### Example 3: Shifted Harmonic Series on $[2]$ (Easy)

Evaluate $\lim_{n \to \infty} \left( \frac{1}{2n+1} + \frac{1}{2n+2} + \dots + \frac{1}{6n} \right)$.

**Idea / Strategy:** Express $6n$ as $2n + 4n$ so the index $r$ runs from $1$ to $4n$, then factor out $n$ from the denominator.

**Step 1: Write in sigma notation.**
Let $S_n = \frac{1}{2n+1} + \frac{1}{2n+2} + \dots + \frac{1}{2n+4n}$:

$$
S_n = \sum_{r=1}^{4n} \frac{1}{2n + r} = \sum_{r=1}^{4n} \frac{1}{n} \cdot \frac{1}{2 + \frac{r}{n}}
$$

**Step 2: Convert to a definite integral.**
- Lower limit: $\lim_{n \to \infty} \frac{1}{n} = 0$
- Upper limit: $\lim_{n \to \infty} \frac{4n}{n} = 4$

$$
S = \lim_{n \to \infty} S_n = \int_0^4 \frac{dx}{2 + x} = \left[ \ln|2 + x| \right]_0^4 = \ln 6 - \ln 2 = \ln 3
$$

### Example 4: Trigonometric Series Requiring Substitution (Medium)

Evaluate $\lim_{n \to \infty} \sum_{r=1}^{n} \frac{r}{n^2} \sec^2\left(\frac{r^2}{n^2}\right)$.

**Idea / Strategy:** Split $\frac{r}{n^2}$ into $\frac{1}{n} \cdot \frac{r}{n}$ so that $\frac{1}{n}$ becomes $dx$ and $\frac{r}{n}$ becomes $x$.

**Step 1: Rewrite the general term.**

$$
\lim_{n \to \infty} \sum_{r=1}^{n} \frac{1}{n} \cdot \frac{r}{n} \sec^2\left(\left(\frac{r}{n}\right)^2\right)
$$

**Step 2: Convert to a definite integral.**
- Lower limit: $\lim_{n \to \infty} \frac{1}{n} = 0$
- Upper limit: $\lim_{n \to \infty} \frac{n}{n} = 1$

$$
= \int_0^1 x \sec^2(x^2)\,dx
$$

**Step 3: Evaluate using $u$-substitution.**
Put $x^2 = t \implies 2x\,dx = dt \implies x\,dx = \frac{1}{2}\,dt$.
When $x = 0$, $t = 0$; when $x = 1$, $t = 1$.

$$
= \frac{1}{2} \int_0^1 \sec^2 t\,dt = \frac{1}{2} \left[ \tan t \right]_0^1 = \frac{1}{2}(\tan 1 - \tan 0) = \frac{\tan 1}{2}
$$

---

## Identifying Hidden Upper Limits and Algebraic Factoring (JEE Level)

**Intuition:** In JEE problems, the final term of the series is often simplified (for instance, $2\sqrt{n}$ instead of $\sqrt{4n}$, or $\frac{3}{5n}$ instead of $\frac{n+2n}{n^2+(2n)^2}$, or $\frac{1}{49n}$). Before applying the four-step method, always match the general $r$-th term against the simplified last term to uncover the exact upper limit of $r$.

### Example 5: Square-Root Series with Upper Limit $4n$ (Medium)

Evaluate $\lim_{n \to \infty} \frac{\sqrt{1} + \sqrt{2} + \sqrt{3} + \dots + 2\sqrt{n}}{n\sqrt{n}}$.

**Idea / Strategy:** Recognize that $2\sqrt{n} = \sqrt{4n}$, so the sum runs from $r = 1$ to $r = 4n$. Factor $n\sqrt{n}$ into $n \cdot \sqrt{n}$ to isolate $\frac{1}{n}$ and $\sqrt{\frac{r}{n}}$.

**Step 1: Write in sigma notation and isolate $\frac{1}{n}$.**

$$
\lim_{n \to \infty} \sum_{r=1}^{4n} \frac{\sqrt{r}}{n\sqrt{n}} = \lim_{n \to \infty} \sum_{r=1}^{4n} \frac{1}{n} \sqrt{\frac{r}{n}}
$$

**Step 2: Convert to a definite integral.**
- Lower limit: $\lim_{n \to \infty} \frac{1}{n} = 0$
- Upper limit: $\lim_{n \to \infty} \frac{4n}{n} = 4$

$$
= \int_0^4 \sqrt{x}\,dx = \left[ \frac{x^{3/2}}{3/2} \right]_0^4 = \frac{2}{3} \cdot 4^{3/2} = \frac{2}{3} \times 8 = \frac{16}{3}
$$

### Example 6: Rational Series Yielding Inverse Tangent and Logarithm (JEE Level)

Evaluate $\lim_{n \to \infty} \left[ \frac{n+1}{n^2+1^2} + \frac{n+2}{n^2+2^2} + \frac{n+3}{n^2+3^2} + \dots + \frac{3}{5n} \right]$.

**Idea / Strategy:** Match the general term $\frac{n+r}{n^2+r^2}$ to the last term $\frac{3}{5n} = \frac{3n}{5n^2} = \frac{n+2n}{n^2+(2n)^2}$ to see that $r$ runs from $1$ to $2n$.

**Step 1: Write in sigma notation and factor out $n$ and $n^2$.**

$$
\lim_{n \to \infty} \sum_{r=1}^{2n} \frac{n + r}{n^2 + r^2} = \lim_{n \to \infty} \sum_{r=1}^{2n} \frac{n\left(1 + \frac{r}{n}\right)}{n^2\left(1 + \left(\frac{r}{n}\right)^2\right)} = \lim_{n \to \infty} \sum_{r=1}^{2n} \frac{1}{n} \cdot \frac{1 + \frac{r}{n}}{1 + \left(\frac{r}{n}\right)^2}
$$

**Step 2: Convert to a definite integral.**
- Lower limit: $\lim_{n \to \infty} \frac{1}{n} = 0$
- Upper limit: $\lim_{n \to \infty} \frac{2n}{n} = 2$

$$
= \int_0^2 \frac{1 + x}{1 + x^2}\,dx
$$

**Step 3: Split the integrand and integrate.**

$$
= \int_0^2 \frac{dx}{1 + x^2} + \int_0^2 \frac{x\,dx}{1 + x^2}
$$

For the second integral, note that $\frac{d}{dx}(1+x^2) = 2x$, so $\int \frac{x}{1+x^2}\,dx = \frac{1}{2}\ln(1+x^2)$:

$$
= \left[ \tan^{-1}(x) \right]_0^2 + \left[ \frac{1}{2}\ln(1 + x^2) \right]_0^2 = \tan^{-1}(2) + \frac{1}{2}\ln 5
$$

### Example 7: Radical Denominator Series (JEE Level)

Evaluate $\lim_{n \to \infty} \left[ \frac{\sqrt{n}}{(3 + 4\sqrt{n})^2} + \frac{\sqrt{n}}{\sqrt{2}(3\sqrt{2} + 4\sqrt{n})^2} + \frac{\sqrt{n}}{\sqrt{3}(3\sqrt{3} + 4\sqrt{n})^2} + \dots + \frac{1}{49n} \right]$.

**Idea / Strategy:** Identify the $r$-th term as $\frac{\sqrt{n}}{\sqrt{r}(3\sqrt{r} + 4\sqrt{n})^2}$ and check that at $r = n$ it equals $\frac{\sqrt{n}}{\sqrt{n}(3\sqrt{n} + 4\sqrt{n})^2} = \frac{1}{49n}$. Then factor out $n$ from the squared bracket to isolate $\frac{1}{n}$.

**Step 1: Write in sigma notation and isolate $\frac{1}{n}$.**

$$
p = \lim_{n \to \infty} \sum_{r=1}^{n} \frac{\sqrt{n}}{\sqrt{r}(3\sqrt{r} + 4\sqrt{n})^2} = \lim_{n \to \infty} \sum_{r=1}^{n} \frac{1}{n} \cdot \frac{1}{\sqrt{\frac{r}{n}}\left(3\sqrt{\frac{r}{n}} + 4\right)^2}
$$

**Step 2: Convert to a definite integral.**
- Lower limit: $\lim_{n \to \infty} \frac{1}{n} = 0$
- Upper limit: $\lim_{n \to \infty} \frac{n}{n} = 1$

$$
p = \int_0^1 \frac{dx}{\sqrt{x}\,(3\sqrt{x} + 4)^2}
$$

**Step 3: Evaluate using substitution.**
Put $3\sqrt{x} + 4 = t$. Differentiating gives $\frac{3}{2\sqrt{x}}\,dx = dt$, so $\frac{dx}{\sqrt{x}} = \frac{2}{3}\,dt$.
When $x = 0$, $t = 4$; when $x = 1$, $t = 7$.

$$
p = \frac{2}{3} \int_4^7 \frac{dt}{t^2} = \frac{2}{3} \left[ -\frac{1}{t} \right]_4^7 = \frac{2}{3}\left(-\frac{1}{7} + \frac{1}{4}\right) = \frac{2}{3} \cdot \frac{3}{28} = \frac{1}{14}
$$

---

## Quick Formula Summary

| Concept | Formula | Condition / Domain |
| :--- | :--- | :--- |
| Limit of a Sum (General) | $\int_a^b f(x)\,dx = \lim_{n \to \infty} h \sum_{r=0}^{n-1} f(a + rh)$ | $f$ continuous on $[a, b]$, $b - a = nh$ |
| Standard Unit-Interval Form | $\int_0^1 f(x)\,dx = \lim_{n \to \infty} \frac{1}{n} \sum_{r=0}^{n-1} f\left(\frac{r}{n}\right)$ | $a = 0$, $b = 1$, $h = \frac{1}{n}$ |
| Generalized Series Conversion | $\lim_{n \to \infty} \frac{1}{n} \sum_{r=r_1}^{r_2} f\left(\frac{r}{n}\right) = \int_a^b f(x)\,dx$ | $a = \lim_{n \to \infty} \frac{r_1}{n}$, $b = \lim_{n \to \infty} \frac{r_2}{n}$ |
| Replacement Rules | $\frac{r}{n} \to x$, $\frac{1}{n} \to dx$, $\lim_{n \to \infty} \sum \to \int$ | Valid after isolating $\frac{1}{n}$ |

---

## Common Mistakes and JEE Traps

1. **Trap: Assuming the limits of integration are always $0$ to $1$.**
   - **Wrong:** Converting $\lim_{n \to \infty} \sum_{r=1}^{4n} \frac{1}{n}\sqrt{\frac{r}{n}}$ into $\int_0^1 \sqrt{x}\,dx$.
   - **Right:** Always compute $a = \lim_{n \to \infty} \frac{r_{\text{first}}}{n}$ and $b = \lim_{n \to \infty} \frac{r_{\text{last}}}{n}$. Here $b = \lim_{n \to \infty} \frac{4n}{n} = 4$, giving $\int_0^4 \sqrt{x}\,dx$.

2. **Trap: Misreading a simplified last term.**
   - **Wrong:** Seeing $\frac{3}{5n}$ at the end of $\frac{n+1}{n^2+1^2} + \dots + \frac{3}{5n}$ and guessing the upper limit is $r = n$ or $r = 5n$.
   - **Right:** Substitute $r = kn$ into the general term $\frac{n+r}{n^2+r^2} = \frac{1+k}{(1+k^2)n}$ and solve $\frac{1+k}{1+k^2} = \frac{3}{5}$, which gives $k = 2$ (so $r_{\text{last}} = 2n$).

3. **Trap: Forgetting to isolate a factor of $\frac{1}{n}$ outside the function.**
   - **Wrong:** Replacing $n$ and $r$ inconsistently without pulling out $\frac{1}{n}$ for $dx$.
   - **Right:** Every term in the sum must be written strictly in the form $\frac{1}{n} \cdot f\left(\frac{r}{n}\right)$ before converting to $\int f(x)\,dx$.

---

## Quick Check (Try It Yourself)

### Question 1 (Easy)
Evaluate $\lim_{n \to \infty} \left( \frac{1}{n+1} + \frac{1}{n+2} + \dots + \frac{1}{2n} \right)$.

<details>
<summary>Show Answer & Explanation</summary>

Rewrite the sum as $\lim_{n \to \infty} \sum_{r=1}^{n} \frac{1}{n+r} = \lim_{n \to \infty} \sum_{r=1}^{n} \frac{1}{n} \cdot \frac{1}{1 + \frac{r}{n}}$.

Here $a = \lim_{n \to \infty} \frac{1}{n} = 0$ and $b = \lim_{n \to \infty} \frac{n}{n} = 1$.

$$
\int_0^1 \frac{dx}{1 + x} = \left[ \ln(1 + x) \right]_0^1 = \ln 2
$$

</details>

### Question 2 (Medium)
Evaluate $\lim_{n \to \infty} \frac{1^3 + 2^3 + 3^3 + \dots + n^3}{n^4}$.

<details>
<summary>Show Answer & Explanation</summary>

Write the expression in sigma notation and isolate $\frac{1}{n}$:

$$
\lim_{n \to \infty} \sum_{r=1}^{n} \frac{r^3}{n^4} = \lim_{n \to \infty} \sum_{r=1}^{n} \frac{1}{n} \left(\frac{r}{n}\right)^3
$$

With $a = 0$ and $b = 1$:

$$
\int_0^1 x^3\,dx = \left[ \frac{x^4}{4} \right]_0^1 = \frac{1}{4}
$$

</details>

### Question 3 (JEE Level)
Evaluate $\lim_{n \to \infty} \sum_{r=1}^{n} \frac{n}{n^2 + r^2}$.

<details>
<summary>Show Answer & Explanation</summary>

Factor $n^2$ out of the denominator to isolate $\frac{1}{n}$:

$$\lim_{n \to \infty} \sum_{r=1}^{n} \frac{n}{n^2\left(1 + \left(\frac{r}{n}\right)^2\right)} = \lim_{n \to \infty} \sum_{r=1}^{n} \frac{1}{n} \cdot \frac{1}{1 + \left(\frac{r}{n}\right)^2}$$

With $a = \lim_{n \to \infty} \frac{1}{n} = 0$ and $b = \lim_{n \to \infty} \frac{n}{n} = 1$:

$$\int_0^1 \frac{dx}{1 + x^2} = \left[ \tan^{-1} x \right]_0^1 = \frac{\pi}{4}$$

</details>

