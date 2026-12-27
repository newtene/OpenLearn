# Asymptotes and Tangent Branch Regions

## Introduction

When you zoom far out on a hyperbola, its two curved branches flatten out and hug a pair of straight lines almost as if the curve is trying to merge with an "X"-shaped skeleton. Those two boundary lines are the **asymptotes** of the hyperbola.

Understanding asymptotes is essential for JEE Main and Advanced because they do far more than describe the curve's shape at infinity:
- They share an intimate algebraic link with both the **hyperbola** and its **conjugate hyperbola** (differing only by a constant).
- Their intersection gives the **centre** of any general degree-2 hyperbola, and their angle bisectors immediately reveal the **principal axes**.
- They partition the coordinate plane into **four distinct regions** ($R_I, R_{II}, R_{III}, R_{IV}$) that tell you at a glance whether a pair of tangents drawn from an external point touches the **same branch** or **different branches** of the hyperbola.

**Prerequisites:** Standard equation of a hyperbola $\frac{x^2}{a^2} - \frac{y^2}{b^2} = 1$, conjugate hyperbola, eccentricity $e = \sqrt{1 + \frac{b^2}{a^2}}$, and basic partial derivatives.

---

## Asymptotes of a Standard Hyperbola

![Hyperbola with its two dashed asymptotes intersecting at the centre, along with foci and directrices](assets/hyperbola-asymptotes.webp)
*Figure: A standard hyperbola with its pair of dashed asymptotes intersecting at the centre.*

### Definition and Step-by-Step Derivation

**Intuition:** Imagine walking along a branch of the hyperbola away from the origin. As your $x$-coordinate grows larger and larger, the perpendicular distance from your position on the curve to a certain straight line shrinks closer and closer to zero without ever quite touching it at any finite point. That limiting straight line is an **asymptote**.

> **Definition:** If the length of the perpendicular let fall from a point on a hyperbola to a straight line tends to zero as the point on the hyperbola moves to infinity along the hyperbola, then the straight line is called an **Asymptote** of the hyperbola.

Let us derive the equations of the asymptotes for the standard hyperbola:

$$
\frac{x^2}{a^2} - \frac{y^2}{b^2} = 1
$$

**Step 1:** Let $y = mx + c$ be an asymptote of the hyperbola. Substitute $y = mx + c$ into the hyperbola equation to find their points of intersection:

$$
\frac{x^2}{a^2} - \frac{(mx + c)^2}{b^2} = 1
$$

**Step 2:** Multiply through by $a^2 b^2$ and collect powers of $x$:

$$
b^2 x^2 - a^2(m^2 x^2 + 2mcx + c^2) = a^2 b^2
$$

$$
(b^2 - a^2 m^2)x^2 - 2a^2 mcx - a^2(b^2 + c^2) = 0
$$

**Step 3:** For $y = mx + c$ to be an asymptote, it must "meet" the hyperbola at infinity meaning **both roots** of this quadratic equation in $x$ must approach infinity. In a quadratic $Ax^2 + Bx + C = 0$, both roots tend to $\infty$ if and only if the leading coefficients vanish:

$$
\text{Coefficient of } x^2 = 0 \quad \text{and} \quad \text{Coefficient of } x = 0
$$

**Step 4:** Solve both conditions simultaneously:

$$
b^2 - a^2 m^2 = 0 \implies m^2 = \frac{b^2}{a^2} \implies m = \pm \frac{b}{a}
$$

$$
-2a^2 mc = 0 \implies a^2 mc = 0 \implies c = 0 \quad (\text{since } a \neq 0 \text{ and } m \neq 0)
$$

**Step 5:** Substitute $m = \pm \frac{b}{a}$ and $c = 0$ back into $y = mx + c$:

$$
y = \frac{b}{a}x \quad \text{and} \quad y = -\frac{b}{a}x
$$

Rewriting in symmetric form gives the two individual asymptotes:

$$
\frac{x}{a} - \frac{y}{b} = 0 \quad \text{and} \quad \frac{x}{a} + \frac{y}{b} = 0
$$

Multiplying their left-hand sides together gives the **combined equation of the pair of asymptotes**:

$$
\left(\frac{x}{a} - \frac{y}{b}\right)\left(\frac{x}{a} + \frac{y}{b}\right) = 0 \implies \frac{x^2}{a^2} - \frac{y^2}{b^2} = 0
$$

