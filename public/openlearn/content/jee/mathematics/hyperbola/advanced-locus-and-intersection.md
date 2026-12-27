## Introduction

In coordinate geometry, finding the equation of a curve or proving a geometric property often becomes messy if you try to solve for every intersection point explicitly. Advanced hyperbola problems in JEE rely on a smarter approach: **parametric coordinates**, **family-of-curves relations** (like $S + \lambda = 0$ for asymptotes), **the $T = S_1$ chord-with-midpoint formula**, and **Vieta's formulas** for fourth-degree intersection equations.

Think of this as tracking a moving object by its invariants like the sum of coordinates or the product of parameters rather than freezing every single frame. If a circle cuts a rectangular hyperbola in four points, solving the resulting quartic equation is practically impossible, yet the centroid of any three points or the centre of mean position of all four falls out in two lines using Vieta's theorem.

**Prerequisites:** Before starting this lesson, you should be comfortable with:
- Standard hyperbola $\frac{x^2}{a^2} - \frac{y^2}{b^2} = 1$ and its parametric point $(a\sec\theta, b\tan\theta)$
- Equations of tangent ($T = 0$), normal, chord of contact ($T = 0$), and chord with a given mid-point ($T = S_1$)
- Rectangular hyperbola $x^2 - y^2 = a^2$ and $xy = c^2$ with parametric point $\left(ct, \frac{c}{t}\right)$

---

## Asymptotes, Conjugate Hyperbolas, and Principal Axes

An asymptote is a straight line that a hyperbola approaches as a point on the curve moves to infinity. For a standard hyperbola $\frac{x^2}{a^2} - \frac{y^2}{b^2} = 1$, the combined equation of the pair of asymptotes is:

![A hyperbola and its conjugate hyperbola sharing the same pair of asymptotes](assets/conjugate-hyperbolas.webp)
*Figure: A hyperbola and its conjugate hyperbola share the exact same asymptotes, whose angle bisectors are the principal axes.*

$$
\frac{x^2}{a^2} - \frac{y^2}{b^2} = 0 \implies \frac{x}{a} \pm \frac{y}{b} = 0
$$

Three key structural facts connect any general hyperbola $H = 0$, its pair of asymptotes $A = 0$, and its conjugate hyperbola $C = 0$:
1. **Same constant difference:** The equation of the pair of asymptotes differs from both the hyperbola and the conjugate hyperbola by the same constant $\lambda$:
   - Hyperbola: $H = 0$
   - Pair of asymptotes: $A = H + \lambda = 0$ (where $\lambda$ is chosen so the second-degree equation represents a pair of straight lines, i.e., $\Delta = abc + 2fgh - af^2 - bg^2 - ch^2 = 0$)
   - Conjugate hyperbola: $C = H + 2\lambda = 0$
2. **Centre:** The asymptotes intersect at the centre of the hyperbola.
3. **Principal axes:** The angle bisectors of the two asymptotes are the transverse and conjugate axes (together called the principal axes) of the hyperbola.

### Example 1: Finding a Standard Hyperbola from Its Asymptotes and a Point

Find the equation of the standard hyperbola passing through the point $(-\sqrt{3}, 3)$ and having the asymptotes as the straight lines $\sqrt{5}x \pm y = 0$.

**Idea / Strategy:** A standard hyperbola $\frac{x^2}{a^2} - \frac{y^2}{b^2} = 1$ has asymptotes $y = \pm \frac{b}{a}x$. Match the given asymptotes to find the ratio $\frac{b}{a}$, then substitute the given point $(-\sqrt{3}, 3)$ into the hyperbola equation to solve for $a^2$ and $b^2$.

**Step 1: Relate $a$ and $b$ using the asymptotes.**
Let the standard hyperbola be:

$$
\frac{x^2}{a^2} - \frac{y^2}{b^2} = 1
$$

Its asymptotes are $y = \pm \frac{b}{a}x$. Comparing with the given asymptotes $\sqrt{5}x \pm y = 0$ (i.e., $y = \pm \sqrt{5}x$):

$$
\frac{b}{a} = \sqrt{5} \implies b^2 = 5a^2
$$

**Step 2: Use the given point $(-\sqrt{3}, 3)$ to find $a^2$ and $b^2$.**
Since the hyperbola passes through $(-\sqrt{3}, 3)$, substitute $x = -\sqrt{3}$ and $y = 3$ into $\frac{x^2}{a^2} - \frac{y^2}{b^2} = 1$:

$$
\frac{(-\sqrt{3})^2}{a^2} - \frac{3^2}{b^2} = 1 \implies \frac{3}{a^2} - \frac{9}{b^2} = 1
$$

Substitute $b^2 = 5a^2$:

$$
\frac{3}{a^2} - \frac{9}{5a^2} = 1 \implies \frac{15 - 9}{5a^2} = 1 \implies \frac{6}{5a^2} = 1
$$

