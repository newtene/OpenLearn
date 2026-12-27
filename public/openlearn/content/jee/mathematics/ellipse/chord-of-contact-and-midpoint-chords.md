# Chord of Contact, Midpoint Chords, and Focal Chord Properties

## Introduction

When you study an ellipse, individual tangents and points only tell part of the story. In JEE Main and Advanced, some of the highest-yield questions connect **lines and points through symmetry and tangency**:

- Stand at an external point $P(x_1, y_1)$ and draw two tangents to an ellipse. The line joining the two points of tangency $A$ and $B$ is the **chord of contact**.
- Pick a point $P(x_1, y_1)$ inside an ellipse and ask: which chord has $P$ as its exact **midpoint**?
- Pass a chord through a focus $F_1$ of the ellipse, splitting it into two segments $AF_1$ and $BF_1$. No matter how you tilt that chord, the **harmonic mean** of those two segments stays locked to a single constant: the semi-latus rectum $\frac{b^2}{a}$.

### Why It Matters

These three ideas turn messy two-point intersection algebra into **one-line equations** ($T = 0$ and $T = S_1$) and **invariant ratios**. Instead of solving a quadratic equation to find the endpoints $A$ and $B$ of a chord, you can write the chord's equation immediately, find the pole of a given line, or determine loci of midpoints in a few lines.

### Prerequisites

Before diving in, make sure you are comfortable with the standard ellipse:

$$
\frac{x^2}{a^2} + \frac{y^2}{b^2} = 1 \quad (a > b)
$$

with foci $F_1(ae, 0)$ and $F_2(-ae, 0)$, eccentricity $b^2 = a^2(1 - e^2)$, directrices $x = \pm \frac{a}{e}$, semi-latus rectum $\frac{b^2}{a}$, and the standard shorthand notations for $S$, $S_1$, and $T$:

$$
S \equiv \frac{x^2}{a^2} + \frac{y^2}{b^2} - 1, \qquad S_1 \equiv \frac{x_1^2}{a^2} + \frac{y_1^2}{b^2} - 1, \qquad T \equiv \frac{xx_1}{a^2} + \frac{yy_1}{b^2} - 1
$$

Recall also the position-of-point test: $P(x_1, y_1)$ lies **outside** the ellipse if $S_1 > 0$, **on** the ellipse if $S_1 = 0$, and **inside** the ellipse if $S_1 < 0$.

---

## 1. Chord of Contact ($T = 0$)

![Diagram showing an ellipse, an external pole point, two tangent lines touching the ellipse, and the chord of contact joining the points of tangency.](assets/ellipse-pole-polar.webp)
*Figure: Geometric relationship between an external pole, the pair of tangents to the ellipse, and the resulting chord of contact.*

### Intuition and Formula

If you stand at a point $P(x_1, y_1)$ outside the ellipse $\frac{x^2}{a^2} + \frac{y^2}{b^2} = 1$, you can draw two tangents $PA$ and $PB$ touching the ellipse at $A$ and $B$. The straight line segment $AB$ joining the two points of tangency is called the **chord of contact** of $P(x_1, y_1)$ with respect to the ellipse.

Its equation is:

$$
T = 0 \quad \text{at } (x_1, y_1), \quad \text{i.e.,} \quad \frac{xx_1}{a^2} + \frac{yy_1}{b^2} = 1
$$

### Step-by-Step Proof

Let the two points of contact on the ellipse be $A(x', y')$ and $B(x'', y'')$.

1. The tangent to the ellipse $\frac{x^2}{a^2} + \frac{y^2}{b^2} = 1$ at $A(x', y')$ is:

$$
\frac{xx'}{a^2} + \frac{yy'}{b^2} = 1
$$

2. Similarly, the tangent at $B(x'', y'')$ is:

$$
\frac{xx''}{a^2} + \frac{yy''}{b^2} = 1
$$

3. Both tangents pass through $P(x_1, y_1)$, so substituting $(x, y) = (x_1, y_1)$ into both equations gives:

$$
\frac{x_1 x'}{a^2} + \frac{y_1 y'}{b^2} = 1 \quad \text{and} \quad \frac{x_1 x''}{a^2} + \frac{y_1 y''}{b^2} = 1
$$

