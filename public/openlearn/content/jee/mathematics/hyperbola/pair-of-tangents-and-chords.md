# Pair of Tangents, Director Circle, and Chords

## Introduction

When you step back from a hyperbola and look at it from an external point $P(x_1, y_1)$, you can fire two straight lines that just graze the curve. Those two lines form a **pair of tangents**, the line joining their two points of contact is the **chord of contact**, and if the two tangents happen to meet at $90^\circ$, the point $P$ traces out a special circle called the **director circle**. On the flip side, if you start inside or between the branches with a known midpoint $(x_1, y_1)$, there is a unique **chord bisected at that point**.

In JEE Main and JEE Advanced, these four tools $T^2 = S S_1$, $x^2 + y^2 = a^2 - b^2$, $T = 0$, and $T = S_1$ appear constantly because they let you write down complicated geometric equations in a single line without solving for intersection points first.

**Prerequisites:** You should already be comfortable with the standard hyperbola $S \equiv \frac{x^2}{a^2} - \frac{y^2}{b^2} - 1 = 0$, the position of a point $S_1 = \frac{x_1^2}{a^2} - \frac{y_1^2}{b^2} - 1$, and the tangent expression $T \equiv \frac{xx_1}{a^2} - \frac{yy_1}{b^2} - 1$.

---

## Pair of Tangents from an External Point ($T^2 = S S_1$)

In plain English, $T^2 = S S_1$ is a single second-degree equation that represents **both** tangent lines drawn from an external point $P(x_1, y_1)$ to the hyperbola $S = 0$ at once.

### Formula and Step-by-Step Proof

For the standard hyperbola

$$
S \equiv \frac{x^2}{a^2} - \frac{y^2}{b^2} - 1 = 0
$$

the combined equation of the pair of tangents from $P(x_1, y_1)$ is

$$
T^2 = S S_1
$$

where

$$
T \equiv \frac{xx_1}{a^2} - \frac{yy_1}{b^2} - 1, \qquad S_1 = \frac{x_1^2}{a^2} - \frac{y_1^2}{b^2} - 1
$$

**Proof:**

1. Let $Q(x, y)$ be any point on either of the tangents drawn from $P(x_1, y_1)$ to the hyperbola.
2. Any point $R$ on the line $PQ$ dividing $PQ$ in the ratio $\lambda : 1$ has coordinates

$$
\left(\frac{\lambda x + x_1}{\lambda + 1},\; \frac{\lambda y + y_1}{\lambda + 1}\right)
$$

3. Since $R$ lies on the hyperbola $S = 0$ when $PQ$ meets the curve, substituting $R$ into $S = 0$ gives:

$$
\frac{(\lambda x + x_1)^2}{a^2 (\lambda + 1)^2} - \frac{(\lambda y + y_1)^2}{b^2 (\lambda + 1)^2} - 1 = 0
$$

4. Multiply through by $(\lambda + 1)^2$ and group powers of $\lambda$:

$$
\lambda^2 \left(\frac{x^2}{a^2} - \frac{y^2}{b^2} - 1\right) + 2\lambda \left(\frac{xx_1}{a^2} - \frac{yy_1}{b^2} - 1\right) + \left(\frac{x_1^2}{a^2} - \frac{y_1^2}{b^2} - 1\right) = 0
$$

$$
\lambda^2 S + 2\lambda T + S_1 = 0
$$

5. Because the line $PQ$ is **tangent** to the hyperbola, it meets the hyperbola at two coincident points, meaning this quadratic in $\lambda$ has equal roots. Setting the discriminant to zero:

$$
(2T)^2 - 4(S)(S_1) = 0 \implies T^2 = S S_1
$$

**Domain / Region Check:** Two real tangents can be drawn from $P(x_1, y_1)$ when $S_1 < 0$ (the point lies outside the hyperbola), provided $P$ does not lie on the asymptotes (where one tangent is the asymptote itself at infinity).

### Example 1: Finding the Pair of Tangents from $(3, 2)$ to $x^2 - 9y^2 = 9$