$$
a^2 = \frac{6}{5}, \quad b^2 = 5\left(\frac{6}{5}\right) = 6
$$

**Step 3: Write the equation of the hyperbola.**

$$
\frac{x^2}{6/5} - \frac{y^2}{6} = 1 \implies 5x^2 - y^2 = 6
$$

**Domain / Edge-case check:** Since $a^2 > 0$ and $b^2 > 0$, the equation represents a valid standard hyperbola with transverse axis along the $x$-axis, and $(-\sqrt{3}, 3)$ satisfies $5(3) - 9 = 6$.

---

### Example 2: Asymptotes, Conjugate Hyperbola, and Principal Axes of a General Conic

Find the asymptotes of the hyperbola $2x^2 - 3xy - 2y^2 + 3x - y + 8 = 0$. Also find the equation of the conjugate hyperbola and the equations of the principal axes of the curve.

**Idea / Strategy:** Add a constant $\lambda$ to the hyperbola equation so that it represents a pair of straight lines ($\Delta = 0$). Factorising gives the asymptotes; adding $2\lambda$ gives the conjugate hyperbola; and taking the angle bisectors of the asymptotes gives the principal axes.

**Step 1: Find $\lambda$ for the pair of asymptotes.**
Let the combined equation of the asymptotes be:

$$
2x^2 - 3xy - 2y^2 + 3x - y + (8 + \lambda) = 0
$$

Comparing with the general second-degree equation $ax^2 + 2hxy + by^2 + 2gx + 2fy + c = 0$, we have:
- $a = 2$, $b = -2$, $c = 8 + \lambda$
- $h = -\frac{3}{2}$, $g = \frac{3}{2}$, $f = -\frac{1}{2}$

For this to represent a pair of straight lines, $\Delta = abc + 2fgh - af^2 - bg^2 - ch^2 = 0$:

$$
2(-2)(8 + \lambda) + 2\left(-\frac{1}{2}\right)\left(\frac{3}{2}\right)\left(-\frac{3}{2}\right) - 2\left(-\frac{1}{2}\right)^2 - (-2)\left(\frac{3}{2}\right)^2 - (8 + \lambda)\left(-\frac{3}{2}\right)^2 = 0
$$

$$
-4(8 + \lambda) + \frac{9}{4} - \frac{1}{2} + \frac{9}{2} - \frac{9}{4}(8 + \lambda) = 0
$$

Combine the $(8 + \lambda)$ terms and the constant fractions:

$$
-\frac{25}{4}(8 + \lambda) + \frac{9 - 2 + 18}{4} = 0 \implies -\frac{25}{4}(8 + \lambda) + \frac{25}{4} = 0
$$

$$
8 + \lambda = 1 \implies \lambda = -7
$$

**Step 2: Factorise to find the individual asymptotes.**
Substituting $\lambda = -7$ gives the combined equation of the asymptotes:

$$
2x^2 - 3xy - 2y^2 + 3x - y + 1 = 0
$$

Factoring the quadratic terms $2x^2 - 3xy - 2y^2 = (2x + y)(x - 2y)$, write $(2x + y + p)(x - 2y + q) = 0$ and match the $x$, $y$, and constant terms:
- Coefficient of $x$: $2q + p = 3$
- Coefficient of $y$: $q - 2p = -1$
- Constant: $pq = 1$

Solving gives $p = 1, q = 1$ (or equivalently $2y - x - 1 = 0$ and $2x + y + 1 = 0$). Thus the two asymptotes are:

$$
2y - x - 1 = 0 \quad \text{and} \quad 2x + y + 1 = 0
$$

**Step 3: Find the conjugate hyperbola.**
The conjugate hyperbola differs from the asymptotes by the opposite constant (i.e., $H + 2\lambda = 0$):

$$
2x^2 - 3xy - 2y^2 + 3x - y + 8 + 2(-7) = 0
$$

$$
2x^2 - 3xy - 2y^2 + 3x - y - 6 = 0
$$

**Step 4: Find the principal axes.**
The principal axes are the angle bisectors of the asymptotes $x - 2y + 1 = 0$ and $2x + y + 1 = 0$:

$$
\frac{x - 2y + 1}{\sqrt{1^2 + (-2)^2}} = \pm \frac{2x + y + 1}{\sqrt{2^2 + 1^2}}
$$

Since both denominators equal $\sqrt{5}$, they cancel:

$$
x - 2y + 1 = \pm (2x + y + 1)
$$

- Taking the $+$ sign: $x - 2y + 1 = 2x + y + 1 \implies x + 3y = 0$.
- Taking the $-$ sign: $x - 2y + 1 = -2x - y - 1 \implies 3x - y + 2 = 0$.

