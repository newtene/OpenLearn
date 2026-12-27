# Section Formula, Triangle Centers, and Rotation Theorem

## Introduction

In coordinate geometry, you describe a point using a pair of real numbers $(x, y)$ and handle distances, ratios, and rotations with separate algebraic formulas. On the Argand plane, a single complex number $z = x + iy$ represents the position vector $\overrightarrow{OP}$ of the point $P(x, y)$. This means you can divide line segments, locate triangle centers, and rotate geometric figures using direct complex-number algebra.

**Why this matters for JEE:** Questions on geometry in the Argand plane especially finding unknown vertices of regular polygons, proving collinearity, identifying equilateral triangles, and locating orthocentres appear frequently in JEE Main and Advanced. Mastering the Section Formula, Triangle Centers, and the Rotation Theorem turns lengthy coordinate-geometry calculations into a few clean lines of algebra.

**Prerequisites:** Before starting, you should be comfortable with:
- Representing $z = x + iy$ on the Argand plane and interpreting $|z_1 - z_2|$ as the distance between $z_1$ and $z_2$.
- Polar form $z = r(\cos\theta + i\sin\theta)$ and Euler's exponential form $z = r e^{i\theta}$, where $r = |z|$ and $\theta = \arg(z)$.
- Vector addition and subtraction of complex numbers ($\overrightarrow{OP} = z$).

---

## Section Formula and Collinearity

### Intuition and Formulas

Suppose two points $P(z_1)$ and $Q(z_2)$ are plotted on the Argand plane, and a third point $C(z)$ lies on the line passing through $P$ and $Q$. Think of $z$ as a weighted average of $z_1$ and $z_2$ the closer $C$ is to $Q$, the larger the weight on $z_2$.

#### Internal Division

If $C(z)$ divides the line segment $PQ$ internally in the ratio $m : n$ (where $m > 0$ and $n > 0$), then:

$$
z = \frac{m z_2 + n z_1}{m + n}
$$

**Derivation:** Using position vectors from the origin $O$, we have $\overrightarrow{OP} = z_1$, $\overrightarrow{OQ} = z_2$, and $\overrightarrow{OC} = z$. Since $C$ divides $PQ$ internally in the ratio $m : n$:

$$
\frac{\overrightarrow{PC}}{\overrightarrow{CQ}} = \frac{m}{n} \implies n\,\overrightarrow{PC} = m\,\overrightarrow{CQ}
$$

Substituting $\overrightarrow{PC} = z - z_1$ and $\overrightarrow{CQ} = z_2 - z$:

$$
n(z - z_1) = m(z_2 - z)
$$

$$
nz - nz_1 = mz_2 - mz
$$

$$
(m + n)z = mz_2 + nz_1 \implies z = \frac{m z_2 + n z_1}{m + n}
$$

In particular, the midpoint of $PQ$ corresponds to $m = n = 1$, giving $z = \frac{z_1 + z_2}{2}$.

#### External Division

If $C(z)$ divides the line segment $PQ$ externally in the ratio $m : n$ ($m \neq n$), then:

$$
z = \frac{m z_2 - n z_1}{m - n}
$$

**Derivation:** For external division, $\overrightarrow{PC}$ and $\overrightarrow{CQ}$ point in opposite directions, so $n\,\overrightarrow{PC} = -m\,\overrightarrow{CQ}$:

$$
n(z - z_1) = -m(z_2 - z) \implies (m - n)z = mz_2 - nz_1 \implies z = \frac{m z_2 - n z_1}{m - n}
$$

#### Collinearity Condition

Three points $A(z_1)$, $B(z_2)$, and $C(z_3)$ are collinear if one of them divides the segment joining the other two (internally or externally). Setting $\lambda = \frac{m}{m + n}$ (for internal) or $\lambda = \frac{m}{m - n}$ (for external), we obtain the standard collinearity form:

$$
z_3 = (1 - \lambda)z_1 + \lambda z_2, \quad \lambda \in \mathbb{R}
$$

### Example 1: Proving Collinearity Using the Section Formula

**Problem:** If $z_1, z_2, z_3$ are three non-zero complex numbers such that $z_3 = (1 - \lambda)z_1 + \lambda z_2$ where $\lambda \in \mathbb{R} - \{0\}$, prove that the points corresponding to $z_1, z_2$, and $z_3$ are collinear.

**Idea / Strategy:** Rewrite the given linear combination as a fraction whose denominator is the sum of the coefficients of $z_1$ and $z_2$, and match it directly to the section formula.

