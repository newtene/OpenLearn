## Introduction

Many definite integrals that appear in JEE Main and JEE Advanced cannot be evaluated in closed form using elementary antiderivatives. A classic example is

$$
\int_0^1 e^{x^2}\,dx
$$

No combination of polynomials, exponentials, or trigonometric functions differentiates to $e^{x^2}$. Yet JEE problems routinely ask you to prove that such an integral lies between two numbers, find its greatest integer value, or compare two integrals without ever computing them explicitly.

Think of estimation like **trapping an irregular shape between two simple boxes**. Even if you do not know the exact area of a curved leaf, you can guarantee its area is larger than a rectangle that fits completely inside it and smaller than a rectangle (or triangle) that completely encloses it.

### Prerequisites

Before diving in, make sure you are comfortable with:

- The geometric meaning of $\int_a^b f(x)\,dx$ as the algebraic area under $y = f(x)$ from $x = a$ to $x = b$
- Finding global maxima and minima of a function on a closed interval $[a, b]$ using $f'(x) = 0$ and endpoint checks
- Basic area formulas for rectangles and triangles, and the Fundamental Theorem of Calculus

---

## 1. Non-Negativity and Comparison of Integrands

### Intuition and Formulas

If a curve $y = f(x)$ stays on or above the $x$-axis on $[a, b]$ (with $a < b$), the area it encloses cannot be negative. Extending this idea to two functions gives us the **Comparison Property**: if one curve always lies below another on $[a, b]$, then the area under the lower curve is smaller than the area under the upper curve.

1. **Non-Negativity Property:** If $f(x) \ge 0$ for all $x \in [a, b]$ with $a < b$, then

$$
\int_a^b f(x)\,dx \ge 0
$$

Moreover, if $f(x)$ is **continuous** and $f(x) \ge 0$ on $[a, b]$, and $\int_a^b f(x)\,dx = 0$, then $f(x) = 0$ for every $x \in [a, b]$.

2. **Comparison Property:** If $f(x) \le g(x)$ for all $x \in [a, b]$ with $a < b$, then

$$
\int_a^b f(x)\,dx \le \int_a^b g(x)\,dx
$$

If $f(x) < g(x)$ for all $x \in (a, b)$, then the strict inequality holds:

$$
\int_a^b f(x)\,dx < \int_a^b g(x)\,dx
$$

3. **Triangle Inequality for Integrals:** For any integrable function $f(x)$ on $[a, b]$ ($a < b$),

$$
\left|\int_a^b f(x)\,dx\right| \le \int_a^b |f(x)|\,dx
$$

### Step-by-Step Proof

Let $h(x) = g(x) - f(x)$. Since $f(x) \le g(x)$ on $[a, b]$, we have $h(x) \ge 0$ for all $x \in [a, b]$. By the non-negativity property,

$$
\int_a^b h(x)\,dx = \int_a^b \big(g(x) - f(x)\big)\,dx \ge 0
$$

Using linearity of the definite integral,

$$
\int_a^b g(x)\,dx - \int_a^b f(x)\,dx \ge 0 \implies \int_a^b f(x)\,dx \le \int_a^b g(x)\,dx
$$

For the triangle inequality, note that $-|f(x)| \le f(x) \le |f(x)|$ for all $x \in [a, b]$. Applying the comparison property across $[a, b]$ gives

$$
-\int_a^b |f(x)|\,dx \le \int_a^b f(x)\,dx \le \int_a^b |f(x)|\,dx \implies \left|\int_a^b f(x)\,dx\right| \le \int_a^b |f(x)|\,dx
$$

### Example 1: Zero Integral of a Non-Negative Continuous Function

If $f(x)$ is a continuous function such that $f(x) \ge 0$ for all $x \in [1, 2]$ and $\int_4^8 f(x)\,dx = 0$, find $f(6)$.

