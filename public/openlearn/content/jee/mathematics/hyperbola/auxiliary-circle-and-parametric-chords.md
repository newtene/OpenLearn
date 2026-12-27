## Introduction

When working with a standard hyperbola $\frac{x^2}{a^2} - \frac{y^2}{b^2} = 1$, keeping track of two variables $x$ and $y$ linked by a quadratic equation can make algebra heavy especially when finding distances, writing chord equations, or analyzing focal chords. By introducing a single angle parameter $\theta$ (the **eccentric angle**) via a companion circle called the **auxiliary circle**, we can represent any point on the hyperbola using just one variable: $(a\sec\theta, b\tan\theta)$.

![Standard hyperbola showing centre C, foci F1 and F2, directrices D1 and D2, asymptotes, and an arbitrary point P](assets/hyperbola-asymptotes.webp)
*Figure: Standard hyperbola with centre C, foci F1 and F2, directrices D1 and D2, asymptotes, and a point P on the curve.*

Think of the auxiliary circle as a geometric "translator" that converts positions on the unbounded branches of a hyperbola into angles on a familiar circle of radius $a$. Once every point is labeled by its eccentric angle, writing the equation of a chord or checking when a chord passes through a focus reduces to clean trigonometric identities.

**Prerequisites:**
- Standard equation of a hyperbola $\frac{x^2}{a^2} - \frac{y^2}{b^2} = 1$, its centre $(0, 0)$, vertices $(\pm a, 0)$, transverse axis (length $2a$), conjugate axis (length $2b$), and eccentricity $e = \sqrt{1 + \frac{b^2}{a^2}}$.
- Foci at $S(ae, 0)$ and $S'(-ae, 0)$, and shifted hyperbola $\frac{(x - \alpha)^2}{a^2} - \frac{(y - \beta)^2}{b^2} = 1$ with centre $(\alpha, \beta)$.
- Basic trigonometric identities ($\sec^2\theta - \tan^2\theta = 1$, sum-to-product, and half-angle tangent formulas).

---

## Auxiliary Circle and Corresponding Points

### Definition of the Auxiliary Circle

The **auxiliary circle** of the hyperbola

$$
\frac{x^2}{a^2} - \frac{y^2}{b^2} = 1
$$

is the circle described on the transverse axis as its diameter. Since the vertices of the hyperbola are $A(a, 0)$ and $A'(-a, 0)$, the centre of this circle is $(0, 0)$ and its radius is $a$. Therefore, the equation of the auxiliary circle is:

$$
x^2 + y^2 = a^2
$$

### Corresponding Points and Eccentric Angle

How do we link a point $P$ on the hyperbola to a point $Q$ on the auxiliary circle?

1. Let $P$ be any point on the hyperbola $\frac{x^2}{a^2} - \frac{y^2}{b^2} = 1$.
2. Drop a perpendicular from $P$ to the transverse axis (the $x$-axis), meeting it at $N$.
3. From $N$, draw a tangent to the auxiliary circle $x^2 + y^2 = a^2$, touching the circle at $Q$.

The points $P$ and $Q$ are called **corresponding points** of each other.

The angle made by the radius vector $OQ$ with the positive transverse axis is called the **eccentric angle** $\theta$ of the point $P$:

$$
\theta = \angle QON, \quad \text{where } 0 \le \theta < 2\pi \text{ and } \theta \neq \frac{\pi}{2}, \frac{3\pi}{2}
$$

**Important:** $\theta$ is the angle $\angle QON$ (to the corresponding point $Q$ on the circle), **not** $\angle PON$. We exclude $\theta = \frac{\pi}{2}$ and $\theta = \frac{3\pi}{2}$ because at those angles the tangent to the auxiliary circle is parallel to the $x$-axis and never meets the transverse axis at a finite point $N$ (algebraically, $\sec\theta$ and $\tan\theta$ are undefined at $\frac{\pi}{2}$ and $\frac{3\pi}{2}$).

---

## Parametric Coordinates and Branch Mapping

### Derivation of Parametric Coordinates

Since $Q$ lies on the auxiliary circle $x^2 + y^2 = a^2$ at angle $\theta$, its coordinates are:

$$
Q \equiv (a\cos\theta, a\sin\theta)
$$

In the right-angled triangle $OQN$ (right-angled at $Q$, because $NQ$ is tangent to the circle and $OQ$ is the radius):