Notice that these two lines are perpendicular ($m_1 m_2 = -\frac{1}{3} \cdot 3 = -1$) and pass through the centre $\left(-\frac{3}{5}, \frac{1}{5}\right)$. Thus, the principal axes are $x + 3y = 0$ and $3x - y + 2 = 0$.

---

## Tangent and Chord Intercepts on Asymptotes

When a tangent to the hyperbola $\frac{x^2}{a^2} - \frac{y^2}{b^2} = 1$ meets the two asymptotes $\frac{x}{a} - \frac{y}{b} = 0$ and $\frac{x}{a} + \frac{y}{b} = 0$ at $Q$ and $R$, two remarkable invariants appear:
1. **Point of contact bisects the intercept:** The point of contact $P$ is the mid-point of $QR$, and the triangle $\triangle CQR$ formed with the centre $C$ has constant area $ab$.
2. **Constant product of intercepts:** The product of distances from the centre $C$ to $Q$ and $R$ is $CQ \cdot CR = a^2 + b^2$, independent of the point $P$.

![Hyperbola showing centre C, foci, directrices, and dashed asymptotes](assets/hyperbola-asymptotes.webp)
*Figure: Standard hyperbola with its centre C, foci, directrices, and dashed asymptotes.*

### Example 3: Constant Product of Tangent Intercepts on Asymptotes

Prove that if a tangent at any point $P$ on the hyperbola $\frac{x^2}{a^2} - \frac{y^2}{b^2} = 1$ meets its asymptotes at $Q$ and $R$, and $C$ is the centre of the hyperbola, then $CQ \cdot CR = a^2 + b^2$.

**Idea / Strategy:** Write the tangent at $P(a\sec\theta, b\tan\theta)$, intersect it with both asymptotes $\frac{x}{a} = \pm \frac{y}{b}$ to get $Q$ and $R$, and compute $CQ \cdot CR$ using $\sec^2\theta - \tan^2\theta = 1$.

**Step 1: Write the tangent and asymptote equations.**
Let $P \equiv (a\sec\theta, b\tan\theta)$ be any point on $\frac{x^2}{a^2} - \frac{y^2}{b^2} = 1$. The tangent at $P$ is:

$$
\frac{x}{a}\sec\theta - \frac{y}{b}\tan\theta = 1
$$

The two asymptotes are $\frac{x}{a} - \frac{y}{b} = 0$ and $\frac{x}{a} + \frac{y}{b} = 0$.

**Step 2: Find the intersection points $Q$ and $R$.**
- For $Q$, substitute $\frac{y}{b} = \frac{x}{a}$ into the tangent equation:

$$
\frac{x}{a}(\sec\theta - \tan\theta) = 1 \implies x = \frac{a}{\sec\theta - \tan\theta}, \quad y = \frac{b}{\sec\theta - \tan\theta}
$$

So $Q \equiv \left(\frac{a}{\sec\theta - \tan\theta}, \frac{b}{\sec\theta - \tan\theta}\right)$.

- For $R$, substitute $\frac{y}{b} = -\frac{x}{a}$ into the tangent equation:

$$
\frac{x}{a}(\sec\theta + \tan\theta) = 1 \implies x = \frac{a}{\sec\theta + \tan\theta}, \quad y = \frac{-b}{\sec\theta + \tan\theta}
$$

So $R \equiv \left(\frac{a}{\sec\theta + \tan\theta}, \frac{-b}{\sec\theta + \tan\theta}\right)$.

**Step 3: Compute $CQ$ and $CR$ from the centre $C(0, 0)$.**

$$
CQ = \sqrt{\left(\frac{a}{\sec\theta - \tan\theta}\right)^2 + \left(\frac{b}{\sec\theta - \tan\theta}\right)^2} = \frac{\sqrt{a^2 + b^2}}{|\sec\theta - \tan\theta|}
$$

$$
CR = \sqrt{\left(\frac{a}{\sec\theta + \tan\theta}\right)^2 + \left(\frac{-b}{\sec\theta + \tan\theta}\right)^2} = \frac{\sqrt{a^2 + b^2}}{|\sec\theta + \tan\theta|}
$$

**Step 4: Multiply $CQ$ and $CR$.**

$$
CQ \cdot CR = \frac{\sqrt{a^2 + b^2}}{|\sec\theta - \tan\theta|} \cdot \frac{\sqrt{a^2 + b^2}}{|\sec\theta + \tan\theta|} = \frac{a^2 + b^2}{|\sec^2\theta - \tan^2\theta|} = a^2 + b^2
$$

since $\sec^2\theta - \tan^2\theta = 1$.

**Domain / Edge-case check:** Notice $\sec\theta - \tan\theta = \frac{1 - \sin\theta}{\cos\theta}$ is never $0$ when $\cos\theta \ne 0$ (which is already required for $P(a\sec\theta, b\tan\theta)$ to be defined).

---