4. Notice that both $A(x', y')$ and $B(x'', y'')$ satisfy the single linear equation:

$$
\frac{x x_1}{a^2} + \frac{y y_1}{b^2} = 1
$$

Since two distinct points $A$ and $B$ uniquely determine a straight line, this linear equation must be the equation of line $AB$. Thus, the chord of contact is $T = 0$.

### Special Property: Chord of Contact from a Point on the Directrix

If $P(x_1, y_1)$ lies on a directrix of the ellipse, say $x = \frac{a}{e}$ (so $x_1 = \frac{a}{e}$), then its chord of contact is:

$$
\frac{x \left(\frac{a}{e}\right)}{a^2} + \frac{yy_1}{b^2} = 1 \implies \frac{x}{ae} + \frac{yy_1}{b^2} = 1
$$

Substituting the corresponding focus $(ae, 0)$ gives $\frac{ae}{ae} + 0 = 1$, which is identically true. Therefore, **the chord of contact with respect to any point on a directrix passes through the corresponding focus**.

### Example 1: Finding the Chord of Contact from an External Point (Easy)

Tangents are drawn from the point $(-2, 2)$ to the ellipse $x^2 + 2y^2 = 6$. Find the equation of the chord of contact.

**Idea / Strategy:** First verify that $P(-2, 2)$ lies outside the ellipse ($S_1 > 0$) so that two real tangents exist, then write $T = 0$ directly by replacing $x^2 \to xx_1$ and $y^2 \to yy_1$.

1. Rewrite the ellipse in standard form $S = 0$:

$$
S \equiv x^2 + 2y^2 - 6 = 0
$$

2. Check the position of $P(-2, 2)$:

$$
S_1 = (-2)^2 + 2(2)^2 - 6 = 4 + 8 - 6 = 6 > 0
$$

Since $S_1 > 0$, $P(-2, 2)$ lies outside the ellipse, so two real tangents can be drawn.

3. Apply the chord of contact formula $T = 0$ with $(x_1, y_1) = (-2, 2)$:

$$
x(-2) + 2y(2) - 6 = 0
$$

4. Simplify the linear equation:

$$
-2x + 4y - 6 = 0 \implies x - 2y + 3 = 0
$$

The equation of the chord of contact is $x - 2y + 3 = 0$.

### Example 2: Finding the Pole of a Given Chord (Medium)

If the line $x + 2y = 4$ intersects the ellipse $\frac{x^2}{25} + \frac{y^2}{16} = 1$ at $P$ and $Q$, find the point of intersection of the tangents at $P$ and $Q$.

**Idea / Strategy:** Let the intersection of the tangents at $P$ and $Q$ be $R(h, k)$. Then $PQ$ is the chord of contact of $R(h, k)$ with respect to the ellipse. Write $T = 0$ for $R(h, k)$ and compare coefficients with the given line $x + 2y = 4$.

1. Let $R(h, k)$ be the point of intersection of the tangents at $P$ and $Q$. The chord of contact $PQ$ of $R(h, k)$ with respect to $\frac{x^2}{25} + \frac{y^2}{16} = 1$ is:

$$
\frac{hx}{25} + \frac{ky}{16} = 1
$$

2. Rewrite the given equation of $PQ$ in the same constant-term form ($= 1$):

$$
x + 2y = 4 \implies \frac{x}{4} + \frac{y}{2} = 1
$$

3. Since both equations represent the same line $PQ$, compare the coefficients of $x$ and $y$:

$$
\frac{h}{25} = \frac{1}{4} \implies h = \frac{25}{4}
$$

$$
\frac{k}{16} = \frac{1}{2} \implies k = 8
$$

4. Domain check: verify that $R\left(\frac{25}{4}, 8\right)$ lies outside the ellipse:

$$
S_1 = \frac{(25/4)^2}{25} + \frac{8^2}{16} - 1 = \frac{25}{16} + 4 - 1 = \frac{73}{16} > 0
$$

Since $S_1 > 0$, $R$ is indeed an external point. The tangents at $P$ and $Q$ intersect at $\left(\frac{25}{4}, 8\right)$.

### Example 3: Chord of Contact from a Point on the Directrix (JEE Level)