### Angle Between Asymptotes and Eccentricity

Let $2\theta$ be the angle between the two asymptotes, so each asymptote makes an angle $\theta$ with the transverse axis ($x$-axis). Since the slope of $\frac{x}{a} - \frac{y}{b} = 0$ is $\tan\theta = \frac{b}{a}$, the eccentricity is:

$$
e = \sqrt{1 + \frac{b^2}{a^2}} = \sqrt{1 + \tan^2\theta} = \sec\theta
$$

### Example 1: Finding the Acute Angle Between Asymptotes

If the eccentricity of a hyperbola is $\frac{2}{\sqrt{3}}$, find the acute angle between its asymptotes.

**Idea / Strategy:** Use the direct relation $e = \sec\theta$, where $2\theta$ is the angle between the asymptotes.

**Step 1:** Relate eccentricity $e$ to the half-angle $\theta$:

$$
e = \sec\theta \implies \frac{2}{\sqrt{3}} = \sec\theta
$$

**Step 2:** Solve for $\theta$ in $(0, \frac{\pi}{2})$:

$$
\cos\theta = \frac{\sqrt{3}}{2} \implies \theta = \frac{\pi}{6}
$$

**Step 3:** The angle between the asymptotes is $2\theta$:

$$
2\theta = 2 \times \frac{\pi}{6} = \frac{\pi}{3}
$$

Since $\frac{\pi}{3} < \frac{\pi}{2}$, the acute angle between the asymptotes is $\frac{\pi}{3}$ (or $60^\circ$).

---

### Tangent Intercepted Between Asymptotes and Triangle Area

Two classic JEE properties connect tangents and asymptotes:
1. **Bisection Property:** The portion of any tangent to a hyperbola intercepted between its asymptotes is **bisected at the point of contact**.
2. **Constant Area Property:** The area of the triangle formed by any tangent to the hyperbola $\frac{x^2}{a^2} - \frac{y^2}{b^2} = 1$ and its asymptotes is constant and equal to $ab$ (the product of the semi-transverse and semi-conjugate axes).

**Proof of Both Properties:**
Take any point $P(a\sec\theta, b\tan\theta)$ on $\frac{x^2}{a^2} - \frac{y^2}{b^2} = 1$. The tangent at $P$ is:

$$
\frac{x}{a}\sec\theta - \frac{y}{b}\tan\theta = 1
$$

To find where it meets the asymptote $\frac{x}{a} - \frac{y}{b} = 0$, substitute $\frac{y}{b} = \frac{x}{a}$:

$$
\frac{x}{a}(\sec\theta - \tan\theta) = 1 \implies x_A = \frac{a}{\sec\theta - \tan\theta} = a(\sec\theta + \tan\theta)
$$

So $A = \bigl(a(\sec\theta + \tan\theta),\, b(\sec\theta + \tan\theta)\bigr)$. Similarly, substituting $\frac{y}{b} = -\frac{x}{a}$ into the tangent gives $B = \bigl(a(\sec\theta - \tan\theta),\, -b(\sec\theta - \tan\theta)\bigr)$.

- **Midpoint of $AB$:**

$$
\left(\frac{a(\sec\theta + \tan\theta) + a(\sec\theta - \tan\theta)}{2},\; \frac{b(\sec\theta + \tan\theta) - b(\sec\theta - \tan\theta)}{2}\right) = (a\sec\theta, b\tan\theta) = P
$$

- **Area of $\Delta OAB$** with $O(0, 0)$:

$$
\Delta = \frac{1}{2}\left|x_A y_B - x_B y_A\right| = \frac{1}{2}\left|-ab(\sec^2\theta - \tan^2\theta) - ab(\sec^2\theta - \tan^2\theta)\right| = \frac{1}{2}|-2ab(1)| = ab
$$

### Example 2: Median of the Triangle Formed by a Tangent and Asymptotes

A tangent at $P\left(\frac{\pi}{6}\right)$ to the hyperbola $\frac{x^2}{3} - \frac{y^2}{27} = 1$ intersects its asymptotes at $A$ and $B$. If $O$ is the centre of the hyperbola, find the equation of the median in $\Delta OAB$ through vertex $O$.

**Idea / Strategy:** Because the intercept $AB$ of any tangent between the asymptotes is bisected at the point of contact $P$, $P$ itself is the midpoint of $AB$, so the median through $O$ is simply the line $OP$.