**Idea / Strategy:** A continuous, non-negative function has zero area on $[3, 4]$ only if the curve lies flat on the $x$-axis throughout $[3, 4]$.

**Step 1:** Check the sign and continuity of $f(x)$ on $[3, 4]$.
Since $[3, 4] \subset [1, 2]$, we know $f(x)$ is continuous and $f(x) \ge 0$ for all $x \in [3, 4]$.

**Step 2:** Apply the non-negativity property.
If $f(x) > 0$ on any subinterval of $[3, 4]$, then by continuity $\int_4^8 f(x)\,dx$ would have to be strictly greater than $0$. Since we are given $\int_4^8 f(x)\,dx = 0$, it must be that

$$
f(x) = 0 \quad \forall x \in [3, 4]
$$

**Step 3:** Evaluate at $x = 6$.
Since $6 \in [3, 4]$, we conclude that $f(6) = 0$.

### Example 2: Estimating $\int_0^1 e^{x^2}\,dx$ by Comparing Integrands

Estimate the value of $\int_0^1 e^{x^2}\,dx$ by comparing it with $\int_0^1 e^x\,dx$.

**Idea / Strategy:** On the open interval $(0, 1)$, squaring a positive number less than $1$ makes it smaller, so $0 < x^2 < x$. Since $e^t$ is strictly increasing, we can trap $e^{x^2}$ between $1$ and $e^x$.

**Step 1:** Compare the exponents on $(0, 1)$.
For every $x \in (0, 1)$, we have $0 < x^2 < x$.

**Step 2:** Exponentiate both sides (since $e^t$ is strictly increasing).

$$
e^0 < e^{x^2} < e^x \implies 1 < e^{x^2} < e^x \quad \forall x \in (0, 1)
$$

**Step 3:** Integrate over $[5]$.
By the comparison property,

$$
\int_0^1 1\,dx < \int_0^1 e^{x^2}\,dx < \int_0^1 e^x\,dx
$$

**Step 4:** Evaluate the outer integrals.

$$
[x]_0^1 < \int_0^1 e^{x^2}\,dx < [e^x]_0^1
$$

$$
1 < \int_0^1 e^{x^2}\,dx < e - 1
$$

Since $e \approx 2.718$, this gives the tight estimate $1 < \int_0^1 e^{x^2}\,dx < 1.718$.

### Example 3: Bounding an Integral Using the Triangle Inequality

If $f(x)$ is an integrable function such that $|f(x) - f(y)| < |x^2 - y^2|$ for all $x, y \in [a, b]$ (with $0 < a < b$), prove that

$$
\left|\int_a^b \frac{f(x) - f(a)}{x + a}\,dx\right| \le \frac{(a - b)^2}{2}
$$

**Idea / Strategy:** Move the absolute value inside the integral using the triangle inequality, then substitute the given upper bound on $|f(x) - f(a)|$ with $y = a$.

**Step 1:** Apply the triangle inequality for definite integrals.

$$
\left|\int_a^b \frac{f(x) - f(a)}{x + a}\,dx\right| \le \int_a^b \left|\frac{f(x) - f(a)}{x + a}\right|\,dx = \int_a^b \frac{|f(x) - f(a)|}{|x + a|}\,dx
$$

**Step 2:** Use the given inequality with $y = a$.
Since $|f(x) - f(a)| < |x^2 - a^2| = |x - a|\,|x + a|$ for $x \in [a, b]$, substituting this into the integral gives

$$
\int_a^b \frac{|f(x) - f(a)|}{|x + a|}\,dx \le \int_a^b \frac{|x^2 - a^2|}{|x + a|}\,dx = \int_a^b |x - a|\,dx
$$

**Step 3:** Remove the absolute value using $x \in [a, b]$.
Because $x \ge a$ on $[a, b]$, we have $|x - a| = x - a$.

$$
\int_a^b (x - a)\,dx = \left[\frac{(x - a)^2}{2}\right]_a^b = \frac{(b - a)^2}{2} = \frac{(a - b)^2}{2}
$$