A point $P$ moves on the directrix $x = \frac{a}{e}$ of the ellipse $\frac{x^2}{a^2} + \frac{y^2}{b^2} = 1$ ($a > b$). Tangents from $P$ touch the ellipse at $A$ and $B$. Show algebraically that the chord $AB$ always passes through a fixed point, and find its coordinates.

**Idea / Strategy:** Parameterize $P$ on the directrix as $\left(\frac{a}{e}, t\right)$ where $t \in \mathbb{R}$, write its chord of contact $T = 0$, and look for a point $(x, y)$ that satisfies the equation for all $t$.

1. Since $P$ lies on $x = \frac{a}{e}$, let $P \equiv \left(\frac{a}{e}, t\right)$. Note that for any real $t$, $S_1 = \frac{(a/e)^2}{a^2} + \frac{t^2}{b^2} - 1 = \frac{1}{e^2} - 1 + \frac{t^2}{b^2} > 0$ because $0 < e < 1$. Thus $P$ is always outside the ellipse.

2. Write the chord of contact $AB$ using $T = 0$ at $\left(\frac{a}{e}, t\right)$:

$$
\frac{x\left(\frac{a}{e}\right)}{a^2} + \frac{yt}{b^2} - 1 = 0 \implies \left(\frac{x}{ae} - 1\right) + t\left(\frac{y}{b^2}\right) = 0
$$

3. For this line to pass through a fixed point independent of $t$, both the constant part and the coefficient of $t$ must vanish simultaneously:

$$
\frac{x}{ae} - 1 = 0 \implies x = ae
$$

$$
\frac{y}{b^2} = 0 \implies y = 0
$$

Thus, the chord of contact $AB$ always passes through the corresponding focus $F_1(ae, 0)$.

---

## 2. Equation of a Chord Bisected at $(x_1, y_1)$ ($T = S_1$)

### Intuition and Formula

Suppose a point $P(x_1, y_1)$ lies **inside** the ellipse $\frac{x^2}{a^2} + \frac{y^2}{b^2} = 1$. Out of all the chords you could draw through $P$, there is a unique chord $AB$ whose exact midpoint is $P(x_1, y_1)$ (unless $P$ is the centre $(0, 0)$, in which case every diameter is bisected at $(0, 0)$).

The equation of the chord whose midpoint is $(x_1, y_1)$ is:

$$
T = S_1
$$

Explicitly, for $\frac{x^2}{a^2} + \frac{y^2}{b^2} = 1$:

$$
\frac{xx_1}{a^2} + \frac{yy_1}{b^2} - 1 = \frac{x_1^2}{a^2} + \frac{y_1^2}{b^2} - 1
$$

which simplifies to:

$$
\frac{xx_1}{a^2} + \frac{yy_1}{b^2} = \frac{x_1^2}{a^2} + \frac{y_1^2}{b^2}
$$

### Step-by-Step Proof

1. Let $A(x', y')$ and $B(x'', y'')$ be the endpoints of the chord on the ellipse, so:

$$
\frac{(x')^2}{a^2} + \frac{(y')^2}{b^2} = 1 \quad \text{and} \quad \frac{(x'')^2}{a^2} + \frac{(y'')^2}{b^2} = 1
$$

2. Subtract the second equation from the first:

$$
\frac{(x')^2 - (x'')^2}{a^2} + \frac{(y')^2 - (y'')^2}{b^2} = 0
$$

$$
\frac{(x' - x'')(x' + x'')}{a^2} + \frac{(y' - y'')(y' + y'')}{b^2} = 0
$$

3. Since $P(x_1, y_1)$ is the midpoint of $AB$, we have $x' + x'' = 2x_1$ and $y' + y'' = 2y_1$. Substitute these into the equation:

$$
\frac{2x_1(x' - x'')}{a^2} + \frac{2y_1(y' - y'')}{b^2} = 0
$$

4. Assuming $x' \neq x''$ and $y_1 \neq 0$, the slope $m$ of chord $AB$ is:

$$
m = \frac{y' - y''}{x' - x''} = -\frac{b^2 x_1}{a^2 y_1}
$$

5. Using point-slope form for the line passing through $P(x_1, y_1)$:

$$
y - y_1 = -\frac{b^2 x_1}{a^2 y_1}(x - x_1)
$$

6. Divide through by $b^2$ and rearrange:

$$
\frac{y_1(y - y_1)}{b^2} = -\frac{x_1(x - x_1)}{a^2} \implies \frac{xx_1}{a^2} + \frac{yy_1}{b^2} = \frac{x_1^2}{a^2} + \frac{y_1^2}{b^2}
$$

Subtracting $1$ from both sides yields $T = S_1$. (If $y_1 = 0$ and $x_1 \neq 0$, the chord is vertical: $x = x_1$, which also satisfies $\frac{xx_1}{a^2} = \frac{x_1^2}{a^2}$, i.e., $T = S_1$.)

**Domain Check:** For a real chord of the ellipse to actually exist with midpoint $(x_1, y_1)$, the point $(x_1, y_1)$ must lie **strictly inside** the ellipse, meaning $S_1 < 0$. If $S_1 \ge 0$, the algebraic line $T = S_1$ can still be written, but it will either be a tangent ($S_1 = 0$) or miss the ellipse completely ($S_1 > 0$).

### Example 4: Finding a Chord with a Given Midpoint (Easy)

Find the equation of the chord of the ellipse $4x^2 + 5y^2 = 20$ whose mid-point is $(2, -1)$.

**Idea / Strategy:** Apply $T = S_1$ directly with $(x_1, y_1) = (2, -1)$ on $S \equiv 4x^2 + 5y^2 - 20 = 0$, and then check $S_1$ to see whether the chord intersects the ellipse in real points.

1. Write $S$, $T$, and $S_1$ for $4x^2 + 5y^2 = 20$ at $(x_1, y_1) = (2, -1)$:

$$
T = 4x(2) + 5y(-1) - 20 = 8x - 5y - 20
$$

$$
S_1 = 4(2)^2 + 5(-1)^2 - 20 = 16 + 5 - 20 = 1
$$

2. Set $T = S_1$:

$$
8x - 5y - 20 = 1 \implies 8x - 5y = 21
$$

3. **Edge-case / Domain Check:** Notice that $S_1 = 1 > 0$, so $(2, -1)$ actually lies *outside* the ellipse $4x^2 + 5y^2 = 20$. Substituting $y = \frac{8x - 21}{5}$ into $4x^2 + 5y^2 = 20$ gives $84x^2 - 336x + 341 = 0$, whose discriminant is $336^2 - 4(84)(341) = -1680 < 0$. Thus, while $T = S_1$ gives the algebraic line $8x - 5y = 21$, no real chord of this ellipse is bisected at $(2, -1)$. Always check $S_1 < 0$ in JEE problems that ask whether such a chord exists!

### Example 5: Locus of Midpoints of Focal Chords (Medium / Classic JEE)

Find the locus of the mid-point of focal chords of the ellipse $\frac{x^2}{a^2} + \frac{y^2}{b^2} = 1$.

**Idea / Strategy:** Let $P(h, k)$ be the midpoint of a focal chord. Write the chord's equation using $T = S_1$, then impose the condition that this chord passes through a focus, either $(ae, 0)$ or $(-ae, 0)$.

1. Let $P(h, k)$ be the midpoint of a focal chord. By $T = S_1$, the equation of this chord is:

$$
\frac{xh}{a^2} + \frac{yk}{b^2} - 1 = \frac{h^2}{a^2} + \frac{k^2}{b^2} - 1
$$

2. Cancel $-1$ from both sides:

$$
\frac{xh}{a^2} + \frac{yk}{b^2} = \frac{h^2}{a^2} + \frac{k^2}{b^2}
$$

3. Since it is a focal chord, it passes through one of the two foci: $(ae, 0)$ or $(-ae, 0)$.

- **Case 1:** The chord passes through $(ae, 0)$. Substitute $x = ae$ and $y = 0$:

$$
\frac{(ae)h}{a^2} + 0 = \frac{h^2}{a^2} + \frac{k^2}{b^2} \implies \frac{eh}{a} = \frac{h^2}{a^2} + \frac{k^2}{b^2}
$$

Replacing $(h, k)$ with $(x, y)$, the locus is:

$$
\frac{x^2}{a^2} + \frac{y^2}{b^2} = \frac{ex}{a}
$$

- **Case 2:** The chord passes through $(-ae, 0)$. Substitute $x = -ae$ and $y = 0$:

$$
-\frac{eh}{a} = \frac{h^2}{a^2} + \frac{k^2}{b^2}
$$

Replacing $(h, k)$ with $(x, y)$, the locus is:

$$
\frac{x^2}{a^2} + \frac{y^2}{b^2} = -\frac{ex}{a}
$$

Notice that both loci are ellipses passing through the centre $(0, 0)$ and the corresponding focus $(\pm ae, 0)$, with the same eccentricity $e$ as the original ellipse.

### Example 6: Midpoint of a Chord on a Given Line (JEE Level)

Find the midpoint of the chord of the ellipse $\frac{x^2}{16} + \frac{y^2}{9} = 1$ cut off by the line $3x + 4y = 12$.

**Idea / Strategy:** Let the midpoint be $(h, k)$. Write the equation of the chord bisected at $(h, k)$ using $T = S_1$, and compare its coefficients with the given line $3x + 4y = 12$.

1. Let $(h, k)$ be the midpoint of the chord. Using $T = S_1$:

$$
\frac{xh}{16} + \frac{yk}{9} = \frac{h^2}{16} + \frac{k^2}{9}
$$

2. Since this represents the same line as $3x + 4y = 12$, the ratios of corresponding coefficients must be equal:

$$
\frac{h/16}{3} = \frac{k/9}{4} = \frac{\frac{h^2}{16} + \frac{k^2}{9}}{12}
$$

3. From the first two ratios, express $h$ and $k$ in terms of a parameter $\lambda$:

$$
h = 48\lambda, \qquad k = 36\lambda
$$

4. Substitute $h = 48\lambda$ and $k = 36\lambda$ into the third ratio:

$$
\lambda = \frac{\frac{(48\lambda)^2}{16} + \frac{(36\lambda)^2}{9}}{12} = \frac{144\lambda^2 + 144\lambda^2}{12} = 24\lambda^2
$$

5. Since the line does not pass through the origin, $(h, k) \neq (0, 0)$, so $\lambda \neq 0$:

$$
1 = 24\lambda \implies \lambda = \frac{1}{24}
$$

6. Therefore:

$$
h = 48 \cdot \frac{1}{24} = 2, \qquad k = 36 \cdot \frac{1}{24} = \frac{3}{2}
$$

7. Domain check: $S_1 = \frac{2^2}{16} + \frac{(3/2)^2}{9} - 1 = \frac{1}{4} + \frac{1}{4} - 1 = -\frac{1}{2} < 0$, confirming that $\left(2, \frac{3}{2}\right)$ lies inside the ellipse. The midpoint is $\left(2, \frac{3}{2}\right)$.

---

## 3. Harmonic Mean Property of Focal Chord Segments

![Diagram of an ellipse illustrating the semi-major axis, focus, and semi-latus rectum.](assets/ellipse-latus-rectum.webp)
*Figure: The semi-latus rectum of an ellipse, which equals the harmonic mean of the segments of any focal chord.*

### Intuition and Formula

Let $AB$ be any focal chord of the ellipse $S \equiv \frac{x^2}{a^2} + \frac{y^2}{b^2} = 1$ ($a > b$) passing through the focus $F_1(ae, 0)$. The focus $F_1$ divides the chord into two segments of lengths $AF_1$ and $BF_1$.

**Theorem:** The harmonic mean of the segments $AF_1$ and $BF_1$ of any focal chord is equal to the **semi-latus rectum** $\frac{b^2}{a}$:

$$
\frac{2(AF_1)(BF_1)}{AF_1 + BF_1} = \frac{b^2}{a}
$$

Equivalently, in terms of reciprocals:

$$
\frac{1}{AF_1} + \frac{1}{BF_1} = \frac{2a}{b^2}
$$

Notice the special case when the focal chord is the latus rectum itself: $AF_1 = BF_1 = \frac{b^2}{a}$, so their harmonic mean is $\frac{b^2}{a}$. What makes this property remarkable is that **even when you tilt the focal chord**, one segment grows while the other shrinks in such a way that their harmonic mean remains $\frac{b^2}{a}$.

### Step-by-Step Proof

Let $A(a\cos\theta_1, b\sin\theta_1)$ and $B(a\cos\theta_2, b\sin\theta_2)$ be the endpoints of a focal chord passing through $F_1(ae, 0)$.