**Step 1:** Identify $a$ and $b$ from $\frac{x^2}{3} - \frac{y^2}{27} = 1$:

$$
a = \sqrt{3}, \quad b = \sqrt{27} = 3\sqrt{3}
$$

**Step 2:** Find the coordinates of $P(\theta)$ for $\theta = \frac{\pi}{6}$:

$$
P\left(\frac{\pi}{6}\right) = \left(a\sec\frac{\pi}{6},\; b\tan\frac{\pi}{6}\right) = \left(\sqrt{3} \cdot \frac{2}{\sqrt{3}},\; 3\sqrt{3} \cdot \frac{1}{\sqrt{3}}\right) = (2, 3)
$$

**Step 3:** Since $P(2, 3)$ is the midpoint of $AB$ and the centre is $O(0, 0)$, the median through $O$ is the line $OP$:

$$
y - 0 = \frac{3 - 0}{2 - 0}(x - 0) \implies 3x - 2y = 0
$$

---

## Key Properties of Asymptotes and Conjugate Hyperbola

Four structural properties govern every hyperbola and its asymptotes:

![A hyperbola and its conjugate hyperbola sharing the same pair of asymptotes](assets/conjugate-hyperbolas.webp)
*Figure: A hyperbola and its conjugate hyperbola sharing the exact same pair of asymptotes.*

1. **Shared Asymptotes:** A hyperbola $\frac{x^2}{a^2} - \frac{y^2}{b^2} = 1$ and its conjugate hyperbola $\frac{x^2}{a^2} - \frac{y^2}{b^2} = -1$ have the **exact same asymptotes** ($\frac{x}{a} \pm \frac{y}{b} = 0$).
2. **Constant-Difference Rule:** The equation of the pair of asymptotes differs from the hyperbola and the conjugate hyperbola by the **same constant** only. Specifically, if $H = 0$ is the hyperbola, $A = 0$ is the pair of asymptotes, and $C = 0$ is the conjugate hyperbola (with matching second-degree and linear terms), then:

$$
A = H + k \quad \text{and} \quad C = A + k \quad \text{(so } C = 2A - H\text{)}
$$

3. **Centre and Axes from Asymptotes:** The asymptotes pass through the **centre** of the hyperbola, and the **angle bisectors** of the asymptotes are the **principal axes** (transverse and conjugate axes) of the hyperbola.
4. **Centre of a General Degree-2 Hyperbola:** If $f(x, y) = 0$ represents a hyperbola in general degree-2 form, find the partial derivatives $\frac{\partial f}{\partial x}$ and $\frac{\partial f}{\partial y}$. The point of intersection of:

$$
\frac{\partial f}{\partial x} = 0 \quad \text{and} \quad \frac{\partial f}{\partial y} = 0
$$

gives the **centre** of the hyperbola.

### Example 3: Finding Asymptotes and General Family from a Degree-2 Equation

Find the asymptotes of the hyperbola $2x^2 + 5xy + 2y^2 + 4x + 5y = 0$. Find also the general equation of all hyperbolas having the same set of asymptotes.

**Idea / Strategy:** Because the pair of asymptotes differs from the hyperbola only by a constant $\lambda$, add $\lambda$ to the hyperbola equation and enforce the pair-of-straight-lines condition $\Delta = 0$.

**Step 1:** Let the combined equation of the asymptotes be:

$$
2x^2 + 5xy + 2y^2 + 4x + 5y + \lambda = 0
$$

**Step 2:** Compare with $ax^2 + 2hxy + by^2 + 2gx + 2fy + c = 0$:

$$
a = 2, \quad h = \frac{5}{2}, \quad b = 2, \quad g = 2, \quad f = \frac{5}{2}, \quad c = \lambda
$$

For this degree-2 equation to represent a pair of straight lines, the determinant $\Delta = abc + 2fgh - af^2 - bg^2 - ch^2$ must be $0$:

$$
(2)(2)(\lambda) + 2\left(\frac{5}{2}\right)(2)\left(\frac{5}{2}\right) - 2\left(\frac{5}{2}\right)^2 - 2(2)^2 - \lambda\left(\frac{5}{2}\right)^2 = 0
$$

$$
4\lambda + 25 - \frac{25}{2} - 8 - \frac{25}{4}\lambda = 0
$$

$$
-\frac{9}{4}\lambda + \frac{9}{2} = 0 \implies \lambda = 2
$$