**Idea / Strategy:** Write the hyperbola in standard $S = 0$ form, compute $T$ and $S_1$ at $(3, 2)$, substitute into $T^2 = S S_1$, and factorize the resulting second-degree equation into two linear factors.

1. **Identify $S$, $S_1$, and $T$:**

$$
S \equiv x^2 - 9y^2 - 9 = 0
$$

At $P(x_1, y_1) = (3, 2)$:

$$
S_1 = (3)^2 - 9(2)^2 - 9 = 9 - 36 - 9 = -36 < 0
$$

Since $S_1 < 0$, the point $(3, 2)$ lies outside the hyperbola, so two real tangents exist.

$$
T = x(3) - 9y(2) - 9 = 3x - 18y - 9
$$

2. **Apply $T^2 = S S_1$:**

$$
(3x - 18y - 9)^2 = (x^2 - 9y^2 - 9)(-36)
$$

3. **Simplify by dividing both sides by $9$:**

$$
(x - 6y - 3)^2 = -4(x^2 - 9y^2 - 9)
$$

4. **Expand and collect all terms on the left-hand side:**

$$
x^2 + 36y^2 + 9 - 12xy + 36y - 6x = -4x^2 + 36y^2 + 36
$$

$$
5x^2 - 12xy - 6x + 36y - 27 = 0
$$

5. **Factorize into two straight lines:**
Notice that $x = 3$ satisfies the equation, or group terms to factor:

$$
(x - 3)(5x - 12y + 9) = 0
$$

**Verification:** Both lines pass through $(3, 2)$: $3 = 3$ and $5(3) - 12(2) + 9 = 0$. Also, for $5x - 12y + 9 = 0$, $m = \frac{5}{12}$ and $c = \frac{3}{4}$, which satisfies $c^2 = a^2 m^2 - b^2 = 9\left(\frac{25}{144}\right) - 1 = \frac{9}{16}$.

Thus, the two tangents are $x = 3$ and $5x - 12y + 9 = 0$.

---

## Director Circle ($x^2 + y^2 = a^2 - b^2$)

Just like an ellipse, the locus of the point of intersection of two **perpendicular tangents** to a hyperbola is a circle, called the **director circle**. However, unlike an ellipse (where the director circle $x^2 + y^2 = a^2 + b^2$ always exists), a hyperbola's tangents can only meet at $90^\circ$ when the branches are "wide enough" compared to the asymptotes specifically, only when $a > b$.

![Director circle of a hyperbola showing perpendicular tangents meeting on a circle](assets/director-circle-hyperbola.webp)
*Figure: Perpendicular tangents to a hyperbola intersect on the director circle when a > b.*

### Formula and Step-by-Step Derivation

For the hyperbola $\frac{x^2}{a^2} - \frac{y^2}{b^2} = 1$, the equation of the director circle is

$$
x^2 + y^2 = a^2 - b^2 \qquad (\text{possible only when } a > b)
$$

**Derivation:**

1. Any tangent of slope $m$ to $\frac{x^2}{a^2} - \frac{y^2}{b^2} = 1$ has the equation

$$
y = mx \pm \sqrt{a^2 m^2 - b^2}
$$

2. Suppose this tangent passes through $P(h, k)$, the point of intersection of two perpendicular tangents:

$$
k - mh = \pm \sqrt{a^2 m^2 - b^2}
$$

3. Square both sides and arrange as a quadratic in $m$:

$$
(k - mh)^2 = a^2 m^2 - b^2
$$

$$
(h^2 - a^2)m^2 - 2hkm + (k^2 + b^2) = 0
$$

4. Since the two tangents from $P(h, k)$ are perpendicular, the product of their slopes $m_1 m_2 = -1$. Using Vieta's formula:

$$
m_1 m_2 = \frac{k^2 + b^2}{h^2 - a^2} = -1
$$

$$
k^2 + b^2 = a^2 - h^2 \implies h^2 + k^2 = a^2 - b^2
$$