1. Using the focal distance formula from $F_1(ae, 0)$ (where $PF_1 = a - ex_1$):

$$
AF_1 = a - ae\cos\theta_1 = a(1 - e\cos\theta_1)
$$

$$
BF_1 = a - ae\cos\theta_2 = a(1 - e\cos\theta_2)
$$

2. Since $A$, $F_1(ae, 0)$, and $B$ are collinear, the eccentric angles $\theta_1$ and $\theta_2$ satisfy the focal chord relation:

$$
\tan\frac{\theta_1}{2}\tan\frac{\theta_2}{2} = \frac{e - 1}{e + 1}
$$

Let $t_1 = \tan\frac{\theta_1}{2}$ and $t_2 = \tan\frac{\theta_2}{2}$, so $t_1 t_2 = \frac{e - 1}{e + 1}$.

3. Express $\cos\theta_1$ using the half-angle identity $\cos\theta_1 = \frac{1 - t_1^2}{1 + t_1^2}$:

$$
1 - e\cos\theta_1 = 1 - e\left(\frac{1 - t_1^2}{1 + t_1^2}\right) = \frac{(1 - e) + (1 + e)t_1^2}{1 + t_1^2}
$$

4. Divide numerator and denominator by $(1 + e)$ and substitute $\frac{1 - e}{1 + e} = -t_1 t_2$:

$$
1 - e\cos\theta_1 = \frac{(1 + e)(-t_1 t_2 + t_1^2)}{1 + t_1^2} = \frac{(1 + e)t_1(t_1 - t_2)}{1 + t_1^2}
$$

5. By symmetry, for $\theta_2$:

$$
1 - e\cos\theta_2 = \frac{(1 + e)t_2(t_2 - t_1)}{1 + t_2^2}
$$

6. Now compute $\frac{1}{AF_1} + \frac{1}{BF_1}$:

$$
\frac{1}{AF_1} + \frac{1}{BF_1} = \frac{1}{a(1 + e)(t_1 - t_2)}\left(\frac{1 + t_1^2}{t_1} - \frac{1 + t_2^2}{t_2}\right)
$$

Simplify the bracketed expression:

$$
\frac{1 + t_1^2}{t_1} - \frac{1 + t_2^2}{t_2} = \frac{t_2 + t_1^2 t_2 - t_1 - t_1 t_2^2}{t_1 t_2} = \frac{(t_1 - t_2)(t_1 t_2 - 1)}{t_1 t_2}
$$

7. Cancel $(t_1 - t_2)$ (note $t_1 \neq t_2$ for a proper chord):

$$
\frac{1}{AF_1} + \frac{1}{BF_1} = \frac{t_1 t_2 - 1}{a(1 + e)t_1 t_2}
$$

8. Substitute $t_1 t_2 = \frac{e - 1}{e + 1}$:

$$
t_1 t_2 - 1 = \frac{e - 1}{e + 1} - 1 = \frac{-2}{e + 1}
$$

$$
(1 + e)t_1 t_2 = e - 1
$$

Therefore:

$$
\frac{1}{AF_1} + \frac{1}{BF_1} = \frac{-2 / (e + 1)}{a(e - 1)} = \frac{2}{a(1 - e^2)}
$$

9. Since $b^2 = a^2(1 - e^2)$, we have $1 - e^2 = \frac{b^2}{a^2}$, so:

$$
\frac{1}{AF_1} + \frac{1}{BF_1} = \frac{2}{a \cdot \frac{b^2}{a^2}} = \frac{2a}{b^2}
$$

Taking the harmonic mean gives:

$$
\frac{2(AF_1)(BF_1)}{AF_1 + BF_1} = \frac{b^2}{a}
$$

### Example 7: Finding the Other Segment of a Focal Chord (Easy)

For the ellipse $\frac{x^2}{25} + \frac{y^2}{16} = 1$, a focal chord $AB$ passes through focus $F_1$. If the segment $AF_1 = 2$, find the length of the other segment $BF_1$.

**Idea / Strategy:** Compute the semi-latus rectum $\frac{b^2}{a}$ and apply $\frac{1}{AF_1} + \frac{1}{BF_1} = \frac{2a}{b^2}$.