**Step 3:** Substitute $\lambda = 2$ to get the combined equation of the asymptotes:

$$
2x^2 + 5xy + 2y^2 + 4x + 5y + 2 = 0
$$

Factoring into two linear factors gives the individual asymptotes:

$$
(2x + y + 2)(x + 2y + 1) = 0 \implies 2x + y + 2 = 0 \quad \text{and} \quad x + 2y + 1 = 0
$$

**Step 4:** Any hyperbola having the same asymptotes differs only by a constant $c$:

$$
2x^2 + 5xy + 2y^2 + 4x + 5y + c = 0 \quad (c \neq 2)
$$

---

### Example 4: Finding a Hyperbola from Given Asymptotes and a Point

Find the hyperbola whose asymptotes are $2x - y = 3$ and $3x + y - 7 = 0$ and which passes through the point $(1, 1)$.

**Idea / Strategy:** Multiply the two asymptote equations to form the pair of asymptotes, add a constant $k$, and determine $k$ using the given point $(1, 1)$.

**Step 1:** Write both asymptotes in standard $= 0$ form:

$$
2x - y - 3 = 0 \quad \text{and} \quad 3x + y - 7 = 0
$$

**Step 2:** Since the equation of the hyperbola differs from the combined equation of its asymptotes by a constant $k$, write:

$$
(2x - y - 3)(3x + y - 7) + k = 0
$$

**Step 3:** Substitute $(x, y) = (1, 1)$ since the hyperbola passes through $(1, 1)$:

$$
(2(1) - 1 - 3)(3(1) + 1 - 7) + k = 0
$$

$$
(-2)(-3) + k = 0 \implies 6 + k = 0 \implies k = -6
$$

**Step 4:** Substitute $k = -6$ back into the equation:

$$
(2x - y - 3)(3x + y - 7) - 6 = 0 \implies (2x - y - 3)(3x + y - 7) = 6
$$

*(Domain check: Since $k = -6 \neq 0$, the equation does not degenerate into the pair of asymptotes itself.)*

---

### Example 5: Finding Centre, Asymptotes, Conjugate Hyperbola, and Principal Axes

Find the asymptotes of the hyperbola $2x^2 - 3xy - 2y^2 + 3x - y + 8 = 0$. Also find the equation of the conjugate hyperbola and the equations of the principal axes of the curve.

**Idea / Strategy:** Find the centre using $\frac{\partial f}{\partial x} = 0$ and $\frac{\partial f}{\partial y} = 0$, force the pair of asymptotes $f(x, y) + \lambda = 0$ to pass through the centre, use the constant-difference rule for the conjugate hyperbola, and take angle bisectors of the asymptotes for the principal axes.

**Step 1 (Find the Centre):** Let $f(x, y) = 2x^2 - 3xy - 2y^2 + 3x - y + 8$. Set both partial derivatives to zero:

$$
\frac{\partial f}{\partial x} = 4x - 3y + 3 = 0 \quad \text{and} \quad \frac{\partial f}{\partial y} = -3x - 4y - 1 = 0
$$

Multiply the first by $4$ and the second by $3$, then subtract:

$$
(16x - 12y + 12) - (-9x - 12y - 3) = 0 \implies 25x + 15 = 0 \implies x = -\frac{3}{5}
$$

Substitute $x = -\frac{3}{5}$ into $4x - 3y + 3 = 0$:

$$
4\left(-\frac{3}{5}\right) - 3y + 3 = 0 \implies 3y = \frac{3}{5} \implies y = \frac{1}{5}
$$

So the centre is $\left(-\frac{3}{5}, \frac{1}{5}\right)$.

**Step 2 (Find the Asymptotes):** The pair of asymptotes $2x^2 - 3xy - 2y^2 + 3x - y + c = 0$ passes through the centre $\left(-\frac{3}{5}, \frac{1}{5}\right)$:

$$
2\left(\frac{9}{25}\right) - 3\left(-\frac{3}{5}\right)\left(\frac{1}{5}\right) - 2\left(\frac{1}{25}\right) + 3\left(-\frac{3}{5}\right) - \frac{1}{5} + c = 0
$$

$$
\frac{18 + 9 - 2}{25} - \frac{10}{5} + c = 0 \implies 1 - 2 + c = 0 \implies c = 1
$$

Thus, the combined equation of the asymptotes is:

$$
2x^2 - 3xy - 2y^2 + 3x - y + 1 = 0
$$

