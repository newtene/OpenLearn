# Change of Variable and Boundedness Techniques

## Introduction

Many JEE trigonometric equations look intimidating at first glance they mix products like $\sin x \cos x$ with sums like $\sin x + \cos x$, raise expressions to trigonometric powers, or combine two different variables such as $x$ and $y$ in a single equation. Trying to expand everything into $\sin x$ or $\cos x$ alone often leads to fourth-degree polynomials or dead ends.

Two powerful problem-solving techniques cut through this complexity:

1. **Change of Variable (Substitution):** When an equation is built symmetrically out of $\sin x \pm \cos x$ and $\sin x \cos x$, a single algebraic substitution turns the entire trigonometric equation into a simple polynomial in $t$.
2. **Boundedness of Functions:** Because $\sin \theta$ and $\cos \theta$ can never exceed $1$ or drop below $-1$, an equation that forces a sum, power, or product to hit an extreme boundary value locks each piece into a single fixed value often solving two-variable or high-power equations in just a few lines.

**Prerequisites:** Before starting, you should be comfortable with the fundamental identity $\sin^2 x + \cos^2 x = 1$, double-angle identities ($\sin 2x = 2\sin x \cos x$), the auxiliary argument method for $a\sin\theta + b\cos\theta = c$, and general solutions of standard trigonometric equations ($\sin\theta = 0, \pm 1$ and $\cos\theta = 0, \pm 1$).

```mermaid
flowchart TD
    A["Trigonometric Equation"] --> B{"Contains sin x ± cos x<br>and sin x cos x?"}
    B -- "Yes" --> C["Use Change of Variable:<br>t = sin x ± cos x"]
    C --> D["Check domain:<br>|t| ≤ √2"]
    B -- "No" --> E{"RHS/LHS hits an<br>extreme value or bound?"}
    E -- "Yes" --> F["Use Boundedness:<br>Lock each term to its extreme"]
    F --> G["Solve simultaneous<br>conditions"]
```

---

## Type 5: Solving Equations by a Change of Variable

### Theory and Derivation

Equations of the form

$$
P(\sin x \pm \cos x, \sin x \cos x) = 0
$$

where $P(y, z)$ is a polynomial, can be solved systematically by substituting:

$$
\cos x \pm \sin x = t
$$

Squaring both sides connects the sum (or difference) directly to the product $\sin x \cos x$:

$$
(\cos x \pm \sin x)^2 = t^2
$$

$$
\cos^2 x + \sin^2 x \pm 2\sin x \cos x = t^2
$$

Since $\sin^2 x + \cos^2 x = 1$, this simplifies to:

$$
1 \pm 2\sin x \cos x = t^2 \implies \sin x \cos x = \pm \frac{t^2 - 1}{2}
$$

Specifically:

- If $\sin x + \cos x = t$, then $2\sin x \cos x = t^2 - 1$, so $\sin x \cos x = \dfrac{t^2 - 1}{2}$.
- If $\sin x - \cos x = t$ (or $\cos x - \sin x = t$), then $2\sin x \cos x = 1 - t^2$, so $\sin x \cos x = \dfrac{1 - t^2}{2}$.

**Crucial Domain Check on $t$:** Using the auxiliary argument bound $|a\sin x + b\cos x| \le \sqrt{a^2 + b^2}$ with $a = 1, b = \pm 1$:

$$
|t| = |\sin x \pm \cos x| \le \sqrt{1^2 + 1^2} = \sqrt{2} \implies t \in [-\sqrt{2}, \sqrt{2}]
$$

Any root $t$ of the resulting polynomial that lies outside $[-\sqrt{2}, \sqrt{2}]$ must be rejected immediately.

### Example 1: Basic Sum-and-Product Substitution (Easy)

Solve the equation:

$$
\sin x + \cos x = 1 + \sin x \cos x
$$

