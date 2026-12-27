# Definite Integral as the Limit of a Sum

## Introduction

When you need the area of a rectangle or a triangle, a single geometry formula gives the exact answer. When the boundary is a curve $y = f(x)$, there is no elementary formula for the area. **Definite integration as the limit of a sum** also called the **first principle** or **ab-initio method** solves this by slicing the curved region into $n$ thin vertical strips, approximating each strip with a rectangle, and taking the limit as the number of strips grows without bound ($n \to \infty$).

Think of approximating a curved ramp using a staircase of $n$ equal-width steps. With only a few wide steps, the staircase looks jagged and leaves visible gaps. As you increase $n$ so each step becomes razor-thin, the total area of the steps locks onto the exact area under the ramp.

**Prerequisites:** Before starting, you should be comfortable with:
- Evaluating limits as $n \to \infty$ (for example, $\lim_{n \to \infty} \frac{1}{n} = 0$).
- Standard finite series sums, such as $\sum_{k=1}^{m} 1 = m$, $\sum_{k=1}^{m} k = \frac{m(m+1)}{2}$, and $\sum_{k=1}^{m} k^2 = \frac{m(m+1)(2m+1)}{6}$.
- Continuity of elementary functions on a closed interval $[a, b]$.

---

## 1. Subdividing the Area: The Rectangle Bounding Argument

If $f(x) > 0$ for all $x \in [a, b]$, then the definite integral $\int_a^b f(x)\,dx$ is numerically equal to the area of the region $PRSQP$ bounded by the curve $y = f(x)$, the ordinates $x = a$ and $x = b$, and the $x$-axis.

![Approximating the area under y = x^2 from x = 0 to x = 2 using lower sum rectangles and upper sum rectangles](assets/upper-lower-sums.webp)
*Figure: Bounding the area under y = x^2 on [1] between lower-sum rectangles (under sum) and upper-sum rectangles (upper sum).*

To measure this area from first principles, divide the interval $[a, b]$ into $n$ equal subintervals:

$$
[x_0, x_1],\; [x_1, x_2],\; \dots,\; [x_{r-1}, x_r],\; \dots,\; [x_{n-1}, x_n]
$$

where:

$$
x_0 = a,\quad x_1 = a + h,\quad x_2 = a + 2h,\quad \dots,\quad x_r = a + rh,\quad x_n = b = a + nh
$$

Each subinterval has equal width:

$$
h = \frac{b - a}{n}
$$

Notice that as the number of subintervals $n \to \infty$, the width of each strip shrinks to zero ($h \to 0$).

The full region $PRSQP$ is the sum of $n$ vertical subregions, one over each subinterval $[x_{r-1}, x_r]$ for $r = 1, 2, \dots, n$. On an arbitrary subinterval $[x_{r-1}, x_r]$ (taking a monotonically increasing curve $y = f(x)$ for illustration), the curved strip $ABDCA$ is trapped between an inscribed rectangle $ABLC$ (height $f(x_{r-1})$) and a circumscribed rectangle $ABDM$ (height $f(x_r)$):

$$
\text{Area of rectangle }(ABLC) < \text{Area of region }(ABDCA) < \text{Area of rectangle }(ABDM)
$$

Summing this inequality over all $n$ subintervals gives two total rectangle sums:

- **Lower sum ($s_n$):**

$$
s_n = h\bigl[f(x_0) + f(x_1) + \dots + f(x_{n-1})\bigr] = h \sum_{r=0}^{n-1} f(x_r)
$$

- **Upper sum ($S_n$):**

$$
S_n = h\bigl[f(x_1) + f(x_2) + \dots + f(x_n)\bigr] = h \sum_{r=1}^{n} f(x_r)
$$

Therefore, the true area of $PRSQP$ is always bounded between $s_n$ and $S_n$:

$$
s_n < \text{Area of region }PRSQP < S_n
$$

As $n \to \infty$, the strips become narrower and narrower ($x_r - x_{r-1} = h \to 0$). Both $s_n$ and $S_n$ approach the exact same limiting value, which defines the definite integral:

$$
\lim_{n \to \infty} S_n = \lim_{n \to \infty} s_n = \text{Area of region }PRSQP = \int_a^b f(x)\,dx
$$

### Example 1: Finding $\int_0^2 x\,dx$ Geometrically (Easy)

**Idea / Strategy:** When $y = f(x) \ge 0$ is a straight line, the region bounded by $y = x$, the $x$-axis, and $x = 0, x = 2$ is a right-angled triangle, so we can compute the exact area directly.

**Step 1: Identify the region.**
The curve is $y = x$ on the interval $[1]$. At $x = 0$, $y = 0$; at $x = 2$, $y = 2$. Since $x \ge 0$ on $[1]$, the region lies entirely above the $x$-axis.

**Step 2: Compute the geometric area.**
The region is a right triangle with base $2 - 0 = 2$ and height $2$:

$$
\int_0^2 x\,dx = \frac{1}{2} \times \text{base} \times \text{height} = \frac{1}{2} \times 2 \times 2 = 2
$$

**Domain / Edge-Case Check:** Here $a = 0 < b = 2$ and $f(x) \ge 0$ on $[1]$, so the definite integral equals the positive geometric area.

### Example 2: Bounding $\int_0^1 e^{x^2}\,dx$ Using Rectangle Areas (Medium)

**Idea / Strategy:** Even when an antiderivative cannot be written in elementary form, the rectangle bounding inequality $s_1 < \int_a^b f(x)\,dx < S_1$ with a single interval ($n = 1$) immediately gives tight upper and lower bounds.

**Step 1: Check monotonicity on $[2]$.**
Let $f(x) = e^{x^2}$ on $[2]$. As $x$ increases from $0$ to $1$, $x^2$ increases from $0$ to $1$, so $e^{x^2}$ is strictly increasing on $[2]$.

**Step 2: Find the minimum and maximum heights.**
- Minimum value on $[2]$: $f(0) = e^{0^2} = 1$.
- Maximum value on $[2]$: $f(1) = e^{1^2} = e$.

**Step 3: Apply the rectangle bounding inequality.**
With width $h = 1 - 0 = 1$:
- Lower rectangle $OAED$ has area $1 \times f(0) = 1 \times 1 = 1$.
- Upper rectangle $OABC$ has area $1 \times f(1) = 1 \times e = e$.

Since the curve lies strictly between these two heights on $(0, 1)$:

$$
1 < \int_0^1 e^{x^2}\,dx < e
$$

**Domain / Edge-Case Check:** $e^{x^2} > 0$ and continuous everywhere on $[2]$, so both bounds are valid and finite.

---

## 2. The First Principle (Ab-Initio) Limit-of-a-Sum Formula

Because $\lim_{n \to \infty} s_n = \lim_{n \to \infty} S_n$, any sum formed by picking rectangle heights between the lower and upper bounds on each subinterval converges to the same integral. For convenience, we choose the height at the **left-hand edge** of each subinterval $[x_{r-1}, x_r]$, namely $f(a), f(a+h), \dots, f(a + (n-1)h)$.

![Convergence of Riemann sums for left, right, minimum, and maximum sample choices as the number of intervals increases](assets/riemann-sum-convergence.webp)
*Figure: As the number of subintervals increases and their width shrinks, left-endpoint, right-endpoint, lower, and upper sums all converge to the same definite integral.*

Writing $s_n$ in terms of $a$ and $h = \frac{b-a}{n}$ gives the **first principle (ab-initio) formula**:

$$
\int_a^b f(x)\,dx = \lim_{h \to 0} h\bigl[f(a) + f(a+h) + f(a+2h) + \dots + f(a + (n-1)h)\bigr]
$$

Substituting $h = \frac{b - a}{n}$ (so $h \to 0$ as $n \to \infty$) yields the standard form:

$$
\int_a^b f(x)\,dx = (b - a)\lim_{n \to \infty} \frac{1}{n}\bigl[f(a) + f(a+h) + \dots + f(a + (n-1)h)\bigr]
$$