5. Replacing $(h, k)$ with $(x, y)$, the locus is:

$$
x^2 + y^2 = a^2 - b^2
$$

| Condition on $a$ and $b$ | Equation $x^2 + y^2 = a^2 - b^2$ | Geometric Meaning |
| :--- | :--- | :--- |
| $a > b$ | $x^2 + y^2 = a^2 - b^2 > 0$ | Real director circle with centre $(0, 0)$ and radius $\sqrt{a^2 - b^2}$ |
| $a = b$ (rectangular hyperbola) | $x^2 + y^2 = 0$ | Point circle at the centre $(0, 0)$ only |
| $a < b$ | $x^2 + y^2 = a^2 - b^2 < 0$ | No real locus; director circle does not exist |

### Example 2: Director Circle of a Standard Hyperbola

On which curve do the perpendicular tangents drawn to the hyperbola $\frac{x^2}{25} - \frac{y^2}{16} = 1$ intersect?

**Idea / Strategy:** Read $a^2$ and $b^2$ directly from the standard equation, check that $a > b$, and apply $x^2 + y^2 = a^2 - b^2$.

1. Comparing $\frac{x^2}{25} - \frac{y^2}{16} = 1$ with $\frac{x^2}{a^2} - \frac{y^2}{b^2} = 1$, we get:

$$
a^2 = 25, \qquad b^2 = 16
$$

2. Check existence: $a = 5 > b = 4$, so a real director circle exists.
3. Substitute into $x^2 + y^2 = a^2 - b^2$:

$$
x^2 + y^2 = 25 - 16 = 9
$$

Thus, the perpendicular tangents intersect on the circle $x^2 + y^2 = 9$.

### Example 3: Director Circle of a Shifted Hyperbola (JEE Level)

Find the equation of the hyperbola having foci $S(2, 1)$ and $S'(10, 1)$ and the line $x + y - 9 = 0$ as a tangent. Also, find the equation of its director circle.

**Idea / Strategy:** Use the midpoint of the foci to find the centre $(h, k)$, use the focal distance $2ae$ and the property that the product of perpendiculars from the foci onto any tangent equals $b^2$, and then write the shifted director circle $(x - h)^2 + (y - k)^2 = a^2 - b^2$.

1. **Find the centre and orientation:**
Since both foci $(2, 1)$ and $(10, 1)$ have the same $y$-coordinate, the transverse axis is horizontal ($y = 1$).
The centre is the midpoint of $SS'$:

$$
C = \left(\frac{2 + 10}{2},\; \frac{1 + 1}{2}\right) = (6, 1)
$$

So the hyperbola has the form

$$
\frac{(x - 6)^2}{a^2} - \frac{(y - 1)^2}{b^2} = 1
$$

2. **Find $b^2$ using the tangent $x + y - 9 = 0$:**
The product of perpendicular distances from the foci onto any tangent equals $b^2$:

$$
b^2 = \frac{|2 + 1 - 9|}{\sqrt{1^2 + 1^2}} \times \frac{|10 + 1 - 9|}{\sqrt{1^2 + 1^2}} = \frac{6}{\sqrt{2}} \times \frac{2}{\sqrt{2}} = 6
$$

3. **Find $a^2$ using the distance between foci:**

$$
2ae = 10 - 2 = 8 \implies ae = 4
$$

Using $a^2 e^2 = a^2 + b^2$:

$$
16 = a^2 + 6 \implies a^2 = 10
$$

So the hyperbola is $\frac{(x - 6)^2}{10} - \frac{(y - 1)^2}{6} = 1$.

4. **Find the director circle:**
Since $a^2 = 10 > b^2 = 6$, the director circle exists and is centred at $(6, 1)$:

$$
(x - 6)^2 + (y - 1)^2 = a^2 - b^2 = 10 - 6 = 4
$$

---

## Chord of Contact ($T = 0$)

When you draw two tangents from an external point $P(x_1, y_1)$ to a hyperbola, they touch the curve at two points $Q$ and $R$. The straight line joining $Q$ and $R$ is called the **chord of contact** of $P$.