**Step 1: Rewrite $z_3$ in section-formula form.**
Notice that the coefficients of $z_1$ and $z_2$ are $(1 - \lambda)$ and $\lambda$, whose sum is $(1 - \lambda) + \lambda = 1$. Therefore:

$$
z_3 = \frac{(1 - \lambda)z_1 + \lambda z_2}{(1 - \lambda) + \lambda}
$$

**Step 2: Identify the ratio of division.**
Comparing this with $z = \frac{m z_2 + n z_1}{m + n}$, we see that $z_3$ divides the line joining $A(z_1)$ and $B(z_2)$ in the ratio $\lambda : (1 - \lambda)$.

**Step 3: Check domain and edge cases for $\lambda \in \mathbb{R} - \{0\}$.**
- If $0 < \lambda < 1$, then $\lambda > 0$ and $1 - \lambda > 0$, so $z_3$ divides $AB$ internally.
- If $\lambda > 1$ or $\lambda < 0$, then $\lambda$ and $1 - \lambda$ have opposite signs, so $z_3$ divides $AB$ externally.
- If $\lambda = 1$, then $z_3 = z_2$, so $C$ coincides with $B$ (still collinear).

In every case, the points $z_1, z_2$, and $z_3$ lie on the same straight line, so they are collinear.

---

## Centers of a Triangle

Let the vertices $A, B, C$ of $\triangle ABC$ be represented by complex numbers $z_1, z_2, z_3$ respectively, and let $a = BC$, $b = CA$, and $c = AB$ be the lengths of the sides opposite to $A, B, C$.

### Centroid ($G$)

The centroid $G$ is the intersection of the medians of $\triangle ABC$. The midpoint $D$ of side $BC$ has affix $\frac{z_2 + z_3}{2}$. Since $G$ divides the median $AD$ internally in the ratio $2 : 1$, applying the section formula gives:

$$
z_G = \frac{2\left(\frac{z_2 + z_3}{2}\right) + 1(z_1)}{2 + 1} = \frac{z_1 + z_2 + z_3}{3}
$$

### Incentre ($I$)

The incentre $I$ is the intersection of the internal angle bisectors of $\triangle ABC$. Let the internal angle bisector of $\angle A$ meet $BC$ at $D$. By the angle bisector theorem, $D$ divides $BC$ internally in the ratio $AB : AC = c : b$, so:

$$
z_D = \frac{c z_3 + b z_2}{b + c}
$$

Furthermore, $I$ divides $AD$ internally in the ratio $(b + c) : a$. Applying the section formula:

$$
z_I = \frac{(b + c)\left(\frac{c z_3 + b z_2}{b + c}\right) + a z_1}{a + b + c} = \frac{a z_1 + b z_2 + c z_3}{a + b + c}
$$

### Orthocentre ($H$) and the Euler Line

In any triangle, the circumcentre $O$, centroid $G$, and orthocentre $H$ are collinear (they lie on the Euler line), and $G$ divides $OH$ internally in the ratio:

![Triangle showing the Euler line passing through the circumcenter, centroid, and orthocenter](assets/euler-line.webp)
*Figure: The Euler line connecting the circumcentre, centroid, and orthocentre of a triangle.*

$$
OG : GH = 1 : 2
$$

Using the section formula with $z_O$ (circumcentre) and $z_H$ (orthocentre):

$$
z_G = \frac{2 z_O + 1 z_H}{1 + 2} \implies z_H = 3 z_G - 2 z_O = z_1 + z_2 + z_3 - 2 z_O
$$

In the special (and very common) case where the circumcentre $O$ is at the origin ($z_O = 0$):

$$
z_H = z_1 + z_2 + z_3
$$

### Example 2: Orthocentre of a Triangle Inscribed in $|z| = 5$

**Problem:** In $\triangle ABC$, the vertices $A(z_1)$, $B(z_2)$, and $C(z_3)$ are inscribed in the circle $|z| = 5$. If $H(z_H)$ is the orthocentre of $\triangle ABC$, find $z_H$.

**Idea / Strategy:** Identify the circumcentre from the given circle equation, write the centroid in terms of $z_1, z_2, z_3$, and use $OG : GH = 1 : 2$ to solve for $z_H$.

**Step 1: Find the circumcentre $O$.**
Since $A(z_1), B(z_2), C(z_3)$ all lie on the circle $|z| = 5$, every vertex is at distance $5$ from the origin. Thus, the circumcentre of $\triangle ABC$ is the origin:

$$
z_O = 0
$$

**Step 2: Write the centroid $G(z_G)$.**
The centroid of $\triangle ABC$ is:

$$
z_G = \frac{z_1 + z_2 + z_3}{3}
$$

**Step 3: Apply the Euler line ratio $OG : GH = 1 : 2$.**
Since $G$ divides $OH$ internally in the ratio $1 : 2$:

$$
z_G = \frac{2 \cdot z_O + 1 \cdot z_H}{1 + 2} = \frac{2(0) + 1(z_H)}{3} = \frac{z_H}{3}
$$

**Step 4: Solve for $z_H$.**

$$
z_H = 3 z_G = 3 \left(\frac{z_1 + z_2 + z_3}{3}\right) = z_1 + z_2 + z_3
$$

Notice that the radius $5$ does not appear in the final expression only the fact that the circle is centered at the origin matters!

---

## Rotation Theorem

Multiplying a complex number by $e^{i\theta}$ rotates its position vector anticlockwise by angle $\theta$ without changing its length. Scaling by a positive real factor adjusts the length. The Rotation Theorem packages both effects into a single ratio.

### Statement 1: Rotation About the Origin

If point $P(z_1)$ is rotated through an angle $\theta$ in the anticlockwise direction about the origin $O$ (and possibly scaled in length) to reach $Q(z_2)$, then:

![Complex plane diagram illustrating multiplication of complex numbers as scaling and rotation about the origin](assets/complex-rotation.webp)
*Figure: Geometric interpretation of complex multiplication on the Argand plane as rotation and scaling about the origin.*

$$
\frac{z_2}{z_1} = \frac{|z_2|}{|z_1|} e^{i\theta}
$$

**Special Case:** If $|z_1| = |z_2|$ (pure rotation with no change in length), then:

$$
z_2 = z_1 e^{i\theta}
$$

**Derivation:** Write $z_1$ and $z_2$ in Euler form: $z_1 = |z_1| e^{i\alpha}$ and $z_2 = |z_2| e^{i(\alpha + \theta)}$ (since rotating anticlockwise by $\theta$ adds $\theta$ to the argument). Dividing $z_2$ by $z_1$ ($z_1 \neq 0$):

$$
\frac{z_2}{z_1} = \frac{|z_2| e^{i(\alpha + \theta)}}{|z_1| e^{i\alpha}} = \frac{|z_2|}{|z_1|} e^{i\theta}
$$

### Statement 2: Rotation About an Arbitrary Point $z_0$

If point $P(z_1)$ is rotated through an angle $\theta$ in the anticlockwise direction about a fixed point $z_0$ to reach $Q(z_2)$, then:

$$
\frac{z_2 - z_0}{z_1 - z_0} = \frac{|z_2 - z_0|}{|z_1 - z_0|} e^{i\theta}
$$

**Special Case:** If $|z_1 - z_0| = |z_2 - z_0|$ (pure rotation about $z_0$), then:

$$
z_2 - z_0 = (z_1 - z_0) e^{i\theta}
$$

**Derivation:** Shifting the origin to $z_0$ replaces $z_1$ with $z_1 - z_0$ (the vector from $z_0$ to $P$) and $z_2$ with $z_2 - z_0$ (the vector from $z_0$ to $Q$). Applying Statement 1 to these shifted vectors immediately yields the formula.

**Convention Check:** $\theta > 0$ corresponds to anticlockwise rotation, while $\theta < 0$ (or $e^{-i\theta}$) corresponds to clockwise rotation. Always check that $z_1 \neq 0$ (in Statement 1) or $z_1 \neq z_0$ (in Statement 2) so you do not divide by zero.

### Example 3: Rotating and Stretching About the Origin

**Problem:** The complex number $z = 1 + i$ is rotated through an angle $\frac{3\pi}{2}$ in the anticlockwise direction about the origin and stretched by an additional $\sqrt{2}$ units. Find the new complex number.

**Idea / Strategy:** Compute the original modulus $|z|$, add the extra stretch of $\sqrt{2}$ to get $|z_1|$, and apply Statement 1 of the Rotation Theorem with $\theta = \frac{3\pi}{2}$.

**Step 1: Find the original and new moduli.**
For $z = 1 + i$:

$$
|z| = \sqrt{1^2 + 1^2} = \sqrt{2}
$$

Since it is stretched by an additional $\sqrt{2}$ units, the new modulus is:

$$
|z_1| = |z| + \sqrt{2} = \sqrt{2} + \sqrt{2} = 2\sqrt{2}
$$