Factoring $2x^2 - 3xy - 2y^2 = (2x + y)(x - 2y)$, write $(2x + y + c_1)(x - 2y + c_2) = 2x^2 - 3xy - 2y^2 + 3x - y + 1$. Matching coefficients gives $c_1 + 2c_2 = 3$ and $-2c_1 + c_2 = -1$, so $c_1 = 1, c_2 = 1$. The individual asymptotes are:

$$
2x + y + 1 = 0 \quad \text{and} \quad x - 2y + 1 = 0
$$

**Step 3 (Find the Conjugate Hyperbola):** By the constant-difference property, the hyperbola ($+8$) and the pair of asymptotes ($+1$) differ by $8 - 1 = 7$. Subtracting $7$ from the asymptotes' constant gives the conjugate hyperbola ($1 - 7 = -6$):

$$
2x^2 - 3xy - 2y^2 + 3x - y - 6 = 0
$$

**Step 4 (Find the Principal Axes):** The principal axes are the angle bisectors of the asymptotes $2x + y + 1 = 0$ and $x - 2y + 1 = 0$:

$$
\frac{2x + y + 1}{\sqrt{2^2 + 1^2}} = \pm \frac{x - 2y + 1}{\sqrt{1^2 + (-2)^2}}
$$

Since both denominators equal $\sqrt{5}$:

- Taking the $+$ sign: $2x + y + 1 = x - 2y + 1 \implies x + 3y = 0$.
- Taking the $-$ sign: $2x + y + 1 = -(x - 2y + 1) \implies 3x - y + 2 = 0$.

These two perpendicular lines ($x + 3y = 0$ and $3x - y + 2 = 0$) are the principal axes.

---

## Tangent Branch Regions ($R_I, R_{II}, R_{III}, R_{IV}$) and Asymptotes ($A_1, A_2$)

**Intuition:** For the standard hyperbola $\frac{x^2}{a^2} - \frac{y^2}{b^2} = 1$, there are two separate branches: the right branch $B_1$ ($x \ge a$) and the left branch $B_2$ ($x \le -a$). The two asymptotes call them $A_1$ ($\frac{x}{a} - \frac{y}{b} = 0$) and $A_2$ ($\frac{x}{a} + \frac{y}{b} = 0$) intersect at the origin and divide the coordinate plane into **four regions**:

- **$R_I$** (right sector, containing branch $B_1$)
- **$R_{II}$** (top sector, between the upper halves of $A_1$ and $A_2$)
- **$R_{III}$** (left sector, containing branch $B_2$)
- **$R_{IV}$** (bottom sector, between the lower halves of $A_1$ and $A_2$)

When you pick an external point $P(x_0, y_0)$ and draw the two tangents from $P$ to the hyperbola, **which branch(es) those tangents touch depends entirely on which region or asymptote $P$ lies in**:

| Location of Point $P(x_0, y_0)$ | Algebraic Condition (for $\frac{x^2}{a^2} - \frac{y^2}{b^2} = 1$) | Tangents Drawn from $P$ |
| :--- | :--- | :--- |
| Region I ($R_I$, outside hyperbola) | $\frac{x_0}{a} > \left\|\frac{y_0}{b}\right\|$ and $\frac{x_0^2}{a^2} - \frac{y_0^2}{b^2} < 1$ | Both tangents touch the **same branch** ($B_1$) |
| Region II ($R_{II}$) | $\frac{y_0}{b} > \left\|\frac{x_0}{a}\right\|$ | Tangents touch **different branches** ($B_1$ and $B_2$) |
| Region III ($R_{III}$, outside hyperbola) | $-\frac{x_0}{a} > \left\|\frac{y_0}{b}\right\|$ and $\frac{x_0^2}{a^2} - \frac{y_0^2}{b^2} < 1$ | Both tangents touch the **same branch** ($B_2$) |
| Region IV ($R_{IV}$) | $-\frac{y_0}{b} > \left\|\frac{x_0}{a}\right\|$ | Tangents touch **different branches** ($B_1$ and $B_2$) |
| On Asymptote $A_1$ (excluding centre) | $\frac{x_0}{a} - \frac{y_0}{b} = 0$, $x_0 \neq 0$ | One tangent is $A_1$ itself; the other is $L_1'$ on branch $B_1$ |
| On Asymptote $A_2$ (excluding centre) | $\frac{x_0}{a} + \frac{y_0}{b} = 0$, $x_0 \neq 0$ | One tangent is $A_2$ itself; the other is $L_2'$ on branch $B_2$ |