1. Identify $a$ and $b$ from $\frac{x^2}{25} + \frac{y^2}{16} = 1$:

$$a^2 = 25 \implies a = 5, \qquad b^2 = 16 \implies b = 4$$

2. Find the semi-latus rectum:

$$\frac{b^2}{a} = \frac{16}{5}$$

3. Use the harmonic mean property $\frac{1}{AF_1} + \frac{1}{BF_1} = \frac{2a}{b^2}$:

$$\frac{1}{2} + \frac{1}{BF_1} = \frac{2(5)}{16} = \frac{5}{8}$$

4. Solve for $BF_1$:

$$\frac{1}{BF_1} = \frac{5}{8} - \frac{1}{2} = \frac{1}{8} \implies BF_1 = 8$$

5. **Edge-case Check:** For any point on this ellipse, the focal distance lies between $a - ae$ and $a + ae$. Here $e = \sqrt{1 - \frac{16}{25}} = \frac{3}{5}$, so $ae = 3$. The valid range for focal distances is $[5 - 3, 5 + 3] = [1, 2]$. Both $AF_1 = 2$ and $BF_1 = 8$ lie on the boundary of this interval (in fact, this focal chord is the major axis itself!).

### Example 8: Minimum Length of a Focal Chord (JEE Level)

Prove that for any focal chord $AB$ of the ellipse $\frac{x^2}{a^2} + \frac{y^2}{b^2} = 1$ ($a > b$), the length of the chord is at least $\frac{2b^2}{a}$ (the length of the latus rectum).

**Idea / Strategy:** Express the total chord length as $AB = AF_1 + BF_1$ and apply the AM–HM inequality to the positive lengths $AF_1$ and $BF_1$.

1. For any two positive numbers $AF_1$ and $BF_1$, the Arithmetic Mean is always greater than or equal to the Harmonic Mean:

$$\frac{AF_1 + BF_1}{2} \ge \frac{2(AF_1)(BF_1)}{AF_1 + BF_1}$$

2. By the harmonic mean property of focal chord segments, the right-hand side equals $\frac{b^2}{a}$:

$$\frac{AF_1 + BF_1}{2} \ge \frac{b^2}{a}$$

3. Multiply both sides by $2$:

$$AB = AF_1 + BF_1 \ge \frac{2b^2}{a}$$

Equality holds if and only if $AF_1 = BF_1$, which occurs when the focal chord is perpendicular to the major axis that is, when $AB$ is the **latus rectum**.

---

## Quick Formula Summary

| Concept | Formula | Condition / Domain |
| :--- | :--- | :--- |
| **Standard Notation** | $S \equiv \frac{x^2}{a^2} + \frac{y^2}{b^2} - 1$, $T \equiv \frac{xx_1}{a^2} + \frac{yy_1}{b^2} - 1$, $S_1 \equiv \frac{x_1^2}{a^2} + \frac{y_1^2}{b^2} - 1$ | Standard ellipse with $a > b$ |
| **Chord of Contact** | $T = 0$, i.e., $\frac{xx_1}{a^2} + \frac{yy_1}{b^2} = 1$ | $P(x_1, y_1)$ lies outside the ellipse ($S_1 > 0$) |
| **Chord of Contact from Directrix** | Passes through corresponding focus $(\pm ae, 0)$ | $P$ lies on directrix $x = \pm \frac{a}{e}$ |
| **Chord Bisected at $(x_1, y_1)$** | $T = S_1$, i.e., $\frac{xx_1}{a^2} + \frac{yy_1}{b^2} = \frac{x_1^2}{a^2} + \frac{y_1^2}{b^2}$ | Real chord exists iff $P(x_1, y_1)$ is inside ($S_1 < 0$) |
| **Locus of Midpoints of Focal Chords** | $\frac{x^2}{a^2} + \frac{y^2}{b^2} = \pm \frac{ex}{a}$ | Passes through $(0, 0)$ and $(\pm ae, 0)$ |
| **Harmonic Mean of Focal Chord Segments** | $\frac{2(AF_1)(BF_1)}{AF_1 + BF_1} = \frac{b^2}{a}$ or $\frac{1}{AF_1} + \frac{1}{BF_1} = \frac{2a}{b^2}$ | $AB$ is any focal chord through focus $F_1$ |

---

## Common Mistakes and JEE Traps