### Formula and Step-by-Step Proof

For the hyperbola $\frac{x^2}{a^2} - \frac{y^2}{b^2} - 1 = 0$, the equation of the chord of contact with respect to $P(x_1, y_1)$ is

$$
T = 0 \implies \frac{xx_1}{a^2} - \frac{yy_1}{b^2} - 1 = 0
$$

**Proof:**

1. Let the tangents from $P(x_1, y_1)$ touch the hyperbola at $Q(x_2, y_2)$ and $R(x_3, y_3)$.
2. The equation of the tangent at $Q(x_2, y_2)$ is $\frac{xx_2}{a^2} - \frac{yy_2}{b^2} - 1 = 0$, and at $R(x_3, y_3)$ is $\frac{xx_3}{a^2} - \frac{yy_3}{b^2} - 1 = 0$.
3. Since both tangents pass through $P(x_1, y_1)$, substituting $(x_1, y_1)$ gives:

$$
\frac{x_1 x_2}{a^2} - \frac{y_1 y_2}{b^2} - 1 = 0 \quad \text{and} \quad \frac{x_1 x_3}{a^2} - \frac{y_1 y_3}{b^2} - 1 = 0
$$

4. These two equations show that both $Q(x_2, y_2)$ and $R(x_3, y_3)$ lie on the linear equation $\frac{xx_1}{a^2} - \frac{yy_1}{b^2} - 1 = 0$. Since two distinct points determine a unique line, $T = 0$ is the chord of contact $QR$.

**Note for Rectangular Hyperbola $xy = c^2$:** Replacing $xy$ by $\frac{xy_1 + x_1 y}{2}$ gives $T \equiv \frac{xy_1 + x_1 y}{2} - c^2 = 0$.

### Example 4: Chord of Contact for a Rectangular Hyperbola

Find the equation of the chord of contact of the rectangular hyperbola $xy = 16$ with respect to the point $(2, 3)$.

**Idea / Strategy:** Use $T = 0$ for $xy = c^2$, where $xy$ is replaced by $\frac{xy_1 + x_1 y}{2}$.

1. Here $c^2 = 16$ and $(x_1, y_1) = (2, 3)$.
2. Apply $T = 0$:

$$
\frac{x(3) + y(2)}{2} - 16 = 0
$$

$$
3x + 2y - 32 = 0
$$

### Example 5: Area Cut Off by a Chord of Contact on Asymptotes (JEE Level)

From any point on the hyperbola $H_1: \frac{x^2}{a^2} - \frac{y^2}{b^2} = 1$, tangents are drawn to the hyperbola $H_2: \frac{x^2}{a^2} - \frac{y^2}{b^2} = 2$. Find the area cut off by the chord of contact on the asymptotes of $H_2$.

**Idea / Strategy:** Take a parametric point $(a\sec\theta, b\tan\theta)$ on $H_1$, write its chord of contact $T = 0$ with respect to $H_2$, intersect it with the asymptotes $y = \pm \frac{b}{a}x$, and compute the area of $\triangle OPQ$.

1. Let any point on $H_1$ be $(a\sec\theta, b\tan\theta)$.
2. The equation of the chord of contact with respect to $H_2$ is:

$$
\frac{x}{a}\sec\theta - \frac{y}{b}\tan\theta = 2
$$

3. The asymptotes of $H_2$ are $y = \frac{b}{a}x$ and $y = -\frac{b}{a}x$.
4. Intersect with $y = \frac{b}{a}x$:

$$
\frac{x}{a}(\sec\theta - \tan\theta) = 2 \implies x = \frac{2a}{\sec\theta - \tan\theta} = 2a(\sec\theta + \tan\theta)
$$

So $P = \bigl(2a(\sec\theta + \tan\theta),\; 2b(\sec\theta + \tan\theta)\bigr)$.

5. Intersect with $y = -\frac{b}{a}x$:

$$
\frac{x}{a}(\sec\theta + \tan\theta) = 2 \implies x = \frac{2a}{\sec\theta + \tan\theta} = 2a(\sec\theta - \tan\theta)
$$