**Idea / Strategy:** Both $\sin x + \cos x$ and $\sin x \cos x$ appear in the equation. Substitute $\sin x + \cos x = t$ to convert it into a quadratic equation in $t$, check the domain $|t| \le \sqrt{2}$, and then solve for $x$.

**Step 1: Apply the substitution.**
Let $\sin x + \cos x = t$. Squaring both sides gives:

$$
\sin^2 x + \cos^2 x + 2\sin x \cos x = t^2
$$

$$
1 + 2\sin x \cos x = t^2 \implies \sin x \cos x = \frac{t^2 - 1}{2}
$$

**Step 2: Form and solve the quadratic in $t$.**
Substitute $\sin x + \cos x = t$ and $\sin x \cos x = \dfrac{t^2 - 1}{2}$ into the original equation:

$$
t = 1 + \frac{t^2 - 1}{2}
$$

Multiply both sides by $2$:

$$
2t = 2 + t^2 - 1
$$

$$
t^2 - 2t + 1 = 0 \implies (t - 1)^2 = 0 \implies t = 1
$$

**Step 3: Check the domain of $t$.**
Since $-\sqrt{2} \le 1 \le \sqrt{2}$, $t = 1$ is valid.

**Step 4: Solve for $x$.**

$$
\sin x + \cos x = 1
$$

Divide both sides by $\sqrt{1^2 + 1^2} = \sqrt{2}$ (introducing the auxiliary argument):

$$
\frac{1}{\sqrt{2}}\cos x + \frac{1}{\sqrt{2}}\sin x = \frac{1}{\sqrt{2}}
$$

$$
\cos\left(x - \frac{\pi}{4}\right) = \cos\left(\frac{\pi}{4}\right)
$$

Using the general solution $\cos\theta = \cos\alpha \implies \theta = 2n\pi \pm \alpha$:

$$
x - \frac{\pi}{4} = 2n\pi \pm \frac{\pi}{4}, \quad n \in I
$$

Taking the $+$ and $-$ signs separately:

$$
x = 2n\pi + \frac{\pi}{2} \quad \text{or} \quad x = 2n\pi, \quad n \in I
$$

### Example 2: Rejecting Extraneous Roots via $|t| \le \sqrt{2}$ (Medium)

Find the general solution of:

$$
5(\sin x + \cos x) = 5 + 2\sin x \cos x
$$

**Idea / Strategy:** Substitute $t = \sin x + \cos x$ so that $2\sin x \cos x = t^2 - 1$. Solve the resulting quadratic and use the boundedness condition $t \in [-\sqrt{2}, \sqrt{2}]$ to filter out impossible roots.

**Step 1: Substitute $t = \sin x + \cos x$.**
Squaring gives $2\sin x \cos x = t^2 - 1$. Substituting into the given equation:

$$
5t = 5 + (t^2 - 1)
$$

$$
t^2 - 5t + 4 = 0
$$

**Step 2: Factor and check domain.**

$$
(t - 1)(t - 4) = 0 \implies t = 1 \quad \text{or} \quad t = 4
$$

Since $|\sin x + \cos x| \le \sqrt{2} \approx 1.414$, the value $t = 4$ is impossible and is rejected.

**Step 3: Solve for $t = 1$.**

$$
\sin x + \cos x = 1 \implies \cos\left(x - \frac{\pi}{4}\right) = \frac{1}{\sqrt{2}} = \cos\left(\frac{\pi}{4}\right)
$$

$$
x - \frac{\pi}{4} = 2n\pi \pm \frac{\pi}{4}, \quad n \in I
$$

Hence, the general solution is:

$$
x = 2n\pi \quad \text{or} \quad x = 2n\pi + \frac{\pi}{2}, \quad n \in I
$$

---

## Boundedness of Trigonometric Functions

![Graphs of sin(x) and cos(x) over one period from 0 to 2pi](content/jee/mathematics/functions/assets/sine-cosine-period.webp)
*Figure: Graphs of sin(x) and cos(x) over one full period, showing both curves strictly bounded between -1 and 1.*