### Example 4: Area Cut Off by Chord of Contact on Asymptotes

From any point on the hyperbola $H_1: \frac{x^2}{a^2} - \frac{y^2}{b^2} = 1$, tangents are drawn to the hyperbola $H_2: \frac{x^2}{a^2} - \frac{y^2}{b^2} = 2$. Find the area cut off by the chord of contact on the asymptotes of $H_2$.

**Idea / Strategy:** Take a parametric point $(a\sec\theta, b\tan\theta)$ on $H_1$, write its chord of contact with respect to $H_2$, intersect it with the asymptotes $y = \pm \frac{b}{a}x$, and compute the area of $\triangle OPQ$.

**Step 1: Write the chord of contact with respect to $H_2$.**
Let any point on $H_1$ be $(a\sec\theta, b\tan\theta)$. The equation of the chord of contact of tangents drawn from this point to $H_2: \frac{x^2}{a^2} - \frac{y^2}{b^2} = 2$ is $T = 0$:

$$
\frac{x(a\sec\theta)}{a^2} - \frac{y(b\tan\theta)}{b^2} = 2 \implies \frac{x}{a}\sec\theta - \frac{y}{b}\tan\theta = 2
$$

**Step 2: Intersect with the asymptotes of $H_2$.**
The asymptotes of $H_2$ are $y = \pm \frac{b}{a}x$ (i.e., $\frac{y}{b} = \pm \frac{x}{a}$).
- With $\frac{y}{b} = \frac{x}{a}$:

$$
\frac{x}{a}(\sec\theta - \tan\theta) = 2 \implies x = \frac{2a}{\sec\theta - \tan\theta} = 2a(\sec\theta + \tan\theta)
$$

and $y = 2b(\sec\theta + \tan\theta)$, giving $P \equiv (2a(\sec\theta + \tan\theta), 2b(\sec\theta + \tan\theta))$.

- With $\frac{y}{b} = -\frac{x}{a}$:

$$
\frac{x}{a}(\sec\theta + \tan\theta) = 2 \implies x = \frac{2a}{\sec\theta + \tan\theta} = 2a(\sec\theta - \tan\theta)
$$

and $y = -2b(\sec\theta - \tan\theta)$, giving $Q \equiv (2a(\sec\theta - \tan\theta), -2b(\sec\theta - \tan\theta))$.

**Step 3: Compute the area of $\triangle OPQ$.**
Using the determinant formula $\Delta = \frac{1}{2}|x_P y_Q - x_Q y_P|$:

$$
x_P y_Q = 2a(\sec\theta + \tan\theta) \cdot (-2b(\sec\theta - \tan\theta)) = -4ab(\sec^2\theta - \tan^2\theta) = -4ab
$$

$$
x_Q y_P = 2a(\sec\theta - \tan\theta) \cdot (2b(\sec\theta + \tan\theta)) = 4ab(\sec^2\theta - \tan^2\theta) = 4ab
$$

$$
\Delta = \frac{1}{2}|-4ab - 4ab| = 4ab
$$

*(Note: In the source text, the stated option is $2ab$, which corresponds to the area cut off by a tangent to $H_2$ rather than the chord of contact from $H_1$; direct evaluation of $\frac{1}{2}|x_P y_Q - x_Q y_P|$ gives $4ab$.)*

---

## Tangent, Normal, and Focal-Circle Properties

To test whether a circle with a variable segment $AB$ as diameter always passes through fixed points (such as the foci $(\pm ae, 0)$), write the circle in **diameter form**:

$$
(x - x_1)(x - x_2) + (y - y_1)(y - y_2) = 0
$$

and substitute the coordinates of the fixed points to check if the equation reduces to $0 = 0$ identically.

### Example 5: Circle on $y$-Intercepts of Tangent and Normal

The tangent and normal at a point on $\frac{x^2}{a^2} - \frac{y^2}{b^2} = 1$ cut the $y$-axis at $A$ and $B$. Prove that the circle on $AB$ as diameter passes through the foci of the hyperbola.

**Idea / Strategy:** Find the $y$-intercepts $A$ and $B$ of the tangent and normal at $P(a\sec\theta, b\tan\theta)$, write the circle with diameter $AB$, and verify that both foci $(\pm ae, 0)$ satisfy it.

**Step 1: Find the coordinates of $A$ and $B$.**
Let $P \equiv (a\sec\theta, b\tan\theta)$ be any point on $\frac{x^2}{a^2} - \frac{y^2}{b^2} = 1$, where $\tan\theta \ne 0$ (so the tangent and normal are not vertical or horizontal).
- Tangent at $P$: $\frac{x}{a}\sec\theta - \frac{y}{b}\tan\theta = 1$. Setting $x = 0$:

$$
-\frac{y}{b}\tan\theta = 1 \implies y = -b\cot\theta \implies A \equiv (0, -b\cot\theta)
$$