$$
\frac{ON}{OQ} = \sec\theta \implies ON = a\sec\theta
$$

Since $PN$ is perpendicular to the $x$-axis, the $x$-coordinate of $P$ is the same as the $x$-coordinate of $N$, which is $x = a\sec\theta$. Substituting $x = a\sec\theta$ into the hyperbola equation $\frac{x^2}{a^2} - \frac{y^2}{b^2} = 1$:

$$
\frac{a^2\sec^2\theta}{a^2} - \frac{y^2}{b^2} = 1 \implies \sec^2\theta - 1 = \frac{y^2}{b^2} \implies \tan^2\theta = \frac{y^2}{b^2}
$$

Taking $y = b\tan\theta$ gives the **parametric coordinates** of any point $P$ on the hyperbola:

$$
P \equiv (a\sec\theta, b\tan\theta)
$$

Thus, the parametric equations of the standard hyperbola $\frac{x^2}{a^2} - \frac{y^2}{b^2} = 1$ are:

$$
x = a\sec\theta, \quad y = b\tan\theta, \quad \theta \in [0, 2\pi) \setminus \left\{\frac{\pi}{2}, \frac{3\pi}{2}\right\}
$$

For a **shifted hyperbola** $\frac{(x - \alpha)^2}{a^2} - \frac{(y - \beta)^2}{b^2} = 1$ with centre $(\alpha, \beta)$, shifting the origin gives:

$$
x = \alpha + a\sec\theta, \quad y = \beta + b\tan\theta
$$

### Branch Mapping Across Quadrants of $\theta$

Because $\sec\theta$ and $\tan\theta$ change signs across quadrants, the value of $\theta$ tells us immediately which branch and quadrant $P(a\sec\theta, b\tan\theta)$ lies on (assuming $a > 0, b > 0$):

| Interval of $\theta$ | Sign of $x = a\sec\theta$ | Sign of $y = b\tan\theta$ | Location of $P$ on Hyperbola |
| :--- | :--- | :--- | :--- |
| $\theta \in \left(0, \frac{\pi}{2}\right)$ | $+$ | $+$ | Right upper branch |
| $\theta \in \left(\frac{\pi}{2}, \pi\right)$ | $-$ | $-$ | Left lower branch |
| $\theta \in \left(\pi, \frac{3\pi}{2}\right)$ | $-$ | $+$ | Left upper branch |
| $\theta \in \left(\frac{3\pi}{2}, 2\pi\right)$ | $+$ | $-$ | Right lower branch |

Notice that at $\theta = 0$, $P = (a, 0)$ (right vertex), and at $\theta = \pi$, $P = (-a, 0)$ (left vertex). Also notice the crucial difference from an ellipse: in Quadrant II ($\frac{\pi}{2} < \theta < \pi$), both $x$ and $y$ are negative, so $P$ lies in the **third** Cartesian quadrant (left lower branch), while in Quadrant III ($\pi < \theta < \frac{3\pi}{2}$), $x < 0$ and $y > 0$, so $P$ lies in the **second** Cartesian quadrant (left upper branch).

### Example 1: Parametric Equations of a Standard Hyperbola (Easy)

Find the parametric equations of the hyperbola $\frac{x^2}{36} - \frac{y^2}{25} = 1$.

**Idea / Strategy:** Compare the given equation with the standard form $\frac{x^2}{a^2} - \frac{y^2}{b^2} = 1$ to read off $a$ and $b$, then substitute into $x = a\sec\theta$ and $y = b\tan\theta$.

**Step 1:** Identify $a$ and $b$.

Here $a^2 = 36 \implies a = 6$, and $b^2 = 25 \implies b = 5$.

**Step 2:** Write the parametric equations.

$$
x = 6\sec\theta, \quad y = 5\tan\theta, \quad \theta \in [0, 2\pi) \setminus \left\{\frac{\pi}{2}, \frac{3\pi}{2}\right\}
$$

### Example 2: Parametric Equations of a Shifted Hyperbola (Easy–Medium)

Find the parametric equations of the shifted hyperbola $\frac{(x - 5)^2}{36} - \frac{(y + 3)^2}{25} = 1$.

**Idea / Strategy:** Identify the centre $(\alpha, \beta)$ along with $a$ and $b$, then write $x - \alpha = a\sec\theta$ and $y - \beta = b\tan\theta$.