**Step 2: Apply Statement 1 of the Rotation Theorem.**
Here $\theta = \frac{3\pi}{2}$ anticlockwise, so:

$$
\frac{z_1}{z} = \frac{|z_1|}{|z|} e^{i 3\pi/2}
$$

Substitute $\frac{|z_1|}{|z|} = \frac{2\sqrt{2}}{\sqrt{2}} = 2$:

$$
z_1 = 2z \left(\cos\frac{3\pi}{2} + i\sin\frac{3\pi}{2}\right)
$$

**Step 3: Evaluate the trigonometric values and simplify.**
Since $\cos\frac{3\pi}{2} = 0$ and $\sin\frac{3\pi}{2} = -1$:

$$
z_1 = 2(1 + i)(0 - i) = 2(-i - i^2) = 2(-i + 1) = 2 - 2i
$$

Thus, the new complex number is $2 - 2i$.

### Example 4: Finding an Adjacent Vertex of a Regular Hexagon

**Problem:** If $z_1$ and $z_2$ are two complex numbers representing consecutive vertices of a regular hexagon, find the complex number $z_3$ representing the vertex adjacent to $z_2$ (other than $z_1$).

**Idea / Strategy:** In a regular hexagon, all sides are equal and each interior angle is $\frac{2\pi}{3}$. Rotate the vector from $z_2$ to $z_1$ about $z_2$ by $\pm\frac{2\pi}{3}$ (since the hexagon can be oriented either clockwise or anticlockwise).

**Step 1: Set up the side-length and angle conditions.**
Because $z_1, z_2, z_3$ are consecutive vertices of a regular hexagon:

$$
|z_1 - z_2| = |z_3 - z_2|
$$

The interior angle $\angle z_1 z_2 z_3 = \frac{2\pi}{3}$, so the directed angle from $(z_3 - z_2)$ to $(z_1 - z_2)$ is $\pm \frac{2\pi}{3}$:

$$
\arg\left(\frac{z_1 - z_2}{z_3 - z_2}\right) = \pm\frac{2\pi}{3}
$$

**Step 2: Apply Statement 2 of the Rotation Theorem about $z_2$.**

$$
\frac{z_1 - z_2}{z_3 - z_2} = \frac{|z_1 - z_2|}{|z_3 - z_2|}\left(\cos\frac{2\pi}{3} \pm i\sin\frac{2\pi}{3}\right) = 1 \cdot \left(-\frac{1}{2} \pm i\frac{\sqrt{3}}{2}\right)
$$

**Step 3: Express the rotation factor using cube roots of unity.**
Let $\alpha = \frac{-1 \pm i\sqrt{3}}{2}$. Since $\alpha$ is a non-real cube root of unity, $\alpha^3 = 1$. Then:

$$
z_1 - z_2 = \alpha(z_3 - z_2)
$$

Multiply both sides by $\alpha^2$:

$$
\alpha^2(z_1 - z_2) = \alpha^3(z_3 - z_2) = z_3 - z_2
$$

**Step 4: Solve for $z_3$ explicitly.**

$$
z_3 = z_2 + \alpha^2(z_1 - z_2) = \alpha^2 z_1 + (1 - \alpha^2)z_2
$$

Since $\alpha^2$ takes the values $-\frac{1}{2} \mp i\frac{\sqrt{3}}{2}$ (corresponding to the two possible orientations):

$$
z_3 = \left(-\frac{1}{2} \mp i\frac{\sqrt{3}}{2}\right)z_1 + \left(1 - \left(-\frac{1}{2} \mp i\frac{\sqrt{3}}{2}\right)\right)z_2
$$

Simplifying both coefficients (keeping the $\pm$ signs consistent across both terms):

$$
z_3 = -\frac{1}{2}(1 \pm i\sqrt{3})z_1 + \frac{1}{2}(3 \pm i\sqrt{3})z_2
$$

### Example 5: Equilateral Triangle Condition ($\frac{z_1}{z_2} + \frac{z_2}{z_1} = 1$)

**Problem:** Let $z_1$ and $z_2$ be two non-zero complex numbers such that $\frac{z_1}{z_2} + \frac{z_2}{z_1} = 1$. Determine which of the following statements are true:
(A) $|z_1| = |z_2|$
(B) Origin, $z_1$, and $z_2$ are vertices of an isosceles triangle (and not equilateral)
(C) Origin, $z_1$, and $z_2$ are vertices of an equilateral triangle
(D) $\arg\left(\frac{z_1}{z_1 - z_2}\right) = \frac{\pi}{3}$ (for the appropriate orientation of $z_1, z_2$)