- Normal at $P$: $ax\cos\theta + by\cot\theta = a^2 + b^2 = a^2 e^2$. Setting $x = 0$:

$$
by\cot\theta = a^2 e^2 \implies y = \frac{a^2 e^2}{b\cot\theta} = \frac{a^2 e^2}{b}\tan\theta \implies B \equiv \left(0, \frac{a^2 e^2}{b\cot\theta}\right)
$$

*(Equivalently, $\frac{a^2 e^2}{b}\tan\theta$.)*

**Step 2: Write the equation of the circle on $AB$ as diameter.**
Using $(x - x_1)(x - x_2) + (y - y_1)(y - y_2) = 0$:

$$
(x - 0)(x - 0) + (y + b\cot\theta)\left(y - \frac{a^2 e^2}{b\cot\theta}\right) = 0
$$

$$
x^2 + (y + b\cot\theta)\left(y - \frac{a^2 e^2}{b}\tan\theta\right) = 0
$$

**Step 3: Substitute the foci $(\pm ae, 0)$.**
Put $x = \pm ae$ and $y = 0$:

$$
(\pm ae)^2 + (0 + b\cot\theta)\left(0 - \frac{a^2 e^2}{b}\tan\theta\right) = a^2 e^2 - a^2 e^2 (\cot\theta \tan\theta) = a^2 e^2 - a^2 e^2 = 0
$$

Since both $(\pm ae, 0)$ satisfy the circle equation for every valid $\theta$, the circle on $AB$ as diameter passes through both foci of the hyperbola.

---

## Locus of Mid-Points of Chords ($T = S_1$ Method)

To find the locus of the mid-point $(h, k)$ of a family of chords:
1. Write the equation of the chord whose mid-point is $(h, k)$ using $T = S_1$.
2. Express the given geometric condition (such as "the chord is normal to the hyperbola" or "the chord touches the hyperbola") as an algebraic equation.
3. Eliminate any auxiliary parameter (like $\theta$) and replace $(h, k) \to (x, y)$.

### Example 6: Mid-Points of Chords of a Circle Touching a Hyperbola

Chords of the circle $x^2 + y^2 = a^2$ touch the hyperbola $\frac{x^2}{a^2} - \frac{y^2}{b^2} = 1$. Prove that the locus of their middle points is the curve $(x^2 + y^2)^2 = a^2 x^2 - b^2 y^2$.

**Idea / Strategy:** Write the chord of the circle with mid-point $(h, k)$ using $T = S_1$, put it in slope-intercept form $y = mx + c$, and apply the tangency condition $c^2 = a^2 m^2 - b^2$ for the hyperbola.

**Step 1: Write the chord of the circle with mid-point $(h, k)$.**
For the circle $x^2 + y^2 - a^2 = 0$, the chord with mid-point $(h, k)$ is $T = S_1$:

$$
hx + ky - a^2 = h^2 + k^2 - a^2 \implies hx + ky = h^2 + k^2
$$

Assuming $k \ne 0$, rewrite in slope-intercept form $y = mx + c$:

$$
y = -\frac{h}{k}x + \frac{h^2 + k^2}{k}
$$

Here, $m = -\frac{h}{k}$ and $c = \frac{h^2 + k^2}{k}$.

**Step 2: Apply the tangency condition for the hyperbola.**
The line $y = mx + c$ touches $\frac{x^2}{a^2} - \frac{y^2}{b^2} = 1$ if and only if $c^2 = a^2 m^2 - b^2$:

$$
\left(\frac{h^2 + k^2}{k}\right)^2 = a^2\left(-\frac{h}{k}\right)^2 - b^2
$$

Multiply both sides by $k^2$:

$$
(h^2 + k^2)^2 = a^2 h^2 - b^2 k^2
$$

**Step 3: Write the locus.**
Replacing $(h, k)$ with $(x, y)$:

$$
(x^2 + y^2)^2 = a^2 x^2 - b^2 y^2
$$

**Domain / Edge-case check:** If $k = 0$, the chord is vertical ($x = h$) and touches the hyperbola at $(\pm a, 0)$, so $h = \pm a$, which gives $(a^2)^2 = a^2(a^2) - 0$, satisfying the same locus equation.

---

### Example 7: Locus of Mid-Points of Normal Chords of $x^2 - y^2 = a^2$

Show that the locus of the middle points of normal chords of the rectangular hyperbola $x^2 - y^2 = a^2$ is $(y^2 - x^2)^3 = 4a^2 x^2 y^2$.

**Idea / Strategy:** A normal chord is simultaneously a chord with mid-point $(h, k)$ ($T = S_1$) and a normal at some point $(a\sec\theta, a\tan\theta)$. Equate the two line equations by comparing coefficients, solve for $\sec\theta$ and $\tan\theta$, and eliminate $\theta$ using $\sec^2\theta - \tan^2\theta = 1$.