### Extreme Values of Sine and Cosine

For every real angle $\theta$, the sine and cosine functions are strictly bounded between $-1$ and $1$:

![Unit circle showing standard angles and (cos theta, sin theta) coordinates](assets/unit-circle-angles.webp)
*Figure: Unit circle coordinates (cos theta, sin theta) illustrating why both ratios lie in [-1, 1] and where extreme values +/-1 occur.*

$$
-1 \le \sin\theta \le 1 \quad \text{and} \quad -1 \le \cos\theta \le 1
$$

Even-powered terms are non-negative and bounded above by $1$:

$$
0 \le \sin^{2k}\theta \le 1 \quad \text{and} \quad 0 \le \cos^{2k}\theta \le 1 \quad (k \in \mathbb{N})
$$

More generally, any linear combination of $\sin\theta$ and $\cos\theta$ is bounded by the auxiliary argument inequality:

$$
|a\sin\theta + b\cos\theta| \le \sqrt{a^2 + b^2}
$$

**Why this solves equations:** If an equation asks for $\sin\theta + \cos\phi = 2$, the only way two numbers that are each at most $1$ can add up to $2$ is if **both** are simultaneously equal to $1$. One equation splits into a system of simultaneous equations, each easy to solve.

The general solutions for the extreme values are:

- $\sin\theta = 1 \implies \theta = 2n\pi + \dfrac{\pi}{2} = (4n + 1)\dfrac{\pi}{2}, \quad n \in I$
- $\sin\theta = -1 \implies \theta = 2n\pi - \dfrac{\pi}{2} = (4n - 1)\dfrac{\pi}{2}, \quad n \in I$
- $\cos\theta = 1 \implies \theta = 2n\pi, \quad n \in I$
- $\cos\theta = -1 \implies \theta = (2n + 1)\pi, \quad n \in I$

### Example 3: Two-Variable Equation via Upper Bounds (Easy)

Solve for $x$ and $y$:

$$
\sin x + \sin y = 2
$$

**Idea / Strategy:** A single equation in two variables normally has infinitely many continuous solutions, but because $\sin x \le 1$ and $\sin y \le 1$, their sum can reach $2$ only when both reach their maximum value of $1$.

**Step 1: Apply the upper bound.**
Since $\sin x \le 1$ and $\sin y \le 1$ for all real $x, y$:

$$
\sin x + \sin y \le 1 + 1 = 2
$$

**Step 2: Force equality in each term.**
Equality holds if and only if:

$$
\sin x = 1 \quad \text{and} \quad \sin y = 1
$$

**Step 3: Write the general solutions.**

$$
x = 2n\pi + \frac{\pi}{2} = (4n + 1)\frac{\pi}{2}, \quad n \in I
$$

$$
y = 2m\pi + \frac{\pi}{2} = (4m + 1)\frac{\pi}{2}, \quad m \in I
$$

*(Note: $n$ and $m$ are independent integers.)*

### Example 4: Comparing Opposite Bounds on LHS and RHS (Easy)

Solve the equation:

$$
\cos^5 x = 1 + \sin^4 x
$$

**Idea / Strategy:** Compare the maximum possible value of the LHS with the minimum possible value of the RHS. If $\text{LHS} \le 1$ and $\text{RHS} \ge 1$, the only possible solutions occur where both sides equal $1$.

**Step 1: Bound the LHS and RHS.**
For all real $x$:

- Since $\cos x \le 1$, raising to the 5th power gives $\cos^5 x \le 1$.
- Since $\sin^4 x \ge 0$, adding $1$ gives $1 + \sin^4 x \ge 1$.

**Step 2: Equate both sides to the meeting point $1$.**
For $\cos^5 x = 1 + \sin^4 x$ to hold, we must have:

$$
\cos^5 x = 1 \quad \text{and} \quad 1 + \sin^4 x = 1
$$

$$
\implies \cos x = 1 \quad \text{and} \quad \sin x = 0
$$

**Step 3: Find the common solution.**
$\cos x = 1 \implies x = 2n\pi$, $n \in I$. At $x = 2n\pi$, $\sin(2n\pi) = 0$ is automatically satisfied.

Thus, $x = 2n\pi$, $n \in I$.

### Example 5: High-Power Difference Equation (Medium)

Solve the equation:

$$
\cos^{50} x - \sin^{50} x = 1
$$

**Idea / Strategy:** Even powers are non-negative and at most $1$. Maximize the difference $\cos^{50} x - \sin^{50} x$ by maximizing the positive term and minimizing the subtracted term.

**Step 1: Establish the upper bound.**
For all real $x$, $\cos^{50} x \le 1$ and $\sin^{50} x \ge 0$. Therefore:

$$
\cos^{50} x - \sin^{50} x \le 1 - 0 = 1
$$

**Step 2: Enforce equality.**
Equality holds if and only if:

$$
\cos^{50} x = 1 \quad \text{and} \quad \sin^{50} x = 0
$$

$$
\implies \cos x = \pm 1 \quad \text{and} \quad \sin x = 0
$$

**Step 3: Write the general solution.**
Both $\cos x = \pm 1$ and $\sin x = 0$ are satisfied simultaneously at integer multiples of $\pi$:

$$
x = n\pi, \quad n \in I
$$

---

## Type 6: Advanced Boundedness and Common Solutions

In JEE-level problems, the boundedness structure is often disguised behind algebraic expansion, exponential expressions, or two different frequencies whose solutions must be intersected using Arithmetic Progressions (APs) and Least Common Multiple (LCM).

### Example 6: Hidden Boundedness and Common AP Solution via LCM (JEE Level)

Solve the equation:

$$
\sin x\left(\cos\frac{x}{4} - 2\sin x\right) + \left(1 + \sin\frac{x}{4} - 2\cos x\right)\cos x = 0
$$

**Idea / Strategy:** Expand the brackets and group terms using $\sin(A + B)$ and $\sin^2 x + \cos^2 x = 1$. Once reduced to a sum of two bounded functions equaling $2$, find the arithmetic progression of solutions for each condition and take their intersection using LCM.

**Step 1: Expand and simplify using trigonometric identities.**

$$
\sin x \cos\frac{x}{4} - 2\sin^2 x + \cos x + \cos x \sin\frac{x}{4} - 2\cos^2 x = 0
$$

Group the $\sin(x + \frac{x}{4})$ terms and the $-2(\sin^2 x + \cos^2 x)$ terms:

$$
\left(\sin x \cos\frac{x}{4} + \cos x \sin\frac{x}{4}\right) + \cos x - 2(\sin^2 x + \cos^2 x) = 0
$$

$$
\sin\left(\frac{5x}{4}\right) + \cos x - 2(1) = 0
$$

$$
\sin\left(\frac{5x}{4}\right) + \cos x = 2
$$

**Step 2: Apply boundedness.**
Since $\sin\theta \le 1$ and $\cos\theta \le 1$:

$$
\sin\left(\frac{5x}{4}\right) = 1 \quad \text{and} \quad \cos x = 1
$$

**Step 3: List the solutions as Arithmetic Progressions (APs).**

From $\cos x = 1$:

$$
x = 2\pi, 4\pi, 6\pi, 8\pi, \dots \quad (\text{or } 2k\pi, \; k \in I)
$$

This is an AP with common difference $d_1 = 2\pi$.

From $\sin\left(\frac{5x}{4}\right) = 1$:

$$
\frac{5x}{4} = 2m\pi + \frac{\pi}{2} \implies x = \frac{2\pi}{5} + \frac{8m\pi}{5}, \quad m \in I
$$