**Step 1:** Identify the centre and semi-axes.

Comparing with $\frac{(x - \alpha)^2}{a^2} - \frac{(y - \beta)^2}{b^2} = 1$:
- Centre: $(\alpha, \beta) = (5, -3)$
- $a^2 = 36 \implies a = 6$
- $b^2 = 25 \implies b = 5$

**Step 2:** Write the shifted parametric equations.

$$
x - 5 = 6\sec\theta \implies x = 5 + 6\sec\theta
$$

$$
y + 3 = 5\tan\theta \implies y = -3 + 5\tan\theta
$$

where $\theta \in [0, 2\pi) \setminus \left\{\frac{\pi}{2}, \frac{3\pi}{2}\right\}$.

### Example 3: Finding Eccentric Angles from Distance to the Centre (Medium)

Find the eccentric angles of the points lying on the hyperbola $\frac{x^2}{16} - \frac{y^2}{25} = 1$ which are at a distance of $\sqrt{139}$ from the centre.

**Idea / Strategy:** Parameterize any point on the hyperbola as $P(4\sec\theta, 5\tan\theta)$, set its squared distance from the centre $(0, 0)$ equal to $139$, and convert $\sec^2\theta$ to $1 + \tan^2\theta$ to solve for $\theta$.

**Step 1:** Write the parametric coordinates of $P$.

Here $a^2 = 16 \implies a = 4$ and $b^2 = 25 \implies b = 5$, so any point on the hyperbola is $P(4\sec\theta, 5\tan\theta)$.

**Step 2:** Apply the distance condition from the centre $(0, 0)$.

$$
(4\sec\theta - 0)^2 + (5\tan\theta - 0)^2 = (\sqrt{139})^2
$$

$$
16\sec^2\theta + 25\tan^2\theta = 139
$$

**Step 3:** Use the identity $\sec^2\theta = 1 + \tan^2\theta$.

$$
16(1 + \tan^2\theta) + 25\tan^2\theta = 139
$$

$$
16 + 41\tan^2\theta = 139 \implies 41\tan^2\theta = 123 \implies \tan^2\theta = 3
$$

$$
\tan\theta = \pm\sqrt{3}
$$

**Step 4:** Find all valid $\theta \in [0, 2\pi) \setminus \left\{\frac{\pi}{2}, \frac{3\pi}{2}\right\}$.

- For $\tan\theta = \sqrt{3}$: $\theta = \frac{\pi}{3}$ ($60^\circ$) and $\theta = \frac{4\pi}{3}$ ($240^\circ$).
- For $\tan\theta = -\sqrt{3}$: $\theta = \frac{2\pi}{3}$ ($120^\circ$) and $\theta = \frac{5\pi}{3}$ ($300^\circ$).

All four values are valid (none equals $\frac{\pi}{2}$ or $\frac{3\pi}{2}$), so the required eccentric angles are $60^\circ, 120^\circ, 240^\circ, 300^\circ$ (or $\frac{\pi}{3}, \frac{2\pi}{3}, \frac{4\pi}{3}, \frac{5\pi}{3}$).

---

## Equation of a Chord Joining Two Parametric Points

### Derivation of the Chord Formula

Let $P(\alpha) \equiv (a\sec\alpha, b\tan\alpha)$ and $Q(\beta) \equiv (a\sec\beta, b\tan\beta)$ be two distinct points on the hyperbola $\frac{x^2}{a^2} - \frac{y^2}{b^2} = 1$.

Using the two-point form of a straight line, the equation of chord $PQ$ is:

$$
y - b\tan\beta = \frac{b\tan\alpha - b\tan\beta}{a\sec\alpha - a\sec\beta}(x - a\sec\beta)
$$

Divide by $b$ on the left and factor $\frac{b}{a}$ on the right:

$$
\frac{y}{b} - \tan\beta = \frac{\frac{\sin\alpha}{\cos\alpha} - \frac{\sin\beta}{\cos\beta}}{\frac{1}{\cos\alpha} - \frac{1}{\cos\beta}}\left(\frac{x}{a} - \sec\beta\right)
$$

Multiply numerator and denominator of the slope factor by $\cos\alpha\cos\beta$:

$$
\frac{y}{b} - \tan\beta = \frac{\sin\alpha\cos\beta - \cos\alpha\sin\beta}{\cos\beta - \cos\alpha}\left(\frac{x}{a} - \sec\beta\right) = \frac{\sin(\alpha - \beta)}{\cos\beta - \cos\alpha}\left(\frac{x}{a} - \sec\beta\right)
$$

Now apply the identities $\sin(\alpha - \beta) = 2\sin\left(\frac{\alpha - \beta}{2}\right)\cos\left(\frac{\alpha - \beta}{2}\right)$ and $\cos\beta - \cos\alpha = 2\sin\left(\frac{\alpha + \beta}{2}\right)\sin\left(\frac{\alpha - \beta}{2}\right)$ (for $\alpha \neq \beta$, $\sin\left(\frac{\alpha - \beta}{2}\right) \neq 0$):

$$
\frac{y}{b} - \tan\beta = \frac{2\sin\left(\frac{\alpha - \beta}{2}\right)\cos\left(\frac{\alpha - \beta}{2}\right)}{2\sin\left(\frac{\alpha + \beta}{2}\right)\sin\left(\frac{\alpha - \beta}{2}\right)}\left(\frac{x}{a} - \sec\beta\right) = \frac{\cos\left(\frac{\alpha - \beta}{2}\right)}{\sin\left(\frac{\alpha + \beta}{2}\right)}\left(\frac{x}{a} - \sec\beta\right)
$$

Multiply both sides by $\sin\left(\frac{\alpha + \beta}{2}\right)$:

$$
\frac{y}{b}\sin\left(\frac{\alpha + \beta}{2}\right) - \sin\left(\frac{\alpha + \beta}{2}\right)\tan\beta = \frac{x}{a}\cos\left(\frac{\alpha - \beta}{2}\right) - \sec\beta\cos\left(\frac{\alpha - \beta}{2}\right)
$$

Rearranging terms:

$$
\frac{x}{a}\cos\left(\frac{\alpha - \beta}{2}\right) - \frac{y}{b}\sin\left(\frac{\alpha + \beta}{2}\right) = \frac{\cos\left(\frac{\alpha - \beta}{2}\right) - \sin\left(\frac{\alpha + \beta}{2}\right)\sin\beta}{\cos\beta}
$$

Using $\cos\left(\frac{\alpha - \beta}{2}\right) = \cos\left(\frac{\alpha + \beta}{2} - \beta\right) = \cos\left(\frac{\alpha + \beta}{2}\right)\cos\beta + \sin\left(\frac{\alpha + \beta}{2}\right)\sin\beta$, the numerator simplifies to $\cos\left(\frac{\alpha + \beta}{2}\right)\cos\beta$, and $\cos\beta$ cancels out!

This gives the standard **chord equation**:

$$
\frac{x}{a}\cos\left(\frac{\alpha - \beta}{2}\right) - \frac{y}{b}\sin\left(\frac{\alpha + \beta}{2}\right) = \cos\left(\frac{\alpha + \beta}{2}\right)
$$

### Example 4: Chord Joining Two Given Eccentric Angles (Medium)

Find the equation of the chord of the hyperbola $\frac{x^2}{36} - \frac{y^2}{25} = 1$ joining the two points $P\left(\frac{\pi}{3}\right)$ and $Q\left(\frac{2\pi}{3}\right)$.

**Idea / Strategy:** Substitute $a = 6$, $b = 5$, $\alpha = \frac{\pi}{3}$, and $\beta = \frac{2\pi}{3}$ directly into the parametric chord formula.

**Step 1:** Compute the half-difference and half-sum of the eccentric angles.

$$
\frac{\alpha - \beta}{2} = \frac{\frac{\pi}{3} - \frac{2\pi}{3}}{2} = -\frac{\pi}{6}
$$

$$
\frac{\alpha + \beta}{2} = \frac{\frac{\pi}{3} + \frac{2\pi}{3}}{2} = \frac{\pi}{2}
$$

**Step 2:** Substitute into the chord equation $\frac{x}{a}\cos\left(\frac{\alpha - \beta}{2}\right) - \frac{y}{b}\sin\left(\frac{\alpha + \beta}{2}\right) = \cos\left(\frac{\alpha + \beta}{2}\right)$.