**Step 1: Write the chord with mid-point $(h, k)$ for $x^2 - y^2 = a^2$.**
Using $T = S_1$:

$$
hx - ky - a^2 = h^2 - k^2 - a^2 \implies hx - ky = h^2 - k^2
$$

**Step 2: Write the normal to $x^2 - y^2 = a^2$ at $(a\sec\theta, a\tan\theta)$.**
For $\frac{x^2}{a^2} - \frac{y^2}{b^2} = 1$, the normal is $ax\cos\theta + by\cot\theta = a^2 + b^2$. Setting $b = a$ gives:

$$
ax\cos\theta + ay\cot\theta = 2a^2 \implies x\cos\theta + y\cot\theta = 2a
$$

**Step 3: Compare the two equations for the same line.**
Since $hx - ky = h^2 - k^2$ and $x\cos\theta + y\cot\theta = 2a$ represent the same line:

$$
\frac{h}{\cos\theta} = \frac{-k}{\cot\theta} = \frac{h^2 - k^2}{2a}
$$

From these ratios, solve for $\sec\theta$ and $\tan\theta$:

$$
\sec\theta = \frac{1}{\cos\theta} = \frac{h^2 - k^2}{2ah}
$$

$$
\tan\theta = \frac{1}{\cot\theta} = \frac{-(h^2 - k^2)}{2ak} = \frac{k^2 - h^2}{2ak}
$$

**Step 4: Eliminate $\theta$ using $\sec^2\theta - \tan^2\theta = 1$.**

$$
\left(\frac{h^2 - k^2}{2ah}\right)^2 - \left(\frac{k^2 - h^2}{2ak}\right)^2 = 1
$$

Factor out $\frac{(h^2 - k^2)^2}{4a^2}$:

$$
\frac{(h^2 - k^2)^2}{4a^2}\left(\frac{1}{h^2} - \frac{1}{k^2}\right) = 1
$$

$$
\frac{(h^2 - k^2)^2}{4a^2} \cdot \frac{k^2 - h^2}{h^2 k^2} = 1 \implies (k^2 - h^2)^3 = 4a^2 h^2 k^2
$$

Replacing $(h, k)$ with $(x, y)$ gives:

$$
(y^2 - x^2)^3 = 4a^2 x^2 y^2
$$

**Domain / Edge-case check:** For $(h, k)$ to correspond to a real normal chord, we need $h \ne 0$, $k \ne 0$, and $(k^2 - h^2)^3 > 0$, meaning $|y| > |x|$.

---

## Circle–Hyperbola Intersections and Vieta's Symmetric Relations

When a circle intersects a rectangular hyperbola, there are up to four points of intersection. Eliminating one variable (or substituting parametric coordinates $x = ct, y = \frac{c}{t}$) produces a **fourth-degree polynomial** (quartic). Rather than finding the four roots individually, **Vieta's formulas** give the exact sums and products of the roots directly from the leading coefficients.

![Graph of a rectangular hyperbola with coordinate axes as asymptotes](content/jee/mathematics/functions/assets/reciprocal-involution.webp)
*Figure: Rectangular hyperbola with the coordinate axes acting as perpendicular asymptotes.*

### Example 8: Locus of Centroid of Triangle Formed by Three of Four Intersection Points

A circle with centre $(h, k)$ of variable radius cuts the rectangular hyperbola $x^2 - y^2 = 9a^2$ in points $P, Q, R$, and $S$. Determine the equation of the locus of the centroid of $\triangle PQR$.

**Idea / Strategy:** Eliminate $y$ between the circle and $x^2 - y^2 = 9a^2$ to get a quartic in $x$, use Vieta's formula to find $x_1 + x_2 + x_3 + x_4 = 2h$ (and similarly $y_1 + y_2 + y_3 + y_4 = 2k$), express the fourth point $(x_4, y_4)$ in terms of the centroid $(\alpha, \beta)$ of $\triangle PQR$, and substitute $(x_4, y_4)$ into the hyperbola.

**Step 1: Form the quartic in $x$ for the four intersection points.**
Let the circle of variable radius $r$ be:

$$(x - h)^2 + (y - k)^2 = r^2$$

From the hyperbola $x^2 - y^2 = 9a^2$, we have $y^2 = x^2 - 9a^2$. Expanding the circle equation and substituting $y^2 = x^2 - 9a^2$:

$$x^2 + (x^2 - 9a^2) - 2hx + h^2 + k^2 - r^2 = 2ky = 2k\sqrt{x^2 - 9a^2}$$

Square both sides to eliminate the radical:

$$\left[2x^2 - 2hx + (h^2 + k^2 - r^2 - 9a^2)\right]^2 = 4k^2(x^2 - 9a^2)$$

Expanding the left-hand side gives a quartic whose leading two terms are:

$$4x^4 - 8hx^3 + \dots = 0$$

**Step 2: Apply Vieta's formulas for $\sum x_i$ and $\sum y_i$.**
The four roots $x_1, x_2, x_3, x_4$ satisfy:

$$x_1 + x_2 + x_3 + x_4 = -\frac{-8h}{4} = 2h$$

By symmetry (substituting $x^2 = y^2 + 9a^2$ into the circle equation gives $4y^4 - 8ky^3 + \dots = 0$), the $y$-coordinates satisfy:

$$y_1 + y_2 + y_3 + y_4 = 2k$$

**Step 3: Express $(x_4, y_4)$ in terms of the centroid $(\alpha, \beta)$ of $\triangle PQR$.**
If $(\alpha, \beta)$ is the centroid of $\triangle PQR$, then:

$$3\alpha = x_1 + x_2 + x_3, \quad 3\beta = y_1 + y_2 + y_3$$

Substituting into the Vieta sums gives the coordinates of the fourth point $S(x_4, y_4)$:

$$x_4 = 2h - 3\alpha, \quad y_4 = 2k - 3\beta$$

**Step 4: Use the fact that $S(x_4, y_4)$ lies on the hyperbola.**
Since $(x_4, y_4)$ lies on $x^2 - y^2 = 9a^2$:

$$(2h - 3\alpha)^2 - (2k - 3\beta)^2 = 9a^2$$

Replacing $(\alpha, \beta)$ with $(x, y)$ and dividing by $9$ gives the locus of the centroid:

$$\left(x - \frac{2h}{3}\right)^2 - \left(y - \frac{2k}{3}\right)^2 = a^2$$

---

### Example 9: Circle Cutting $xy = c^2$ in Four Points

If a circle cuts a rectangular hyperbola $xy = c^2$ in $A, B, C, D$ and the parameters of these four points are $t_1, t_2, t_3$, and $t_4$ respectively, prove that:
1. $t_1 t_2 t_3 t_4 = 1$
2. The centre of mean position of the four points bisects the distance between the centres of the two curves.

**Idea / Strategy:** Substitute the parametric point $\left(ct, \frac{c}{t}\right)$ into the general circle equation $x^2 + y^2 + 2gx + 2fy + k = 0$ to obtain a quartic in $t$, then apply Vieta's formulas for the product, sum, and pairwise-triple sum of the roots.

**Step 1: Form the quartic in $t$.**
Let the hyperbola be $x = ct, y = \frac{c}{t}$ and the circle be:

$$x^2 + y^2 + 2gx + 2fy + k = 0$$

Substituting $x = ct$ and $y = \frac{c}{t}$:

$$c^2 t^2 + \frac{c^2}{t^2} + 2gct + 2f\frac{c}{t} + k = 0$$

Multiply through by $t^2$ (since $t \ne 0$ on $xy = c^2$):

$$c^2 t^4 + 2gct^3 + kt^2 + 2fct + c^2 = 0$$

This fourth-degree equation in $t$ has roots $t_1, t_2, t_3, t_4$.

**Step 2: Prove part (1) using Vieta's product of roots.**
By Vieta's formulas:

$$t_1 t_2 t_3 t_4 = \frac{\text{constant term}}{\text{leading coefficient}} = \frac{c^2}{c^2} = 1$$

**Step 3: Prove part (2) using the sum of roots and sum of reciprocals.**
From the same quartic, Vieta's formulas also give:

$$t_1 + t_2 + t_3 + t_4 = -\frac{2gc}{c^2} = -\frac{2g}{c}$$

$$t_1 t_2 t_3 + t_1 t_2 t_4 + t_1 t_3 t_4 + t_2 t_3 t_4 = -\frac{2fc}{c^2} = -\frac{2f}{c}$$

Divide the second equation by $t_1 t_2 t_3 t_4 = 1$:

$$\frac{1}{t_1} + \frac{1}{t_2} + \frac{1}{t_3} + \frac{1}{t_4} = -\frac{2f}{c}$$

The centre of mean position of the four points $A, B, C, D$ is:

$$\left(\frac{c(t_1 + t_2 + t_3 + t_4)}{4}, \frac{c\left(\frac{1}{t_1} + \frac{1}{t_2} + \frac{1}{t_3} + \frac{1}{t_4}\right)}{4}\right) = \left(\frac{c}{4}\left(-\frac{2g}{c}\right), \frac{c}{4}\left(-\frac{2f}{c}\right)\right) = \left(-\frac{g}{2}, -\frac{f}{2}\right)$$

The centre of the hyperbola $xy = c^2$ is $(0, 0)$ and the centre of the circle $x^2 + y^2 + 2gx + 2fy + k = 0$ is $(-g, -f)$. Their mid-point is:

$$\left(\frac{0 + (-g)}{2}, \frac{0 + (-f)}{2}\right) = \left(-\frac{g}{2}, -\frac{f}{2}\right)$$

Hence, the centre of mean position bisects the line segment joining the centres of the two curves.

---

## Quick Formula Summary

| Concept | Formula | Condition / Domain |
| :--- | :--- | :--- |
| Asymptotes & Conjugate Hyperbola | $A = H + \lambda = 0$, $C = H + 2\lambda = 0$ | $\lambda$ chosen so $\Delta(A) = 0$ |
| Principal Axes from Asymptotes | $\frac{a_1 x + b_1 y + c_1}{\sqrt{a_1^2 + b_1^2}} = \pm \frac{a_2 x + b_2 y + c_2}{\sqrt{a_2^2 + b_2^2}}$ | Asymptotes $L_1 = 0, L_2 = 0$ |
| Product of Tangent Intercepts | $CQ \cdot CR = a^2 + b^2$ | Tangent to $\frac{x^2}{a^2} - \frac{y^2}{b^2} = 1$ meeting asymptotes at $Q, R$ |
| Triangle Area on Asymptotes | $\Delta_{\triangle CQR} = ab$ | Tangent to $\frac{x^2}{a^2} - \frac{y^2}{b^2} = 1$ |
| Chord with Given Mid-Point $(h, k)$ | $T = S_1$ | Valid for any second-degree conic |
| Circle–Hyperbola $xy = c^2$ Roots | $t_1 t_2 t_3 t_4 = 1$, mean $\left(-\frac{g}{2}, -\frac{f}{2}\right)$ | Circle $x^2 + y^2 + 2gx + 2fy + k = 0$ |

---

## Common Mistakes and JEE Traps

1. **Wrong:** Assuming the conjugate hyperbola of $H = 0$ is $-H = 0$.
   **Right:** Only the pair of asymptotes $A = H + \lambda = 0$ sits halfway between $H = 0$ and its conjugate $C = H + 2\lambda = 0$. You must find $\lambda$ from $\Delta = 0$ first.

2. **Wrong:** Solving a 4th-degree intersection equation or assuming only 2 intersection points exist between a circle and a hyperbola.
   **Right:** A circle and a hyperbola can intersect in up to 4 points. Keep the quartic intact and extract $\sum x_i$, $\sum y_i$, or $\prod t_i$ directly using Vieta's formulas.

3. **Wrong:** Confusing the co-normal condition on $xy = c^2$ ($t_1 t_2 t_3 t_4 = -1$) with the concyclic condition on $xy = c^2$ ($t_1 t_2 t_3 t_4 = +1$).
   **Right:** Four **concyclic** points on $xy = c^2$ satisfy $t_1 t_2 t_3 t_4 = +1$, whereas four **co-normal** points satisfy $t_1 t_2 t_3 t_4 = -1$.

---

## Quick Check (Try It Yourself)

1. A hyperbola has asymptotes $x - y = 2$ and $x + y = 4$, and passes through $(5, 2)$. Find its equation.

<details>
<summary>Show Answer & Explanation</summary>

The hyperbola differs from its asymptotes by a constant $k$:

$$(x - y - 2)(x + y - 4) + k = 0$$

Substituting $(5, 2)$:

$$(5 - 2 - 2)(5 + 2 - 4) + k = 0 \implies (1)(3) + k = 0 \implies k = -3$$

Thus the hyperbola is $(x - y - 2)(x + y - 4) = 3$.

</details>

2. A circle with centre $(3, -6)$ cuts the rectangular hyperbola $x^2 - y^2 = 36$ in four points $P, Q, R, S$. What is the locus of the centroid of $\triangle PQR$?

<details>
<summary>Show Answer & Explanation</summary>

Here $h = 3$, $k = -6$, and $9a^2 = 36 \implies a^2 = 4$. Using the result from Example 8, the locus of the centroid is:

$$\left(x - \frac{2h}{3}\right)^2 - \left(y - \frac{2k}{3}\right)^2 = a^2 \implies (x - 2)^2 - (y + 4)^2 = 4$$

</details>

3. A circle passes through three points on $xy = 9$ with parameters $t_1 = 1$, $t_2 = 2$, and $t_3 = -3$, and cuts the hyperbola at a fourth point $D$. Find the coordinates of $D$.

<details>
<summary>Show Answer & Explanation</summary>

For four concyclic points on $xy = c^2$ (here $c^2 = 9 \implies c = 3$), we have $t_1 t_2 t_3 t_4 = 1$:

$$(1)(2)(-3) t_4 = 1 \implies t_4 = -\frac{1}{6}$$

The coordinates of $D$ are $\left(ct_4, \frac{c}{t_4}\right) = \left(3\left(-\frac{1}{6}\right), \frac{3}{-1/6}\right) = \left(-\frac{1}{2}, -18\right)$.

</details>