Combining the inequalities yields

$$
\left|\int_a^b \frac{f(x) - f(a)}{x + a}\,dx\right| \le \frac{(a - b)^2}{2}
$$

---

## 2. Bounding Definite Integrals Using Greatest and Least Values

![Lower and upper rectangular sums bounding the area under a curve across subintervals](assets/darboux-bounds-svg.webp)
*Figure: Trapping the area under a curve between lower rectangles (minimum height on each subinterval) and upper rectangles (maximum height on each subinterval).*

### Intuition and Formula

Suppose a continuous function $f(x)$ stays between a minimum height $m$ and a maximum height $M$ over the interval $[a, b]$ ($a < b$). Then the area under $y = f(x)$ must be at least the area of the shortest rectangle of width $(b - a)$ and height $m$, and at most the area of the tallest rectangle of width $(b - a)$ and height $M$.

If $m$ and $M$ are the least (global minimum) and greatest (global maximum) values of $f(x)$ on $[a, b]$, then

$$
m(b - a) \le \int_a^b f(x)\,dx \le M(b - a)
$$

If $f(x)$ is non-constant on $[a, b]$, the strict inequalities hold:

$$
m(b - a) < \int_a^b f(x)\,dx < M(b - a)
$$

### Step-by-Step Proof

By definition of the least value $m$ and greatest value $M$ on $[a, b]$,

$$
m \le f(x) \le M \quad \forall x \in [a, b]
$$

Applying the comparison property across $[a, b]$ (with $a < b$),

$$
\int_a^b m\,dx \le \int_a^b f(x)\,dx \le \int_a^b M\,dx
$$

Evaluating the constant integrals on both ends gives

$$
m(b - a) \le \int_a^b f(x)\,dx \le M(b - a)
$$

### Example 4: Proving Bounds on a Rational Integral Using Critical Points

Prove that

$$
1 < \int_0^2 \frac{5 - x}{9 - x^2}\,dx < \frac{6}{5}
$$

**Idea / Strategy:** Find the global minimum $m$ and global maximum $M$ of $f(x) = \frac{5 - x}{9 - x^2}$ on $[1]$ by checking $f'(x) = 0$ and the endpoints $x = 0, 2$, then apply $m(b - a) < I < M(b - a)$.

**Step 1:** Check the domain on $[1]$.
For $x \in [1]$, $9 - x^2 \ge 5 > 0$, so $f(x)$ is continuous and differentiable everywhere on $[1]$.

**Step 2:** Find the critical points by differentiating $f(x)$.

$$
f'(x) = \frac{(9 - x^2)(-1) - (5 - x)(-2x)}{(9 - x^2)^2} = \frac{-9 + x^2 + 10x - 2x^2}{(9 - x^2)^2} = \frac{-x^2 + 10x - 9}{(9 - x^2)^2} = \frac{-(x - 9)(x - 1)}{(9 - x^2)^2}
$$

Setting $f'(x) = 0$ gives $x = 1$ or $x = 9$. Only $x = 1$ lies in the interval $[1]$.

**Step 3:** Evaluate $f(x)$ at the critical point and the endpoints.

| Point $x$ | Value of $f(x) = \frac{5 - x}{9 - x^2}$ | Decimal Approximation |
| --- | --- | --- |
| $x = 0$ | $\frac{5}{9}$ | $\approx 0.556$ |
| $x = 1$ | $\frac{4}{8} = \frac{1}{2}$ | $0.500$ |
| $x = 2$ | $\frac{3}{5}$ | $0.600$ |

From the table, the least value is $m = f(1) = \frac{1}{2}$ and the greatest value is $M = f(2) = \frac{3}{5}$.

**Step 4:** Apply the bounding formula on $[1]$.
Since $f(x)$ is non-constant on $[1]$,