where $h = \frac{b - a}{n}$.

In summation notation, this is:

$$
\int_a^b f(x)\,dx = \lim_{n \to \infty} h \sum_{r=0}^{n-1} f(a + rh)
$$

In the special case $a = 0$ and $b = 1$, we have $h = \frac{1}{n}$ (so $nh = 1$), and the formula simplifies to:

$$
\int_0^1 f(x)\,dx = \lim_{n \to \infty} \frac{1}{n} \sum_{r=0}^{n-1} f\left(\frac{r}{n}\right)
$$

### Example 3: Evaluating $\int_0^2 (x^2 + 1)\,dx$ by First Principle (Medium)

**Idea / Strategy:** Identify $a$, $b$, $h$, and $f(x)$ directly, substitute $a + rh$ into the ab-initio formula, separate the constant terms from the $r^2$ terms, and apply the sum-of-squares formula before taking $n \to \infty$.

**Step 1: Set up the parameters.**
Here $a = 0$, $b = 2$, and $f(x) = x^2 + 1$. The subinterval width is:

$$
h = \frac{b - a}{n} = \frac{2 - 0}{n} = \frac{2}{n}
$$

**Step 2: Write the limit-of-a-sum expression.**
Using $\int_a^b f(x)\,dx = (b - a)\lim_{n \to \infty} \frac{1}{n}[f(a) + f(a+h) + \dots + f(a+(n-1)h)]$:

$$
\int_0^2 (x^2 + 1)\,dx = 2\lim_{n \to \infty} \frac{1}{n}\left[f(0) + f\left(\frac{2}{n}\right) + f\left(\frac{4}{n}\right) + \dots + f\left(\frac{2(n-1)}{n}\right)\right]
$$

**Step 3: Substitute into $f(x) = x^2 + 1$.**

$$
= 2\lim_{n \to \infty} \frac{1}{n}\left[1 + \left(\frac{2^2}{n^2} + 1\right) + \left(\frac{4^2}{n^2} + 1\right) + \dots + \left(\frac{(2n-2)^2}{n^2} + 1\right)\right]
$$

**Step 4: Group the $1$'s and factor out $\frac{2^2}{n^2}$.**
There are $n$ terms of $1$ (corresponding to $r = 0, 1, \dots, n-1$), and the remaining terms are $2^2 + 4^2 + \dots + (2n-2)^2 = 2^2\bigl(1^2 + 2^2 + \dots + (n-1)^2\bigr)$:

$$
= 2\lim_{n \to \infty} \frac{1}{n}\left[(1 + 1 + \dots + 1)_{n\text{ terms}} + \frac{1}{n^2}\left(2^2 + 4^2 + \dots + (2n-2)^2\right)\right]
$$

$$
= 2\lim_{n \to \infty} \frac{1}{n}\left[n + \frac{2^2}{n^2}\left(1^2 + 2^2 + \dots + (n-1)^2\right)\right]
$$

**Step 5: Apply the sum-of-squares formula.**
Using $\sum_{k=1}^{n-1} k^2 = \frac{(n-1)n(2n-1)}{6}$:

$$
= 2\lim_{n \to \infty} \frac{1}{n}\left[n + \frac{2^2}{n^2} \cdot \frac{(n-1)n(2n-1)}{6}\right]
$$

Wait simplify $\frac{4}{6} = \frac{2}{3}$ and cancel one factor of $n$:

$$
= 2\lim_{n \to \infty} \frac{1}{n}\left[n + \frac{2(n-1)(2n-1)}{3n}\right]
$$

Distribute $\frac{1}{n}$ inside the brackets:

$$
= 2\lim_{n \to \infty} \left[1 + \frac{2}{3}\left(1 - \frac{1}{n}\right)\left(2 - \frac{1}{n}\right)\right]
$$

**Step 6: Evaluate the limit as $n \to \infty$.**
As $n \to \infty$, $\frac{1}{n} \to 0$:

$$
= 2\left[1 + \frac{2}{3}(1 - 0)(2 - 0)\right] = 2\left[1 + \frac{4}{3}\right] = 2\left(\frac{7}{3}\right) = \frac{14}{3}
$$

**Domain / Edge-Case Check:** $f(x) = x^2 + 1$ is continuous on $[1]$, and the sum has $n$ terms starting at $r = 0$ (where $f(0) = 1$) and ending at $r = n - 1$ (where $x_{n-1} = \frac{2(n-1)}{n}$).

### Example 4: Evaluating $\lim_{n \to \infty} \left(\frac{1}{n} + \frac{1}{n+1} + \frac{1}{n+2} + \dots + \frac{1}{4n}\right)$ via Limit of a Sum (JEE Level)

**Idea / Strategy:** Express the series in the form $\frac{1}{n}\sum f\left(\frac{r}{n}\right)$ by factoring $n$ from the denominator, then replace $\frac{r}{n} \to x$, $\frac{1}{n} \to dx$, and $\lim_{n\to\infty}\sum \to \int$ with limits determined by the first and last values of $\frac{r}{n}$.

**Step 1: Write the general term in $\Sigma$ notation.**
The denominator runs from $n + 0$ to $4n = n + 3n$:

$$
L = \lim_{n \to \infty} \sum_{r=0}^{3n} \frac{1}{n + r}
$$

**Step 2: Factor out $\frac{1}{n}$ to expose $\frac{r}{n}$.**

$$
L = \lim_{n \to \infty} \sum_{r=0}^{3n} \frac{1}{n\left(1 + \frac{r}{n}\right)}
$$

**Step 3: Convert to a definite integral.**
- Lower limit: as $n \to \infty$, for $r = 0$, $\frac{r}{n} = 0$.
- Upper limit: as $n \to \infty$, for $r = 3n$, $\frac{r}{n} = 3$.
- Replace $\frac{r}{n}$ with $x$ and $\frac{1}{n}$ with $dx$:

$$
L = \int_0^3 \frac{dx}{1 + x}
$$

**Step 4: Integrate and evaluate.**

$$
L = \bigl[\ln(1 + x)\bigr]_0^3 = \ln 4 - \ln 1 = \ln 4
$$

**Domain / Edge-Case Check:** On $[3]$, $1 + x \ge 1 > 0$, so the integrand $\frac{1}{1+x}$ is continuous and positive throughout the interval.

### Example 5: Evaluating $\lim_{n \to \infty} \sum_{r=1}^{n} \frac{r}{n^2}\sec^2\left(\frac{r^2}{n^2}\right)$ Using Definite Integration (JEE Level)

**Idea / Strategy:** Split $\frac{r}{n^2}$ into $\frac{1}{n} \cdot \frac{r}{n}$ so that the sum matches $\frac{1}{n}\sum f\left(\frac{r}{n}\right)$, then evaluate the resulting integral by substitution.

**Step 1: Rewrite the summand.**

$$
L = \lim_{n \to \infty} \sum_{r=1}^{n} \frac{1}{n} \cdot \frac{r}{n} \sec^2\left(\left(\frac{r}{n}\right)^2\right)
$$

**Step 2: Determine the limits of integration.**
- Lower limit ($r = 1$): $\lim_{n \to \infty} \frac{1}{n} = 0$.
- Upper limit ($r = n$): $\lim_{n \to \infty} \frac{n}{n} = 1$.

So:

$$
L = \int_0^1 x \sec^2(x^2)\,dx
$$

**Step 3: Evaluate by substitution.**
Put $x^2 = t$, so $2x\,dx = dt \implies x\,dx = \frac{dt}{2}$. When $x = 0$, $t = 0$; when $x = 1$, $t = 1$:

$$
L = \frac{1}{2}\int_0^1 \sec^2 t\,dt = \frac{1}{2}\bigl[\tan t\bigr]_0^1 = \frac{1}{2}(\tan 1 - \tan 0) = \frac{\tan 1}{2}
$$