*(Note: If $P$ is at the centre $(0, 0)$, the only "tangents" are the two asymptotes $A_1$ and $A_2$ themselves, which touch the curve only at infinity.)*

### Example 6: Classifying Tangent Branches from External Points

For the hyperbola $\frac{x^2}{16} - \frac{y^2}{9} = 1$, determine whether the tangents drawn from each of the following points touch the same branch or different branches:
(a) $P(2, 6)$
(b) $Q(2, 1)$
(c) $R(4, 3)$

**Idea / Strategy:** Compute $\frac{x_0}{a}$ and $\frac{y_0}{b}$ with $a = 4$ and $b = 3$, check which region ($R_I, R_{II}, R_{III}, R_{IV}$) or asymptote ($A_1, A_2$) the point lies in, and verify $S_1 = \frac{x_0^2}{16} - \frac{y_0^2}{9} - 1 < 0$ so that real tangents exist.

**Part (a): $P(2, 6)$**
- Compute $\frac{x_0}{a} = \frac{2}{4} = \frac{1}{2}$ and $\frac{y_0}{b} = \frac{6}{3} = 2$.
- Since $\frac{y_0}{b} = 2 > \left|\frac{x_0}{a}\right| = \frac{1}{2}$, $P(2, 6)$ lies in **Region II ($R_{II}$)**.
- Check $S_1$: $\frac{4}{16} - \frac{36}{9} - 1 = \frac{1}{4} - 4 - 1 < 0$ (outside the hyperbola).
- **Conclusion:** The two tangents from $P(2, 6)$ touch **different branches** ($B_1$ and $B_2$).

**Part (b): $Q(2, 1)$**
- Compute $\frac{x_0}{a} = \frac{2}{4} = \frac{1}{2}$ and $\frac{y_0}{b} = \frac{1}{3}$.
- Since $\frac{x_0}{a} = \frac{1}{2} > \left|\frac{y_0}{b}\right| = \frac{1}{3}$, and $S_1 = \frac{4}{16} - \frac{1}{9} - 1 = \frac{1}{4} - \frac{1}{9} - 1 < 0$, $Q(2, 1)$ lies in **Region I ($R_I$)** outside the hyperbola.
- **Conclusion:** Both tangents from $Q(2, 1)$ touch the **same branch** ($B_1$).

**Part (c): $R(4, 3)$**
- Compute $\frac{x_0}{a} - \frac{y_0}{b} = \frac{4}{4} - \frac{3}{3} = 1 - 1 = 0$.
- Since $x_0 = 4 \neq 0$, $R(4, 3)$ lies on the **asymptote $A_1$** ($\frac{x}{4} - \frac{y}{3} = 0$).
- **Conclusion:** One tangent from $R(4, 3)$ is the asymptote **$A_1$ itself**, and the other is a finite tangent **$L_1'$ touching branch $B_1$**.

---

## Quick Formula Summary

| Concept | Formula | Condition / Domain |
| :--- | :--- | :--- |
| Individual Asymptotes | $\frac{x}{a} + \frac{y}{b} = 0$ and $\frac{x}{a} - \frac{y}{b} = 0$ | Standard hyperbola $\frac{x^2}{a^2} - \frac{y^2}{b^2} = 1$ |
| Combined Equation of Asymptotes | $\frac{x^2}{a^2} - \frac{y^2}{b^2} = 0$ | Same for hyperbola and conjugate hyperbola |
| Eccentricity from Asymptote Angle $2\theta$ | $e = \sec\theta$ | $2\theta$ is angle between asymptotes ($\tan\theta = \frac{b}{a}$) |
| Area of $\Delta$ (Tangent & Asymptotes) | $\Delta = ab$ | Constant for any tangent to $\frac{x^2}{a^2} - \frac{y^2}{b^2} = 1$ |
| Constant-Difference Rule | $A = H + k$, $C = A + k$ | $H$: hyperbola, $A$: asymptotes, $C$: conjugate |
| Centre of Degree-2 Hyperbola $f(x, y) = 0$ | $\frac{\partial f}{\partial x} = 0$ and $\frac{\partial f}{\partial y} = 0$ | Intersection gives centre $(\alpha, \beta)$ |
| Same-Branch Tangent Regions | $R_I$ ($x_0/a > |y_0/b|$) or $R_{III}$ ($-x_0/a > |y_0/b|$) | Point must lie outside hyperbola ($S_1 < 0$) |
| Different-Branch Tangent Regions | $R_{II}$ ($y_0/b > |x_0/a|$) or $R_{IV}$ ($-y_0/b > |x_0/a|$) | Both tangents touch $B_1$ and $B_2$ respectively |