$$
\frac{x}{6}\cos\left(-\frac{\pi}{6}\right) - \frac{y}{5}\sin\left(\frac{\pi}{2}\right) = \cos\left(\frac{\pi}{2}\right)
$$

$$
\frac{x}{6}\left(\frac{\sqrt{3}}{2}\right) - \frac{y}{5}(1) = 0
$$

**Step 3:** Clear denominators by multiplying through by $60$.

$$
5\sqrt{3}x - 12y = 0
$$

*(Quick verification: $P\left(\frac{\pi}{3}\right) = (6\sec\frac{\pi}{3}, 5\tan\frac{\pi}{3}) = (12, 5\sqrt{3})$ and $Q\left(\frac{2\pi}{3}\right) = (-12, -5\sqrt{3})$, both of which satisfy $5\sqrt{3}x - 12y = 0$.)*

---

## Chords Passing Through $(d, 0)$ and Focal Chords

### Condition for a Chord to Pass Through $(d, 0)$

Suppose the chord joining $P(\alpha)$ and $Q(\beta)$ on $\frac{x^2}{a^2} - \frac{y^2}{b^2} = 1$ passes through a point $(d, 0)$ on the transverse axis. Substituting $x = d$ and $y = 0$ into the chord equation gives:

$$
\frac{d}{a}\cos\left(\frac{\alpha - \beta}{2}\right) = \cos\left(\frac{\alpha + \beta}{2}\right)
$$

Expand both cosines using $\cos(A \mp B) = \cos A\cos B \pm \sin A\sin B$:

$$
\frac{d}{a} = \frac{\cos\left(\frac{\alpha + \beta}{2}\right)}{\cos\left(\frac{\alpha - \beta}{2}\right)} = \frac{\cos\frac{\alpha}{2}\cos\frac{\beta}{2} - \sin\frac{\alpha}{2}\sin\frac{\beta}{2}}{\cos\frac{\alpha}{2}\cos\frac{\beta}{2} + \sin\frac{\alpha}{2}\sin\frac{\beta}{2}}
$$

Divide numerator and denominator on the right by $\cos\frac{\alpha}{2}\cos\frac{\beta}{2}$ (assuming $\cos\frac{\alpha}{2} \neq 0, \cos\frac{\beta}{2} \neq 0$, i.e., $\alpha, \beta \neq \pi$):

$$
\frac{d}{a} = \frac{1 - \tan\frac{\alpha}{2}\tan\frac{\beta}{2}}{1 + \tan\frac{\alpha}{2}\tan\frac{\beta}{2}}
$$

Applying componendo and dividendo (or solving directly for $\tan\frac{\alpha}{2}\tan\frac{\beta}{2}$):

$$
\frac{d + a}{d - a} = \frac{2}{-2\tan\frac{\alpha}{2}\tan\frac{\beta}{2}} = -\frac{1}{\tan\frac{\alpha}{2}\tan\frac{\beta}{2}}
$$

Taking reciprocals and absorbing the minus sign gives the key identity:

$$
\tan\frac{\alpha}{2}\tan\frac{\beta}{2} = \frac{a - d}{a + d}
$$

### Example 5: Focal Chord Identity (JEE Level)

If $(a\sec\theta, b\tan\theta)$ and $(a\sec\phi, b\tan\phi)$ are the ends of a focal chord of $\frac{x^2}{a^2} - \frac{y^2}{b^2} = 1$, find the possible values of $\tan\frac{\theta}{2}\tan\frac{\phi}{2}$.

**Idea / Strategy:** A focal chord is a chord that passes through either focus $S(ae, 0)$ or $S'(-ae, 0)$. Apply the condition $\tan\frac{\theta}{2}\tan\frac{\phi}{2} = \frac{a - d}{a + d}$ for both foci $d = ae$ and $d = -ae$.

**Step 1:** Write the equation of the chord joining $(a\sec\theta, b\tan\theta)$ and $(a\sec\phi, b\tan\phi)$:

$$
\frac{x}{a}\cos\left(\frac{\theta - \phi}{2}\right) - \frac{y}{b}\sin\left(\frac{\theta + \phi}{2}\right) = \cos\left(\frac{\theta + \phi}{2}\right)
$$

**Step 2:** Case 1   Chord passes through the right focus $S(ae, 0)$ ($d = ae$).

Substituting $x = ae, y = 0$:

$$
e\cos\left(\frac{\theta - \phi}{2}\right) = \cos\left(\frac{\theta + \phi}{2}\right)
$$

$$
e = \frac{\cos\left(\frac{\theta + \phi}{2}\right)}{\cos\left(\frac{\theta - \phi}{2}\right)} = \frac{1 - \tan\frac{\theta}{2}\tan\frac{\phi}{2}}{1 + \tan\frac{\theta}{2}\tan\frac{\phi}{2}}
$$

Solving for $\tan\frac{\theta}{2}\tan\frac{\phi}{2}$ (equivalently setting $d = ae$ in $\frac{a - d}{a + d}$):

$$
\tan\frac{\theta}{2}\tan\frac{\phi}{2} = \frac{1 - e}{1 + e}
$$

**Step 3:** Case 2   Chord passes through the left focus $S'(-ae, 0)$ ($d = -ae$).

Replacing $e$ with $-e$ (or setting $d = -ae$ in $\frac{a - d}{a + d}$):

$$
\tan\frac{\theta}{2}\tan\frac{\phi}{2} = \frac{1 + e}{1 - e}
$$

*(Note: Since $e > 1$ for a hyperbola, $\frac{1 - e}{1 + e}$ and $\frac{1 + e}{1 - e}$ are both negative because a focal chord passing through a focus can have its endpoints on the same branch or on opposite branches depending on the angle, and their half-angle tangent product is always negative.)*

---

## Quick Formula Summary

| Concept | Formula | Condition / Domain |
| :--- | :--- | :--- |
| Auxiliary Circle | $x^2 + y^2 = a^2$ | Standard hyperbola $\frac{x^2}{a^2} - \frac{y^2}{b^2} = 1$ |
| Parametric Coordinates | $x = a\sec\theta, \; y = b\tan\theta$ | $\theta \in [0, 2\pi) \setminus \left\{\frac{\pi}{2}, \frac{3\pi}{2}\right\}$ |
| Shifted Parametric Coordinates | $x = \alpha + a\sec\theta, \; y = \beta + b\tan\theta$ | Hyperbola $\frac{(x - \alpha)^2}{a^2} - \frac{(y - \beta)^2}{b^2} = 1$ |
| Chord Joining $P(\alpha)$ and $Q(\beta)$ | $\frac{x}{a}\cos\left(\frac{\alpha - \beta}{2}\right) - \frac{y}{b}\sin\left(\frac{\alpha + \beta}{2}\right) = \cos\left(\frac{\alpha + \beta}{2}\right)$ | $\alpha \neq \beta$, $\alpha, \beta \neq \frac{\pi}{2}, \frac{3\pi}{2}$ |
| Chord Passing Through $(d, 0)$ | $\tan\frac{\alpha}{2}\tan\frac{\beta}{2} = \frac{a - d}{a + d}$ | $\alpha, \beta \neq \pi$ |
| Focal Chord Identity | $\tan\frac{\theta}{2}\tan\frac{\phi}{2} = \frac{1 - e}{1 + e}$ or $\frac{1 + e}{1 - e}$ | Passes through $(ae, 0)$ or $(-ae, 0)$ |

---

## Common Mistakes and JEE Traps

1. **Confusing the Eccentric Angle $\theta$ with $\angle PON$:**
   - **Wrong:** Thinking $\theta$ is the angle that the segment $OP$ makes with the $x$-axis ($\tan\angle PON = \frac{b\tan\theta}{a\sec\theta} = \frac{b}{a}\sin\theta \neq \tan\theta$).
   - **Right:** $\theta = \angle QON$ is the angle made by the radius $OQ$ to the **corresponding point** $Q$ on the auxiliary circle.

2. **Wrong Quadrant Mapping for $\theta \in \left(\frac{\pi}{2}, \pi\right)$:**
   - **Wrong:** Assuming $\theta \in \left(\frac{\pi}{2}, \pi\right)$ places $P(a\sec\theta, b\tan\theta)$ in Quadrant II (left upper branch), just like on an ellipse.
   - **Right:** In $\left(\frac{\pi}{2}, \pi\right)$, both $\sec\theta < 0$ and $\tan\theta < 0$, so $x < 0$ and $y < 0$ meaning $P$ lies on the **left lower branch** (Quadrant III).