**Domain / Edge-Case Check:** Since $1\text{ radian} < \frac{\pi}{2} \approx 1.57$, $\sec^2(x^2)$ is continuous and bounded on $[2]$.

---

## 3. The Dummy Variable Remark

The value of the definite integral of a function over a particular interval $[a, b]$ depends **only on the function $f$ and the interval $[a, b]$**, never on the symbol chosen to represent the independent variable.

If we denote the independent variable by $t$ or $u$ instead of $x$, we get the exact same value:

$$
\int_a^b f(x)\,dx = \int_a^b f(t)\,dt = \int_a^b f(u)\,du
$$

For this reason, the variable of integration is called a **dummy variable**.

### Example 6: Verifying Variable Independence for $\int_0^2 (t^2 + 1)\,dt$ (Easy)

**Idea / Strategy:** Apply the first-principle formula with $t$ as the variable of integration and observe that $t$ disappears completely once $f(a + rh)$ is formed.

**Step 1: Set up the limit of a sum with $t$.**
Here $a = 0$, $b = 2$, $h = \frac{2}{n}$, and $f(t) = t^2 + 1$.

$$
\int_0^2 (t^2 + 1)\,dt = 2\lim_{n \to \infty} \frac{1}{n}\left[f(0) + f\left(\frac{2}{n}\right) + \dots + f\left(\frac{2(n-1)}{n}\right)\right]
$$

**Step 2: Compare with Example 3.**
Because $f(0) = 0^2 + 1$, $f\left(\frac{2}{n}\right) = \left(\frac{2}{n}\right)^2 + 1$, and so on, every term in the sum is identical to Example 3. Thus:

$$
\int_0^2 (t^2 + 1)\,dt = \frac{14}{3} = \int_0^2 (x^2 + 1)\,dx
$$

**Domain / Edge-Case Check:** The dummy variable $t$ never appears in the final numerical answer $\frac{14}{3}$.

### Example 7: Using a Dummy Variable Substitution cleanly (Medium)

**Idea / Strategy:** Because the integration variable is a dummy variable, after substituting $x^2 = t$ in $\int_0^1 x\sec^2(x^2)\,dx$, you can immediately write the final variable as $t$ (or rename it back to $x$) without changing the value.

**Step 1: Substitute $x^2 = t$.**
From Example 5, $I = \int_0^1 x\sec^2(x^2)\,dx$. Setting $x^2 = t$ gives $2x\,dx = dt$, with limits $t = 0$ to $t = 1$:

$$
I = \frac{1}{2}\int_0^1 \sec^2 t\,dt
$$

**Step 2: Apply the dummy variable property.**
By the dummy variable remark, $\int_0^1 \sec^2 t\,dt = \int_0^1 \sec^2 x\,dx$. Either form evaluates to:

$$
I = \frac{1}{2}\bigl[\tan t\bigr]_0^1 = \frac{\tan 1}{2}
$$

**Domain / Edge-Case Check:** Make sure to update the limits of integration when changing variables so the interval $[2]$ matches the new variable $t$.

---

## Quick Formula Summary

| Concept | Formula | Condition / Domain |
| :--- | :--- | :--- |
| Subinterval width | $h = \frac{b - a}{n}$, $x_r = a + rh$ | $n$ equal subintervals on $[a, b]$; $h \to 0$ as $n \to \infty$ |
| Lower & upper sums | $s_n = h\sum_{r=0}^{n-1} f(x_r)$, $S_n = h\sum_{r=1}^{n} f(x_r)$ | $s_n < \text{Area}(PRSQP) < S_n$ for $f(x) > 0$ increasing |
| Limit-of-a-sum (general) | $\int_a^b f(x)\,dx = (b - a)\lim_{n \to \infty}\frac{1}{n}\sum_{r=0}^{n-1} f(a + rh)$ | $f$ continuous on $[a, b]$; $h = \frac{b - a}{n}$ |
| Limit-of-a-sum on $[2]$ | $\int_0^1 f(x)\,dx = \lim_{n \to \infty}\frac{1}{n}\sum_{r=0}^{n-1} f\left(\frac{r}{n}\right)$ | $a = 0$, $b = 1$, $h = \frac{1}{n}$ |
| Dummy variable | $\int_a^b f(x)\,dx = \int_a^b f(t)\,dt = \int_a^b f(u)\,du$ | Integral value is independent of variable symbol |