For $m = 0, 1, 2, \dots$:

$$
x = \frac{2\pi}{5}, \; \frac{10\pi}{5} (= 2\pi), \; \frac{18\pi}{5}, \dots
$$

This is an AP with common difference $d_2 = \dfrac{8\pi}{5}$.

**Step 4: Find the common AP using LCM.**
- First common term: $a = 2\pi$.
- Common difference of the intersection AP:

$$
d = \text{LCM}\left(2\pi, \frac{8\pi}{5}\right) = \frac{\text{LCM}(2, 8)}{\text{HCF}(1, 5)}\pi = \frac{40\pi}{5} = 8\pi
$$

Therefore, the general solution is the general term of this common AP:

$$
x = 2\pi + 8n\pi = 2(4n + 1)\pi, \quad n \in I
$$

### Example 7: Exponential-Trigonometric Equation with Domain Restriction (JEE Level)

Solve for $x \in [0, \pi]$:

$$
(\sin x + \cos x)^{1 + \sin 2x} = 2
$$

**Idea / Strategy:** Bound both the base $\sin x + \cos x$ and the exponent $1 + \sin 2x$. Check both positive and negative extreme values of the base, and verify which solutions fall inside the given domain $[0, \pi]$.

**Step 1: Bound the base and the exponent.**
- Base: $\sin x + \cos x = \sqrt{2}\sin\left(x + \dfrac{\pi}{4}\right) \in [-\sqrt{2}, \sqrt{2}]$.
- Exponent: Since $-1 \le \sin 2x \le 1$, we have $0 \le 1 + \sin 2x \le 2$.

**Step 2: Analyze when $(\sin x + \cos x)^{1 + \sin 2x} = 2$.**
- **Case 1 ($\sin x + \cos x > 0$):** Since $0 < \sin x + \cos x \le \sqrt{2}$ and $1 + \sin 2x \le 2$, the expression is at most $(\sqrt{2})^2 = 2$. Equality holds if and only if:

$$
\sin x + \cos x = \sqrt{2} \quad \text{and} \quad 1 + \sin 2x = 2
$$

From $\sin x + \cos x = \sqrt{2} \implies \cos\left(x - \dfrac{\pi}{4}\right) = 1 \implies x = 2n\pi + \dfrac{\pi}{4}$.

From $\sin 2x = 1 \implies 2x = 2m\pi + \dfrac{\pi}{2} \implies x = m\pi + \dfrac{\pi}{4}$.

In $[0, \pi]$, taking $n = 0$ and $m = 0$ gives the common value $x = \dfrac{\pi}{4}$.

- **Case 2 ($\sin x + \cos x < 0$):** Notice that $(-\sqrt{2})^2 = 2$ also satisfies the equation when $\sin x + \cos x = -\sqrt{2}$ and $1 + \sin 2x = 2$. However, $\sin x + \cos x = -\sqrt{2}$ gives $x = 2n\pi + \dfrac{5\pi}{4}$, and none of these values lie in the interval $[0, \pi]$ (for $x \in [0, \pi]$, $\sin x \ge 0$, so $\sin x + \cos x$ cannot reach $-\sqrt{2}$).

**Final Answer:** The unique solution in $[0, \pi]$ is $x = \dfrac{\pi}{4}$.

### Example 8: Boundedness Inequality in Two Variables (JEE Level)

Solve for $x$ and $y$:

$$
2^{\frac{1}{\cos^2 x}} \sqrt{y^2 - y + \frac{1}{2}} \le 1
$$

**Idea / Strategy:** Complete the square inside the square root and use $0 < \cos^2 x \le 1$ to find the minimum possible value of each factor. If the product is at least $1$, then $\le 1$ forces equality in both factors.

**Step 1: Domain check.**
For $\dfrac{1}{\cos^2 x}$ to be defined, $\cos x \ne 0$.