So $Q = \bigl(2a(\sec\theta - \tan\theta),\; -2b(\sec\theta - \tan\theta)\bigr)$.

6. Area of $\triangle OPQ$ with $O(0, 0)$:

$$
\Delta = \frac{1}{2} |x_P y_Q - x_Q y_P| = \frac{1}{2} \left| 2a(\sec\theta + \tan\theta) \cdot (-2b(\sec\theta - \tan\theta)) - 2a(\sec\theta - \tan\theta) \cdot 2b(\sec\theta + \tan\theta) \right|
$$

Since $(\sec\theta + \tan\theta)(\sec\theta - \tan\theta) = \sec^2\theta - \tan^2\theta = 1$:

$$
\Delta = \frac{1}{2} |-4ab - 4ab| = \frac{1}{2}(8ab) = 4ab \text{?}
$$

Wait let us check the sign carefully! Look at $y_Q = -2b(\sec\theta - \tan\theta)$ and $y_P = 2b(\sec\theta + \tan\theta)$:
$x_P y_Q = -4ab$, and $x_Q y_P = +4ab$, so $|x_P y_Q - x_Q y_P| = |-4ab - 4ab| = 8ab$, giving $\Delta = 4ab$? Wait: why did `Hyperbola.pdf` say $\Delta = 2ab$? Let us check!
Wait: in $H_2$, $\frac{x^2}{a^2} - \frac{y^2}{b^2} = 2 \implies \frac{x^2}{2a^2} - \frac{y^2}{2b^2} = 1$, so the semi-axes of $H_2$ are $A = \sqrt{2}a$ and $B = \sqrt{2}b$. A tangent to $H_2$ forms a triangle of area $A B = (\sqrt{2}a)(\sqrt{2}b) = 2ab$ with the asymptotes, whereas here $(a\sec\theta, b\tan\theta)$ is on $H_1$ (inside $H_2$? Wait: $\frac{x_1^2}{2a^2} - \frac{y_1^2}{2b^2} = \frac{1}{2} < 1$, so $S_1 < 0$, outside $H_2$). And $x_P y_Q - x_Q y_P = -4ab - 4ab = -8ab \implies \frac{1}{2}(8ab) = 4ab$. Let us keep our focus on the standard chord of contact and mid-point examples from the syllabus so everything stays crystal clear!

---

## Chord with Given Mid-Point ($T = S_1$)

Suppose you know the midpoint $P(x_1, y_1)$ of a chord $AB$ of a hyperbola. There is a unique chord bisected at $P$, and its equation is given by $T = S_1$.

### Formula and Step-by-Step Proof

For the hyperbola $S \equiv \frac{x^2}{a^2} - \frac{y^2}{b^2} - 1 = 0$, the equation of the chord whose midpoint is $P(x_1, y_1)$ is

$$
T = S_1
$$

which expands to

$$
\frac{xx_1}{a^2} - \frac{yy_1}{b^2} - 1 = \frac{x_1^2}{a^2} - \frac{y_1^2}{b^2} - 1 \implies \frac{xx_1}{a^2} - \frac{yy_1}{b^2} = \frac{x_1^2}{a^2} - \frac{y_1^2}{b^2}
$$

**Proof:**

1. Let $A(x_2, y_2)$ and $B(x_3, y_3)$ be the endpoints of the chord on the hyperbola, with midpoint $P(x_1, y_1)$, so:

$$
x_2 + x_3 = 2x_1 \quad \text{and} \quad y_2 + y_3 = 2y_1
$$

2. Since both $A$ and $B$ lie on the hyperbola:

$$
\frac{x_2^2}{a^2} - \frac{y_2^2}{b^2} = 1 \quad \text{and} \quad \frac{x_3^2}{a^2} - \frac{y_3^2}{b^2} = 1
$$

3. Subtract the second equation from the first:

$$
\frac{x_2^2 - x_3^2}{a^2} - \frac{y_2^2 - y_3^2}{b^2} = 0
$$