3. **Mixing Up the Signs in the Chord Equation:**
   - **Wrong:** Writing $\frac{x}{a}\cos\left(\frac{\alpha - \beta}{2}\right) + \frac{y}{b}\sin\left(\frac{\alpha + \beta}{2}\right) = \cos\left(\frac{\alpha + \beta}{2}\right)$ (copying the ellipse chord formula).
   - **Right:** For the hyperbola $\frac{x^2}{a^2} - \frac{y^2}{b^2} = 1$, the $y$-term has a **minus** sign: $\frac{x}{a}\cos\left(\frac{\alpha - \beta}{2}\right) - \frac{y}{b}\sin\left(\frac{\alpha + \beta}{2}\right) = \cos\left(\frac{\alpha + \beta}{2}\right)$.

4. **Forgetting the Second Focus in Focal Chord Problems:**
   - **Wrong:** Writing only $\tan\frac{\theta}{2}\tan\frac{\phi}{2} = \frac{1 - e}{1 + e}$ for any focal chord.
   - **Right:** A hyperbola has two foci, $(ae, 0)$ and $(-ae, 0)$, giving **two** possible values: $\frac{1 - e}{1 + e}$ (for $(ae, 0)$) and $\frac{1 + e}{1 - e}$ (for $(-ae, 0)$).

---

## Quick Check (Try It Yourself)

1. A point $P$ on the hyperbola $\frac{x^2}{a^2} - \frac{y^2}{b^2} = 1$ has eccentric angle $\theta = \frac{5\pi}{4}$. Which branch and quadrant does $P$ lie in?

<details>
<summary>Show Answer & Explanation</summary>

At $\theta = \frac{5\pi}{4} \in \left(\pi, \frac{3\pi}{2}\right)$, we have $\sec\left(\frac{5\pi}{4}\right) = -\sqrt{2} < 0$ and $\tan\left(\frac{5\pi}{4}\right) = 1 > 0$.

Therefore, $x = -a\sqrt{2} < 0$ and $y = b > 0$, so $P$ lies on the **left upper branch** (in the second Cartesian quadrant).

</details>

2. Find the equation of the chord joining $P(0)$ and $Q\left(\frac{\pi}{2}\right)$ wait: can you form a chord with $\beta = \frac{\pi}{2}$? Explain why or why not, and instead find the chord joining $P(0)$ and $Q\left(\frac{\pi}{3}\right)$ on $\frac{x^2}{9} - \frac{y^2}{16} = 1$.

<details>
<summary>Show Answer & Explanation</summary>

$\beta = \frac{\pi}{2}$ is **excluded** from the domain of the eccentric angle because $\sec\frac{\pi}{2}$ and $\tan\frac{\pi}{2}$ are undefined (no point on the hyperbola corresponds to $\theta = \frac{\pi}{2}$).

For $P(0)$ and $Q\left(\frac{\pi}{3}\right)$ on $\frac{x^2}{9} - \frac{y^2}{16} = 1$, we have $a = 3, b = 4, \alpha = 0, \beta = \frac{\pi}{3}$:

$$
\frac{x}{3}\cos\left(-\frac{\pi}{6}\right) - \frac{y}{4}\sin\left(\frac{\pi}{6}\right) = \cos\left(\frac{\pi}{6}\right)
$$

$$
\frac{x}{3}\left(\frac{\sqrt{3}}{2}\right) - \frac{y}{4}\left(\frac{1}{2}\right) = \frac{\sqrt{3}}{2}
$$

Multiplying by $24$:

$$
4\sqrt{3}x - 3y = 12\sqrt{3}
$$

</details>

3. A chord joining $P(\alpha)$ and $Q(\beta)$ on $\frac{x^2}{16} - \frac{y^2}{9} = 1$ passes through the point $(8, 0)$. Find the value of $\tan\frac{\alpha}{2}\tan\frac{\beta}{2}$.

<details>
<summary>Show Answer & Explanation</summary>

Here $a^2 = 16 \implies a = 4$, and the chord passes through $(d, 0) = (8, 0)$, so $d = 8$.

Using $\tan\frac{\alpha}{2}\tan\frac{\beta}{2} = \frac{a - d}{a + d}$:

$$
\tan\frac{\alpha}{2}\tan\frac{\beta}{2} = \frac{4 - 8}{4 + 8} = \frac{-4}{12} = -\frac{1}{3}
$$

</details>