**Idea / Strategy:** Substitute $w = \frac{z_1}{z_2}$ to turn the equation into a quadratic in $w$, find its roots in polar/exponential form, and interpret the modulus and argument geometrically using the Rotation Theorem.

**Step 1: Solve for the ratio $w = \frac{z_1}{z_2}$.**
Given $z_1, z_2 \neq 0$, let $w = \frac{z_1}{z_2}$. The equation becomes:

$$
w + \frac{1}{w} = 1 \implies w^2 - w + 1 = 0
$$

Using the quadratic formula:

$$
w = \frac{1 \pm \sqrt{(-1)^2 - 4(1)(1)}}{2} = \frac{1 \pm i\sqrt{3}}{2}
$$

In exponential form, these two roots are:

$$
w = e^{i\pi/3} \quad \text{or} \quad w = e^{-i\pi/3}
$$

**Step 2: Check $|z_1| = |z_2|$ (Option A).**
Taking the modulus of $w = \frac{z_1}{z_2}$:

$$
\left|\frac{z_1}{z_2}\right| = \left|\frac{1 \pm i\sqrt{3}}{2}\right| = \sqrt{\left(\frac{1}{2}\right)^2 + \left(\frac{\sqrt{3}}{2}\right)^2} = \sqrt{\frac{1}{4} + \frac{3}{4}} = 1
$$

Hence $|z_1| = |z_2|$, so **(A) is true**.

**Step 3: Identify the triangle formed by $O(0), P(z_1), Q(z_2)$ (Options B and C).**
From $\frac{z_1}{z_2} = 1 \cdot e^{\pm i\pi/3}$, by the Rotation Theorem (Statement 1), $OP$ and $OQ$ have equal lengths ($OP = OQ$) and the angle between them is $\angle POQ = \frac{\pi}{3}$. A triangle with two equal sides and an included angle of $60^\circ$ has all three angles equal to $60^\circ$. Therefore, origin, $z_1$, and $z_2$ form an **equilateral triangle**. Thus, **(C) is true** (and (B) is not selected).

**Step 4: Check $\arg\left(\frac{z_1}{z_1 - z_2}\right)$ (Option D).**
In an equilateral triangle $OPQ$, the vector $\overrightarrow{QP} = z_1 - z_2$ and $\overrightarrow{OP} = z_1$ meet at $P(z_1)$ at an interior angle of $\frac{\pi}{3}$. Depending on whether $z_1 / z_2 = e^{i\pi/3}$ or $e^{-i\pi/3}$, $\arg\left(\frac{z_1}{z_1 - z_2}\right) = \pm\frac{\pi}{3}$ (specifically, when $w = \frac{1 - i\sqrt{3}}{2}$, $\frac{z_1}{z_1 - z_2} = \frac{w}{w - 1} = \frac{1 + i\sqrt{3}}{2} = e^{i\pi/3}$, giving argument $\frac{\pi}{3}$). Thus **(D) is true**.

The correct options are **(A), (C), and (D)**.

---

## Quick Formula Summary

| Concept | Formula | Condition / Domain |
| :--- | :--- | :--- |
| Internal Section Formula | $z = \frac{m z_2 + n z_1}{m + n}$ | $m, n > 0$; $C(z)$ between $P(z_1)$ and $Q(z_2)$ |
| External Section Formula | $z = \frac{m z_2 - n z_1}{m - n}$ | $m \neq n$; $C(z)$ outside segment $PQ$ |
| Collinearity Condition | $z_3 = (1 - \lambda)z_1 + \lambda z_2$ | $\lambda \in \mathbb{R}$ |
| Centroid ($G$) | $z_G = \frac{z_1 + z_2 + z_3}{3}$ | Any triangle $A(z_1), B(z_2), C(z_3)$ |
| Incentre ($I$) | $z_I = \frac{a z_1 + b z_2 + c z_3}{a + b + c}$ | $a = |z_2 - z_3|,\; b = |z_3 - z_1|,\; c = |z_1 - z_2|$ |
| Orthocentre ($H$) | $z_H = 3z_G - 2z_O$ | $OG : GH = 1 : 2$; $z_H = z_1 + z_2 + z_3$ when $z_O = 0$ |
| Rotation About Origin | $\frac{z_2}{z_1} = \frac{\|z_2\|}{\|z_1\|} e^{i\theta}$ | $z_1 \neq 0$; $\theta$ anticlockwise; $z_2 = z_1 e^{i\theta}$ if $\|z_1\| = \|z_2\|$ |
| Rotation About $z_0$ | $\frac{z_2 - z_0}{z_1 - z_0} = \frac{\|z_2 - z_0\|}{\|z_1 - z_0\|} e^{i\theta}$ | $z_1 \neq z_0$; $\theta$ anticlockwise; $z_2 - z_0 = (z_1 - z_0)e^{i\theta}$ if equal lengths |