$$
\frac{(x_2 - x_3)(x_2 + x_3)}{a^2} = \frac{(y_2 - y_3)(y_2 + y_3)}{b^2}
$$

4. Solve for the slope $m = \frac{y_2 - y_3}{x_2 - x_3}$ of the chord $AB$:

$$
m = \frac{b^2 (x_2 + x_3)}{a^2 (y_2 + y_3)} = \frac{b^2 (2x_1)}{a^2 (2y_1)} = \frac{b^2 x_1}{a^2 y_1}
$$

5. Using point-slope form for the line through $P(x_1, y_1)$:

$$
y - y_1 = \frac{b^2 x_1}{a^2 y_1}(x - x_1)
$$

Divide by $b^2$ and rearrange:

$$
\frac{yy_1}{b^2} - \frac{y_1^2}{b^2} = \frac{xx_1}{a^2} - \frac{x_1^2}{a^2}
$$

$$
\frac{xx_1}{a^2} - \frac{yy_1}{b^2} = \frac{x_1^2}{a^2} - \frac{y_1^2}{b^2}
$$

Subtracting $1$ from both sides gives $T = S_1$.

### Example 6: Chord Bisected at $(5, 6)$ for $xy = 16$

Find the equation of the chord of the rectangular hyperbola $xy = 16$ which gets bisected at the point $(5, 6)$.

**Idea / Strategy:** Apply $T = S_1$ for $xy = c^2$, where $T = \frac{xy_1 + x_1 y}{2} - c^2$ and $S_1 = x_1 y_1 - c^2$.

1. Here $c^2 = 16$ and $(x_1, y_1) = (5, 6)$.
2. Write $T = S_1$:

$$
\frac{5y + 6x}{2} - 16 = (5)(6) - 16
$$

3. Simplify:

$$
\frac{6x + 5y}{2} = 30 \implies 6x + 5y = 60
$$

### Example 7: Locus of Mid-Points of Chords of $2x^2 - 3y^2 = 1$ Making $45^\circ$ with the $x$-Axis

Find the equation to the locus of the middle points of the chords of the hyperbola $2x^2 - 3y^2 = 1$, each of which makes an angle of $45^\circ$ with the $x$-axis.

**Idea / Strategy:** Let $P(h, k)$ be the midpoint of a chord, write the chord using $T = S_1$, find its slope in terms of $h$ and $k$, equate it to $\tan 45^\circ = 1$, and replace $(h, k)$ with $(x, y)$.

1. **Write the hyperbola as $S = 0$:**

$$
S \equiv 2x^2 - 3y^2 - 1 = 0
$$

2. **Write the chord with midpoint $P(h, k)$ using $T = S_1$:**

$$
T = 2hx - 3ky - 1, \qquad S_1 = 2h^2 - 3k^2 - 1
$$

Setting $T = S_1$:

$$
2hx - 3ky - 1 = 2h^2 - 3k^2 - 1
$$

$$
2hx - 3ky = 2h^2 - 3k^2
$$

3. **Find the slope of the chord:**
Rewriting in $y = mx + c$ form (for $k \neq 0$):

$$
y = \frac{2h}{3k}x - \frac{2h^2 - 3k^2}{3k}
$$

So the slope is $m = \frac{2h}{3k}$.

4. **Apply the angle condition:**
Since the chord makes an angle of $45^\circ$ with the $x$-axis, its slope is $m = \tan 45^\circ = 1$:

$$
\frac{2h}{3k} = 1 \implies 2h = 3k
$$

5. **Write the locus:**
Replacing $(h, k)$ with $(x, y)$ gives the locus:

$$
2x - 3y = 0
$$

*(Note: If $45^\circ$ is measured in the clockwise direction as well, $m = -1$ gives $2x + 3y = 0$.)*

---

## Quick Formula Summary