---

## Common Mistakes and JEE Traps

| Mistake (Wrong) | Correct Approach (Right) |
| :--- | :--- |
| **Dropping the $(b - a)$ factor:** Writing $\int_0^2 f(x)\,dx = \lim_{n\to\infty}\frac{1}{n}\sum_{r=0}^{n-1} f\left(\frac{2r}{n}\right)$ | The width is $h = \frac{b-a}{n} = \frac{2}{n}$, so you must keep $(b - a) = 2$ in front: $2\lim_{n\to\infty}\frac{1}{n}\sum_{r=0}^{n-1} f\left(\frac{2r}{n}\right)$. |
| **Using $n$ instead of $n - 1$ in the sum-of-squares formula:** Writing $\sum_{r=0}^{n-1} r^2 = \frac{n(n+1)(2n+1)}{6}$ | Since $r$ starts at $0$ and ends at $n - 1$, the last term is $(n-1)^2$, so $\sum_{r=1}^{n-1} r^2 = \frac{(n-1)n(2n-1)}{6}$. |
| **Counting $n-1$ constant terms instead of $n$:** Writing $1 + 1 + \dots + 1 = n - 1$ for $r = 0$ to $n - 1$ | From $r = 0$ to $r = n - 1$, there are $(n - 1) - 0 + 1 = n$ terms, so the sum of $1$'s is $n$. |

---

## Quick Check (Try It Yourself)

1. In the ab-initio formula $\int_a^b f(x)\,dx = (b - a)\lim_{n\to\infty}\frac{1}{n}\sum_{r=0}^{n-1} f(a + rh)$, what are the values of $h$ and $x_{n-1}$ for $\int_1^4 f(x)\,dx$?

<details>
<summary>Show Answer & Explanation</summary>

Here $a = 1$ and $b = 4$, so the subinterval width is:

$$h = \frac{b - a}{n} = \frac{4 - 1}{n} = \frac{3}{n}$$

The $(n-1)$-th partition point (the left endpoint of the last subinterval) is:

$$x_{n-1} = a + (n - 1)h = 1 + \frac{3(n - 1)}{n}$$

</details>

2. Evaluate $\lim_{n \to \infty} \left(\frac{1}{2n + 1} + \frac{1}{2n + 2} + \dots + \frac{1}{6n}\right)$ by expressing it as a definite integral.

<details>
<summary>Show Answer & Explanation</summary>

Write the sum in $\Sigma$ notation from $r = 1$ to $4n$ (since $2n + 4n = 6n$):

$$S_n = \sum_{r=1}^{4n} \frac{1}{2n + r} = \sum_{r=1}^{4n} \frac{1}{n} \cdot \frac{1}{2 + \frac{r}{n}}$$

As $n \to \infty$, $\frac{r}{n}$ runs from $\lim_{n\to\infty}\frac{1}{n} = 0$ to $\lim_{n\to\infty}\frac{4n}{n} = 4$:

$$\lim_{n \to \infty} S_n = \int_0^4 \frac{dx}{2 + x} = \bigl[\ln|2 + x|\bigr]_0^4 = \ln 6 - \ln 2 = \ln 3$$

</details>

3. Without evaluating the integral, state whether $\int_0^2 (x^2 + 1)\,dx$ and $\int_0^2 (t^2 + 1)\,dt$ have the same value, and name the property that justifies your answer.

<details>
<summary>Show Answer & Explanation</summary>

Yes, they have the exact same value ($\frac{14}{3}$). By the **dummy variable property**, the value of a definite integral depends only on the function and the interval $[a, b]$, not on the symbol ($x$ or $t$) used for the variable of integration.

</details>