$$
(2 - 0) \cdot \frac{1}{2} < \int_0^2 \frac{5 - x}{9 - x^2}\,dx < (2 - 0) \cdot \frac{3}{5}
$$

$$
1 < \int_0^2 \frac{5 - x}{9 - x^2}\,dx < \frac{6}{5}
$$

### Example 5: Bounding a Trigonometric-Rational Integral

Prove that

$$
\int_{10}^{19} \frac{\sin x}{1 + x^8}\,dx < 10^{-7}
$$

**Idea / Strategy:** Bound the numerator using $|\sin x| \le 1$ and the denominator using the minimum value of $1 + x^8$ on $[2, 6]$, then multiply by the interval width $(19 - 10)$.

**Step 1:** Bound the integrand on $[2, 6]$.
For all $x \in [2, 6]$, we know $\sin x \le 1$ and $1 + x^8 > x^8 \ge 10^8$. Therefore,

$$
\frac{\sin x}{1 + x^8} < \frac{1}{10^8} = 10^{-8}
$$

**Step 2:** Integrate the upper bound over $[2, 6]$.

$$
\int_{10}^{19} \frac{\sin x}{1 + x^8}\,dx < \int_{10}^{19} 10^{-8}\,dx = (19 - 10) \cdot 10^{-8} = 9 \times 10^{-8}
$$

**Step 3:** Compare with $10^{-7}$.
Since $9 \times 10^{-8} < 10 \times 10^{-8} = 10^{-7}$, we have

$$
\int_{10}^{19} \frac{\sin x}{1 + x^8}\,dx < 10^{-7}
$$

---

## 3. Geometric Area Estimation Using Rectangles and Triangles

![Area under a concave-upward curve bounded by a trapezoid formed from a rectangle and a triangle](assets/trapezoid-estimation-svg.webp)
*Figure: Using a trapezoid (rectangle plus triangle) to tighten the upper bound on the area under a concave-upward curve.*

### Intuition and Formulas

When an integrand $f(x)$ is strictly increasing and positive on $[a, b]$, the rectangle bound gives

$$
f(a)(b - a) < \int_a^b f(x)\,dx < f(b)(b - a)
$$

However, the outer rectangle of height $f(b)$ often wastes a lot of empty space above the curve. If the curve is **concave upward** ($f''(x) > 0$) on $[a, b]$, the curve lies strictly below the straight secant line connecting $(a, f(a))$ and $(b, f(b))$.

Instead of bounding the area by the full outer rectangle, we can bound it by the **inner rectangle plus a right triangle** (a trapezoid):

$$
f(a)(b - a) < \int_a^b f(x)\,dx < f(a)(b - a) + \frac{1}{2}(b - a)\big(f(b) - f(a)\big) = \frac{f(a) + f(b)}{2}(b - a)
$$

This cuts the excess upper area in half and gives a noticeably sharper upper bound.

### Example 6: Estimating $\int_0^1 e^{x^2}\,dx$ Using Rectangles and Triangles

Estimate the value of $I = \int_0^1 e^{x^2}\,dx$ using (i) rectangles, and (ii) a triangle.

**Idea / Strategy:** Analyze the monotonicity and concavity of $f(x) = e^{x^2}$ on $[5]$, then compare the area under the curve with the inner rectangle, outer rectangle, and trapezoid formed by a rectangle and a triangle.

**Step 1:** Check monotonicity and concavity on $[5]$.
Let $f(x) = e^{x^2}$.

- $f'(x) = 2x e^{x^2} > 0$ on $(0, 1)$, so $f(x)$ is strictly increasing on $[5]$.
- $f''(x) = (2 + 4x^2)e^{x^2} > 0$ on $[5]$, so the curve is strictly concave upward.
- At the endpoints: $f(0) = e^0 = 1$ and $f(1) = e^1 = e$.

Let the key vertices in the coordinate plane be $O(0, 0)$, $A(1, 0)$, $B(1, e)$, $C(0, e)$, $D(0, 1)$, and $E(1, 1)$.