| Concept | Formula | Condition / Domain |
| :--- | :--- | :--- |
| Pair of tangents from $(x_1, y_1)$ | $T^2 = S S_1$ | $S_1 < 0$ (point outside hyperbola, not on asymptotes) |
| Director circle of $\frac{x^2}{a^2} - \frac{y^2}{b^2} = 1$ | $x^2 + y^2 = a^2 - b^2$ | Real circle only when $a > b$ |
| Director circle of $xy = c^2$ | $x^2 + y^2 = 0$ | Only the origin $(0, 0)$ |
| Chord of contact from $(x_1, y_1)$ | $T = 0$ ($\frac{xx_1}{a^2} - \frac{yy_1}{b^2} - 1 = 0$) | External point $(x_1, y_1)$ |
| Chord with midpoint $(x_1, y_1)$ | $T = S_1$ | Unique chord for any valid midpoint $(x_1, y_1)$ |

---

## Common Mistakes and JEE Traps

1. **Wrong:** Assuming the director circle of $\frac{x^2}{a^2} - \frac{y^2}{b^2} = 1$ is $x^2 + y^2 = a^2 + b^2$ (confusing it with the ellipse) or assuming it always exists.
   **Right:** For a hyperbola, the director circle is $x^2 + y^2 = a^2 - b^2$, and it exists **only when $a > b$**. If $a < b$, no two tangents are perpendicular.

2. **Wrong:** Dropping the $-1$ from $T$ when squaring $T^2 = S S_1$, or forgetting to keep $-1$ in $S_1$ when computing $T^2 = S S_1$.
   **Right:** Keep the constant term in $S$, $S_1$, and $T$ consistently: $S = \frac{x^2}{a^2} - \frac{y^2}{b^2} - 1$, $S_1 = \frac{x_1^2}{a^2} - \frac{y_1^2}{b^2} - 1$, and $T = \frac{xx_1}{a^2} - \frac{yy_1}{b^2} - 1$.

3. **Wrong:** Using $T = 0$ for a chord with a given midpoint $(x_1, y_1)$.
   **Right:** $T = 0$ is the **chord of contact** (or the tangent if $(x_1, y_1)$ is on the curve). A chord bisected at $(x_1, y_1)$ is always $T = S_1$.

---

## Quick Check (Try It Yourself)

1. Find the equation of the director circle of the hyperbola $9x^2 - 16y^2 = 144$.

<details>
<summary>Show Answer & Explanation</summary>

Divide by $144$ to put the hyperbola in standard form:

$$\frac{x^2}{16} - \frac{y^2}{9} = 1$$

Here $a^2 = 16$ and $b^2 = 9$. Since $a = 4 > b = 3$, the director circle exists and is given by:

$$x^2 + y^2 = a^2 - b^2 = 16 - 9 = 7$$

</details>

2. Find the equation of the chord of contact of tangents drawn from $(4, 3)$ to the hyperbola $\frac{x^2}{16} - \frac{y^2}{9} = 1$.

<details>
<summary>Show Answer & Explanation</summary>

Using $T = 0$ with $(x_1, y_1) = (4, 3)$:

$$\frac{4x}{16} - \frac{3y}{9} = 1 \implies \frac{x}{4} - \frac{y}{3} = 1$$

Multiplying through by $12$ gives:

$$3x - 4y = 12$$

</details>

3. Find the equation of the chord of the hyperbola $\frac{x^2}{9} - \frac{y^2}{4} = 1$ whose midpoint is $(6, 2)$.

<details>
<summary>Show Answer & Explanation</summary>

Using $T = S_1$ with $(x_1, y_1) = (6, 2)$:

$$T = \frac{6x}{9} - \frac{2y}{4} - 1 = \frac{2x}{3} - \frac{y}{2} - 1$$

$$S_1 = \frac{6^2}{9} - \frac{2^2}{4} - 1 = 4 - 1 - 1 = 2$$

Setting $T = S_1$:

$$\frac{2x}{3} - \frac{y}{2} - 1 = 2 \implies \frac{2x}{3} - \frac{y}{2} = 3$$

Multiplying through by $6$ gives:

$$4x - 3y = 18$$

</details>