**Step 2: Complete the square in $y$.**

$$
y^2 - y + \frac{1}{2} = \left(y - \frac{1}{2}\right)^2 + \frac{1}{4} = \left(y - \frac{1}{2}\right)^2 + \left(\frac{1}{2}\right)^2
$$

Since $\left(y - \dfrac{1}{2}\right)^2 \ge 0$:

$$
\sqrt{y^2 - y + \frac{1}{2}} \ge \sqrt{0 + \left(\frac{1}{2}\right)^2} = \frac{1}{2}
$$

**Step 3: Bound the exponential factor.**
Since $0 < \cos^2 x \le 1$, taking reciprocals reverses the inequality:

$$
\frac{1}{\cos^2 x} \ge 1 \implies 2^{\frac{1}{\cos^2 x}} \ge 2^1 = 2
$$

**Step 4: Multiply the two positive lower bounds.**

$$
2^{\frac{1}{\cos^2 x}} \sqrt{y^2 - y + \frac{1}{2}} \ge 2 \times \frac{1}{2} = 1
$$

**Step 5: Force equality.**
Because the given inequality requires the product to be $\le 1$, equality must hold in both factors simultaneously:

1. $2^{\frac{1}{\cos^2 x}} = 2 \implies \cos^2 x = 1 \implies \sin x = 0 \implies x = n\pi, \quad n \in I$.
2. $\left(y - \dfrac{1}{2}\right)^2 = 0 \implies y = \dfrac{1}{2}$.

---

## Quick Formula Summary

| Concept | Formula / Substitution | Condition / Domain |
| :--- | :--- | :--- |
| Type 5 Substitution ($+$) | $t = \sin x + \cos x \implies \sin x \cos x = \dfrac{t^2 - 1}{2}$ | $\|t\| \le \sqrt{2}$, i.e., $t \in [-\sqrt{2}, \sqrt{2}]$ |
| Type 5 Substitution ($-$) | $t = \sin x - \cos x \implies \sin x \cos x = \dfrac{1 - t^2}{2}$ | $\|t\| \le \sqrt{2}$, i.e., $t \in [-\sqrt{2}, \sqrt{2}]$ |
| Basic Bounds | $-1 \le \sin\theta \le 1, \quad -1 \le \cos\theta \le 1$ | $\theta \in \mathbb{R}$ |
| Auxiliary Argument Bound | $-\sqrt{a^2 + b^2} \le a\sin\theta + b\cos\theta \le \sqrt{a^2 + b^2}$ | $a, b, \theta \in \mathbb{R}$ |
| Extreme Value Solutions | $\sin\theta = 1 \implies (4n+1)\dfrac{\pi}{2}$; $\cos\theta = 1 \implies 2n\pi$; $\cos\theta = \pm 1 \implies n\pi$ | $n \in I$ |
| Intersection of Two APs | Common difference $d = \text{LCM}(d_1, d_2)$ | Must share at least one common term $a$ |

---

## Common Mistakes and JEE Traps

1. **Forgetting the domain bound $|t| \le \sqrt{2}$ in Type 5 substitutions:**
   - **Wrong:** Solving $t^2 - 5t + 4 = 0$ and trying to solve both $\sin x + \cos x = 1$ and $\sin x + \cos x = 4$.
   - **Right:** Immediately reject $t = 4$ because $|\sin x + \cos x| \le \sqrt{2}$.

2. **Confusing the sign in $\sin x \cos x$ when substituting $t = \sin x - \cos x$:**
   - **Wrong:** Writing $\sin x \cos x = \dfrac{t^2 - 1}{2}$ for both $\sin x + \cos x = t$ and $\sin x - \cos x = t$.
   - **Right:** $(\sin x - \cos x)^2 = 1 - 2\sin x \cos x$, so $\sin x \cos x = \dfrac{1 - t^2}{2}$. Always square $t$ explicitly instead of guessing the sign.