---

## Common Mistakes and JEE Traps

1. **Forgetting the Conjugate Hyperbola's Constant Direction:**
   - **Wrong:** Adding the same constant $k$ in the same direction to go from hyperbola $\to$ asymptotes $\to$ conjugate (e.g., if $H = A + 7$, writing $C = A + 7$).
   - **Right:** The pair of asymptotes sits *midway* between the hyperbola and its conjugate: if $H = A + k$, then $C = A - k$ (so $A = \frac{H + C}{2}$).

2. **Assuming Any Point in $R_I$ or $R_{III}$ Has Two Real Tangents:**
   - **Wrong:** Concluding that $(10, 0)$ has two tangents to $\frac{x^2}{16} - \frac{y^2}{9} = 1$ just because $\frac{x_0}{a} > |\frac{y_0}{b}|$.
   - **Right:** $(10, 0)$ has $S_1 = \frac{100}{16} - 1 > 0$, meaning it lies **inside** the concave region of branch $B_1$ (no real tangents exist!). Only points in $R_I$ or $R_{III}$ with $S_1 < 0$ have two tangents to the same branch.

3. **Missing the Asymptote Boundary Case ($P \in A_1$ or $A_2$):**
   - **Wrong:** Claiming only one tangent can be drawn from a point on an asymptote, or that both tangents touch $B_1$.
   - **Right:** From a point on $A_1$ (other than the centre), **one tangent is $A_1$ itself** (tangent at infinity) and the **other is a finite tangent $L_1'$** touching branch $B_1$ (similarly for $A_2$ and $B_2$).

---

## Quick Check (Try It Yourself)

1. Find the equation of the hyperbola whose asymptotes are $x - 2y + 1 = 0$ and $2x + y - 3 = 0$, and which passes through $(2, 1)$.

<details>
<summary>Show Answer & Explanation</summary>

The hyperbola differs from the combined equation of its asymptotes by a constant $k$:

$$(x - 2y + 1)(2x + y - 3) + k = 0$$

Substitute $(x, y) = (2, 1)$:

$$(2 - 2 + 1)(4 + 1 - 3) + k = 0 \implies (1)(2) + k = 0 \implies k = -2$$

Thus, the required hyperbola is $(x - 2y + 1)(2x + y - 3) = 2$.

</details>

2. Find the centre of the hyperbola $f(x, y) = x^2 - 4xy - 2y^2 + 10x + 4y = 0$.

<details>
<summary>Show Answer & Explanation</summary>

Set $\frac{\partial f}{\partial x} = 0$ and $\frac{\partial f}{\partial y} = 0$:

$$\frac{\partial f}{\partial x} = 2x - 4y + 10 = 0 \implies x - 2y + 5 = 0$$

$$\frac{\partial f}{\partial y} = -4x - 4y + 4 = 0 \implies x + y - 1 = 0$$

Subtracting the two equations:

$$-3y + 6 = 0 \implies y = 2$$

Substitute $y = 2$ into $x + y - 1 = 0$:

$$x + 2 - 1 = 0 \implies x = -1$$

The centre of the hyperbola is $(-1, 2)$.

</details>

3. For the hyperbola $\frac{x^2}{9} - \frac{y^2}{16} = 1$, which branch(es) do the tangents drawn from the point $(-1, -5)$ touch?

<details>
<summary>Show Answer & Explanation</summary>

Here $a = 3$ and $b = 4$. For $(-1, -5)$:

$$\frac{x_0}{a} = -\frac{1}{3}, \quad \frac{y_0}{b} = -\frac{5}{4}$$

Since $-\frac{y_0}{b} = \frac{5}{4} > \left|\frac{x_0}{a}\right| = \frac{1}{3}$, the point $(-1, -5)$ lies in **Region IV ($R_{IV}$)**. Therefore, the two tangents drawn from $(-1, -5)$ touch **different branches** ($B_1$ and $B_2$) of the hyperbola.

</details>