---

## Common Mistakes and JEE Traps

1. **Swapping $m$ and $n$ in the Section Formula:**
   - **Wrong:** Writing $z = \frac{m z_1 + n z_2}{m + n}$ when $C$ divides $PQ$ in the ratio $m : n$.
   - **Right:** Cross-multiply! $m$ multiplies $z_2$ (the far endpoint $Q$) and $n$ multiplies $z_1$ (the near endpoint $P$): $z = \frac{m z_2 + n z_1}{m + n}$.

2. **Assuming $z_H = z_1 + z_2 + z_3$ for EVERY triangle:**
   - **Wrong:** Using $z_H = z_1 + z_2 + z_3$ even when the circumcircle is centered at $z_0 \neq 0$.
   - **Right:** $z_H = z_1 + z_2 + z_3$ holds **only** when the circumcentre is at the origin ($z_O = 0$). Otherwise, use $z_H = z_1 + z_2 + z_3 - 2 z_O$.

3. **Forgetting the length ratio in the Rotation Theorem:**
   - **Wrong:** Writing $z_2 = z_1 e^{i\theta}$ even when $|z_2| \neq |z_1|$.
   - **Right:** Always include $\frac{|z_2|}{|z_1|}$ unless the problem explicitly states that the lengths are equal (e.g., sides of a regular polygon or radii of a circle). Also remember that "stretched by an additional $k$ units" means $|z_{\text{new}}| = |z_{\text{old}}| + k$, not $k |z_{\text{old}}|$.

4. **Missing the second orientation ($\pm\theta$) in polygon problems:**
   - **Wrong:** Using only $+e^{i\theta}$ when finding an adjacent vertex of a regular polygon or equilateral triangle.
   - **Right:** Unless the problem specifies anticlockwise or clockwise order, both $+\theta$ and $-\theta$ are valid, yielding two possible vertices.

---

## Quick Check (Try It Yourself)

1. Point $C(z)$ divides the line segment joining $P(1 + 2i)$ and $Q(4 - i)$ internally in the ratio $2 : 1$. Find $z$.

<details>
<summary>Show Answer & Explanation</summary>

Using the internal section formula $z = \frac{m z_2 + n z_1}{m + n}$ with $z_1 = 1 + 2i$, $z_2 = 4 - i$, $m = 2$, and $n = 1$:

$$z = \frac{2(4 - i) + 1(1 + 2i)}{2 + 1} = \frac{8 - 2i + 1 + 2i}{3} = \frac{9}{3} = 3$$

So $z = 3$.

</details>

2. The vertices $A(z_1), B(z_2), C(z_3)$ of a triangle lie on the circle $|z| = 4$. If $z_1 + z_2 + z_3 = 3 + 6i$, find the centroid $z_G$ and the orthocentre $z_H$ of $\triangle ABC$.

<details>
<summary>Show Answer & Explanation</summary>

The centroid is:

$$z_G = \frac{z_1 + z_2 + z_3}{3} = \frac{3 + 6i}{3} = 1 + 2i$$

Since $A, B, C$ lie on $|z| = 4$, the circumcentre $O$ is at the origin ($z_O = 0$). Using $OG : GH = 1 : 2$, we get:

$$z_H = 3z_G = z_1 + z_2 + z_3 = 3 + 6i$$

</details>

3. The complex number $z = 2i$ is rotated anticlockwise about the origin by $\frac{\pi}{4}$ without changing its modulus. Find the resulting complex number $z'$.

<details>
<summary>Show Answer & Explanation</summary>

Since the modulus does not change ($|z'| = |z|$), Statement 1 of the Rotation Theorem gives:

$$z' = z e^{i\pi/4} = 2i \left(\cos\frac{\pi}{4} + i\sin\frac{\pi}{4}\right) = 2i \left(\frac{1}{\sqrt{2}} + \frac{i}{\sqrt{2}}\right) = \frac{2i + 2i^2}{\sqrt{2}} = -\sqrt{2} + i\sqrt{2}$$

</details>