1. **Confusing $T = 0$ with $T = S_1$**
   - **Wrong:** Using $T = 0$ to find the chord bisected at $(x_1, y_1)$.
   - **Right:** Use $T = 0$ for a **tangent** (when $S_1 = 0$) or a **chord of contact** (when $S_1 > 0$). Use $T = S_1$ for a **chord with midpoint $(x_1, y_1)$** (when $S_1 < 0$).

2. **Forgetting to Check $S_1 < 0$ for Midpoint Chords**
   - **Wrong:** Assuming any point $(x_1, y_1)$ gives a real chord via $T = S_1$.
   - **Right:** Always check $S_1 < 0$ if a problem asks whether a real chord exists with midpoint $(x_1, y_1)$. If $S_1 > 0$, the line $T = S_1$ does not intersect the ellipse in real points.

3. **Misreading the Harmonic Mean vs. Semi-Latus Rectum**
   - **Wrong:** Writing $\frac{2(AF_1)(BF_1)}{AF_1 + BF_1} = \frac{2b^2}{a}$ (confusing latus rectum with semi-latus rectum).
   - **Right:** The harmonic mean of the two segments is the **semi-latus rectum** $\frac{b^2}{a}$, NOT the full latus rectum $\frac{2b^2}{a}$.

4. **Sign Errors When Comparing Lines to Find the Pole**
   - **Wrong:** Writing $T = 0$ as $\frac{hx}{a^2} + \frac{ky}{b^2} = 1$ and comparing directly with $Ax + By = C$ without dividing by $C$.
   - **Right:** Always normalize the given chord equation to $1$ on the right-hand side ($\frac{A}{C}x + \frac{B}{C}y = 1$) before equating $\frac{h}{a^2} = \frac{A}{C}$ and $\frac{k}{b^2} = \frac{B}{C}$.

---

## Quick Check (Try It Yourself)

### Question 1

Find the equation of the chord of contact of tangents drawn from $(3, 2)$ to the ellipse $\frac{x^2}{9} + \frac{y^2}{4} = 1$.

<details>
<summary>Show Answer & Explanation</summary>

First check that $(3, 2)$ lies outside the ellipse:

$$S_1 = \frac{3^2}{9} + \frac{2^2}{4} - 1 = 1 + 1 - 1 = 1 > 0$$

Using $T = 0$ at $(x_1, y_1) = (3, 2)$:

$$\frac{3x}{9} + \frac{2y}{4} = 1 \implies \frac{x}{3} + \frac{y}{2} = 1 \implies 2x + 3y = 6$$

</details>

### Question 2

Find the equation of the chord of the ellipse $\frac{x^2}{16} + \frac{y^2}{9} = 1$ whose midpoint is $(1, 1)$.

<details>
<summary>Show Answer & Explanation</summary>

Check that $(1, 1)$ lies inside the ellipse:

$$S_1 = \frac{1^2}{16} + \frac{1^2}{9} - 1 = \frac{25}{144} - 1 = -\frac{119}{144} < 0$$

Using $T = S_1$ at $(x_1, y_1) = (1, 1)$:

$$\frac{x(1)}{16} + \frac{y(1)}{9} = \frac{1}{16} + \frac{1}{9} = \frac{25}{144}$$

Multiply through by $144$:

$$9x + 16y = 25$$

</details>

### Question 3

A focal chord $AB$ of the ellipse $\frac{x^2}{16} + \frac{y^2}{12} = 1$ passes through focus $F_1$. If $AF_1 = 4$, find the length of $BF_1$.

<details>
<summary>Show Answer & Explanation</summary>

Here $a^2 = 16 \implies a = 4$ and $b^2 = 12$.

The semi-latus rectum is $\frac{b^2}{a} = \frac{12}{4} = 3$.

By the harmonic mean property:

$$\frac{1}{AF_1} + \frac{1}{BF_1} = \frac{2a}{b^2} = \frac{2}{3}$$

Substitute $AF_1 = 4$:

$$\frac{1}{4} + \frac{1}{BF_1} = \frac{2}{3} \implies \frac{1}{BF_1} = \frac{2}{3} - \frac{1}{4} = \frac{5}{12} \implies BF_1 = \frac{12}{5} = 2.4$$

</details>