**Step 2 (Part i): Estimation using rectangles.**
Because $f(x)$ is strictly increasing on $[5]$, the area under $y = e^{x^2}$ lies strictly between the inner rectangle $OAED$ (width $1$, height $1$) and the outer rectangle $OABC$ (width $1$, height $e$):

$$
\text{Area}(OAED) < \int_0^1 e^{x^2}\,dx < \text{Area}(OABC)
$$

$$
1 \cdot 1 < \int_0^1 e^{x^2}\,dx < 1 \cdot e
$$

$$
1 < \int_0^1 e^{x^2}\,dx < e
$$

**Step 3 (Part ii): Estimation using a triangle.**
Because $y = e^{x^2}$ is concave upward on $[5]$, the curve lies strictly below the secant line segment $DB$ joining $D(0, 1)$ and $B(1, e)$. Thus, the area under the curve is strictly less than the sum of rectangle $OAED$ and right triangle $\triangle DEB$ (with base $DE = 1$ and height $EB = e - 1$):

$$
\text{Area}(OAED) < \int_0^1 e^{x^2}\,dx < \text{Area}(OAED) + \text{Area}(\triangle DEB)
$$

$$
1 < \int_0^1 e^{x^2}\,dx < 1 + \frac{1}{2}(1)(e - 1)
$$

$$
1 < \int_0^1 e^{x^2}\,dx < \frac{e + 1}{2}
$$

### Example 7: Comparing All Three Estimates for $\int_0^1 e^{x^2}\,dx$

Compare the bounds obtained for $I = \int_0^1 e^{x^2}\,dx$ across the three methods in Examples 2 and 6.

**Idea / Strategy:** Substitute $e \approx 2.718$ to see how geometric refinements and integrand comparisons progressively narrow the interval.

| Method Used | Resulting Inequality | Numerical Range (using $e \approx 2.718$) |
| --- | --- | --- |
| Outer Rectangle (Ex. 6i) | $1 < I < e$ | $1 < I < 2.718$ |
| Inner Rectangle + Triangle (Ex. 6ii) | $1 < I < \frac{e + 1}{2}$ | $1 < I < 1.859$ |
| Comparing $e^{x^2} < e^x$ (Ex. 2) | $1 < I < e - 1$ | $1 < I < 1.718$ |

All three methods confirm that $1 < \int_0^1 e^{x^2}\,dx < 2$, which immediately tells us that $\left[\int_0^1 e^{x^2}\,dx\right] = 1$ (where $[\cdot]$ is the greatest integer function).

---

## Quick Formula Summary

| Concept | Formula | Condition / Domain |
| --- | --- | --- |
| Non-Negativity | $\int_a^b f(x)\,dx \ge 0$ | $f(x) \ge 0$ on $[a, b]$, $a < b$ |
| Zero Integral Criterion | $\int_a^b f(x)\,dx = 0 \implies f(x) = 0$ | $f$ continuous and $f(x) \ge 0$ on $[a, b]$, $a < b$ |
| Comparison Theorem | $\int_a^b f(x)\,dx \le \int_a^b g(x)\,dx$ | $f(x) \le g(x)$ on $[a, b]$, $a < b$ |
| Triangle Inequality | $\left\|\int_a^b f(x)\,dx\right\| \le \int_a^b \|f(x)\|\,dx$ | $f$ integrable on $[a, b]$, $a < b$ |
| Min-Max (Rectangle) Bound | $m(b - a) \le \int_a^b f(x)\,dx \le M(b - a)$ | $m = \min_{[a, b]} f$, $M = \max_{[a, b]} f$, $a < b$ |
| Trapezoid / Triangle Bound | $f(a)(b - a) < \int_a^b f(x)\,dx < \frac{f(a) + f(b)}{2}(b - a)$ | $f$ increasing and concave upward ($f'' > 0$) on $[a, b]$ |