3. **Taking the wrong LCM or dropping terms when intersecting two trigonometric equations:**
   - **Wrong:** Solving $\sin\left(\frac{5x}{4}\right) = 1$ and $\cos x = 1$ by simply equating their general formulas with the same integer $n$.
   - **Right:** Use two *independent* integers ($m$ and $n$), list the first few terms as APs to find the first common term $a$, and use $d = \text{LCM}(d_1, d_2)$ to write the common AP.

4. **Ignoring negative bases in even-power equations:**
   - **Wrong:** Assuming $\cos^{50} x = 1$ implies only $\cos x = 1$ ($x = 2n\pi$).
   - **Right:** Since $50$ is even, $\cos^{50} x = 1 \implies \cos x = \pm 1$, which gives $x = n\pi$.

---

## Quick Check (Try It Yourself)

1. Solve for $x$: $\sin x - \cos x = 1 - \sin x \cos x$.

<details>
<summary>Show Answer & Explanation</summary>

Let $t = \sin x - \cos x$, where $|t| \le \sqrt{2}$. Squaring gives $1 - 2\sin x \cos x = t^2 \implies \sin x \cos x = \dfrac{1 - t^2}{2}$.

Substituting into the equation:

$$t = 1 - \frac{1 - t^2}{2} \implies 2t = 2 - 1 + t^2 \implies t^2 - 2t + 1 = 0 \implies t = 1$$

Since $|1| \le \sqrt{2}$, $t = 1$ is valid. Now solve $\sin x - \cos x = 1$:

$$\frac{1}{\sqrt{2}}\sin x - \frac{1}{\sqrt{2}}\cos x = \frac{1}{\sqrt{2}} \implies \sin\left(x - \frac{\pi}{4}\right) = \sin\left(\frac{\pi}{4}\right)$$

$$x - \frac{\pi}{4} = n\pi + (-1)^n \frac{\pi}{4} \implies x = 2k\pi + \frac{\pi}{2} \quad \text{or} \quad x = (2k + 1)\pi, \quad k \in I$$

</details>

2. Find the general solution of $\sin^{20} x + \cos^{20} x = 1$? Wait check whether boundedness works on $\sin x + \cos y = 2$! Solve $\sin x + \cos y = 2$ for real $x$ and $y$.

<details>
<summary>Show Answer & Explanation</summary>

Since $\sin x \le 1$ and $\cos y \le 1$, their sum $\sin x + \cos y \le 2$.

Equality holds if and only if $\sin x = 1$ and $\cos y = 1$.

Therefore:

$$x = 2n\pi + \frac{\pi}{2} = (4n + 1)\frac{\pi}{2}, \quad n \in I$$

$$y = 2m\pi, \quad m \in I$$

</details>

3. Find all real solutions $(x, y)$ of $3^{\frac{1}{\sin^2 x}} \sqrt{y^2 - 2y + \frac{10}{9}} \le 1$.

<details>
<summary>Show Answer & Explanation</summary>

Domain: $\sin x \ne 0$. Since $0 < \sin^2 x \le 1$, we have $\dfrac{1}{\sin^2 x} \ge 1 \implies 3^{\frac{1}{\sin^2 x}} \ge 3$.

For the second factor, complete the square:

$$y^2 - 2y + \frac{10}{9} = (y - 1)^2 + \frac{1}{9} \ge \frac{1}{9} \implies \sqrt{y^2 - 2y + \frac{10}{9}} \ge \frac{1}{3}$$

Multiplying both bounds:

$$3^{\frac{1}{\sin^2 x}} \sqrt{y^2 - 2y + \frac{10}{9}} \ge 3 \times \frac{1}{3} = 1$$

For $\le 1$ to hold, equality must hold in both: $\sin^2 x = 1 \implies x = (2n + 1)\dfrac{\pi}{2}$ ($n \in I$) and $y = 1$.

</details>