---

## Common Mistakes and JEE Traps

1. **Checking only endpoints for $m$ and $M$**
   - **Wrong:** Assuming the minimum and maximum of $f(x)$ on $[a, b]$ always occur at $x = a$ and $x = b$. (In Example 4, $f(0) = \frac{5}{9}$ and $f(2) = \frac{3}{5}$, but the true minimum was at the interior point $x = 1$, where $f(1) = \frac{1}{2}$!)
   - **Right:** Always solve $f'(x) = 0$ (and check where $f'(x)$ is undefined) inside $(a, b)$ before comparing values at critical points and endpoints.

2. **Assuming $\int_a^b f(x)\,dx \ge 0 \implies f(x) \ge 0$ on $[a, b]$**
   - **Wrong:** Concluding that $f(x)$ must be non-negative everywhere just because its definite integral is positive or zero.
   - **Right:** The integral only measures *net* algebraic area. A function can dip below the $x$-axis on part of $[a, b]$ and still have a positive integral if the area above the $x$-axis is larger.

3. **Using the triangle/trapezoid upper bound on a concave-downward curve**
   - **Wrong:** Writing $\int_a^b f(x)\,dx < \frac{f(a) + f(b)}{2}(b - a)$ for *every* increasing function.
   - **Right:** That upper bound holds only when $f(x)$ is **concave upward** ($f''(x) > 0$), so the secant line lies *above* the curve. If $f''(x) < 0$ (concave downward), the secant line lies *below* the curve, so $\frac{f(a) + f(b)}{2}(b - a)$ becomes a **lower** bound instead!

---

## Quick Check (Try It Yourself)

1. If $f(x)$ is continuous on $[5, 7]$, $f(x) \ge 0$ for all $x \in [5, 7]$, and $\int_2^4 f(x)\,dx = 0$, what is the value of $f(3)$?

<details>
<summary>Show Answer & Explanation</summary>

Since $f(x)$ is continuous and $f(x) \ge 0$ on $[1, 3] \subset [5, 7]$, the condition $\int_2^4 f(x)\,dx = 0$ forces $f(x) = 0$ for all $x \in [1, 3]$. Because $3 \in [1, 3]$, we have $f(3) = 0$.

</details>

2. Using the greatest and least values of $f(x) = \frac{1}{1 + x^2}$ on $[5]$, find a lower and upper bound for $I = \int_0^1 \frac{dx}{1 + x^2}$.

<details>
<summary>Show Answer & Explanation</summary>

On $[5]$, $f(x) = \frac{1}{1 + x^2}$ is strictly decreasing since $1 + x^2$ increases from $1$ to $2$. Thus, the least value is $m = f(1) = \frac{1}{2}$ and the greatest value is $M = f(0) = 1$.

Applying $m(b - a) < I < M(b - a)$ with $b - a = 1 - 0 = 1$:

$$\frac{1}{2} < \int_0^1 \frac{dx}{1 + x^2} < 1$$

(Indeed, the exact value is $\frac{\pi}{4} \approx 0.785$, which lies strictly between $0.5$ and $1$.)

</details>

3. Without evaluating the integral, prove that $\int_0^{\pi/2} \sin^2 x\,dx < \int_0^{\pi/2} \sin x\,dx$.

<details>
<summary>Show Answer & Explanation</summary>

For all $x \in \left(0, \frac{\pi}{2}\right)$, we have $0 < \sin x < 1$. Multiplying both sides of $\sin x < 1$ by the positive quantity $\sin x$ gives

$$\sin^2 x < \sin x \quad \forall x \in \left(0, \frac{\pi}{2}\right)$$

By the comparison property of definite integrals on $\left[0, \frac{\pi}{2}\right]$,

$$\int_0^{\pi/2} \sin^2 x\,dx < \int_0^{\pi/2} \sin x\,dx$$

</details>

