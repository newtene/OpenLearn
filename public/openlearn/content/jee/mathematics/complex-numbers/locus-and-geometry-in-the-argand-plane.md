# Locus and Geometry in the Argand Plane

## Introduction

In coordinate geometry, you describe shapes like lines, circles, ellipses, and hyperbolas using two separate variables $x$ and $y$. In the Argand plane, a single complex number $z = x + iy$ captures the entire point $(x, y)$ at once. Because $|z_1 - z_2|$ directly measures distance and $\arg(z - z_1)$ directly measures direction, one compact equation in $z$ can replace pages of Cartesian algebra.

Think of $z$ as a GPS pin on a 2D map: $|z - z_0|$ is the straight-line distance from a landmark $z_0$, while $\arg(z - z_0)$ is the compass bearing from $z_0$. Mastering how to translate between complex equations and geometric figures is a high-yield skill for JEE Main and JEE Advanced, turning tricky algebraic inequalities into simple visual sketches.

**Prerequisites:**
- Cartesian form $z = x + iy$ and conjugate $\bar{z} = x - iy$
- Modulus $|z| = \sqrt{x^2 + y^2}$ and principal argument $\text{Arg}(z) \in (-\pi, \pi]$
- Basic coordinate geometry (lines, circles, conics) and properties of logarithms

---

## Distance Formula in the Argand Plane

If two points $P$ and $Q$ in the Argand plane represent complex numbers $z_1 = x_1 + iy_1$ and $z_2 = x_2 + iy_2$, then the vector $\overrightarrow{QP}$ corresponds to $z_1 - z_2 = (x_1 - x_2) + i(y_1 - y_2)$. Taking the modulus of this difference gives the Euclidean distance between $P$ and $Q$:

![Diagram of a complex number represented on the Argand plane with real and imaginary axes](assets/argand-plane.webp)
*Figure: Representation of a complex number on the Argand plane showing its horizontal real part, vertical imaginary part, modulus, and argument.*

$$
|z_1 - z_2| = \sqrt{(x_1 - x_2)^2 + (y_1 - y_2)^2}
$$

This single formula also gives the **triangle inequality** for any two complex numbers $z_1$ and $z_2$:

$$
||z_1| - |z_2|| \le |z_1 \pm z_2| \le |z_1| + |z_2|
$$

Equality $|z_1 + z_2| = |z_1| + |z_2|$ (or $||z_1| - |z_2|| = |z_1 - z_2|$) holds if and only if the origin, $z_1$, and $z_2$ are collinear with $z_1$ and $z_2$ on the same side of the origin. Equality $||z_1| - |z_2|| = |z_1 + z_2|$ (or $|z_1 - z_2| = |z_1| + |z_2|$) holds if and only if the origin lies between $z_1$ and $z_2$ on the same line.

### Example 1: Minimum Value of a Sum of Distances

Find the minimum value of $|z| + |z - 1|$ for any complex number $z$.

**Idea / Strategy:** Interpret $|z| + |z - 1|$ as the sum of distances from $z$ to $0$ and $1$, or apply the triangle inequality $|a| + |b| \ge |a + b|$ after rewriting $|z - 1| = |1 - z|$.

Using $|z - 1| = |1 - z|$ and the triangle inequality $|z_1| + |z_2| \ge |z_1 + z_2|$:

$$
|z| + |z - 1| = |z| + |1 - z| \ge |z + (1 - z)| = |1| = 1
$$

Geometrically, $z$ lies on the line segment joining $0$ and $1$ when equality holds, so the minimum value is **$1$**.

### Example 2: Minimum Value of $|1 + z| + |1 - z|$

Find the minimum value of $|1 + z| + |1 - z|$ for any complex number $z$.

**Idea / Strategy:** Apply the triangle inequality directly to the two terms $(1 + z)$ and $(1 - z)$ so that $z$ cancels out.

$$
|1 + z| + |1 - z| \ge |(1 + z) + (1 - z)| = |2| = 2
$$

Equality holds whenever $z$ lies on the real segment $[-1, 1]$. Thus, the minimum value is **$2$**.

---

## Locus Related to Modulus $|z|$

### Perpendicular Bisector

**Formula:**

$$
|z - z_1| = |z - z_2|
$$

**Intuition and Derivation:**
The equation says that the distance from $z$ to $z_1$ equals the distance from $z$ to $z_2$. In Euclidean geometry, the set of all points equidistant from two fixed points $A(z_1)$ and $B(z_2)$ is the **perpendicular bisector** of the line segment $AB$.

Algebraically, squaring both sides and using $|w|^2 = w\bar{w}$:

$$
(z - z_1)(\bar{z} - \bar{z}_1) = (z - z_2)(\bar{z} - \bar{z}_2)
$$

$$
z\bar{z} - z\bar{z}_1 - \bar{z}z_1 + |z_1|^2 = z\bar{z} - z\bar{z}_2 - \bar{z}z_2 + |z_2|^2
$$

$$
z(\bar{z}_2 - \bar{z}_1) + \bar{z}(z_2 - z_1) + |z_1|^2 - |z_2|^2 = 0
$$

Because $z\bar{w} + \bar{z}w = 2\operatorname{Re}(z\bar{w})$ is linear in $x$ and $y$, this is always the equation of a straight line perpendicular to the segment joining $z_1$ and $z_2$ and passing through its midpoint $\frac{z_1 + z_2}{2}$.

### Example 3: Locus of $\left|\frac{z - i}{z + i}\right| = 1$

If $\left|\frac{z - i}{z + i}\right| = 1$, find the locus of $z$.

**Idea / Strategy:** Cross-multiply (noting $z \neq -i$) to get $|z - i| = |z - (-i)|$, which is the perpendicular bisector of $i$ and $-i$, or substitute $z = x + iy$ directly.

Since $z + i \neq 0$, we have:

$$
|z - i| = |z + i|
$$

Substituting $z = x + iy$:

$$
|x + i(y - 1)| = |x + i(y + 1)|
$$

Squaring both sides:

$$
x^2 + (y - 1)^2 = x^2 + (y + 1)^2
$$

$$
y^2 - 2y + 1 = y^2 + 2y + 1 \implies 4y = 0 \implies y = 0
$$

The locus of $z$ is the **$x$-axis** (real axis). Notice that $z = -i$ is not on $y = 0$, so no point is excluded.

### Example 4: Logarithmic Inequality Defining a Half-Plane

Find the locus of $z$ satisfying $\log_{0.5} |z - 2| > \log_{0.5} |z - i|$.

**Idea / Strategy:** Because the base $0.5$ lies between $0$ and $1$, $\log_{0.5}(\cdot)$ is a strictly decreasing function, so removing the logarithm **reverses** the inequality sign. Always check the domain of the logarithm!

First, check the domain: the arguments of both logarithms must be strictly positive, so $|z - 2| > 0$ and $|z - i| > 0$, which means:

$$
z \neq 2 + 0i \quad \text{and} \quad z \neq 0 + i
$$

Since the base is $0.5 < 1$, the inequality reverses:

$$
|z - 2| < |z - i|
$$

Substitute $z = x + iy$ and square both sides:

$$
(x - 2)^2 + y^2 < x^2 + (y - 1)^2
$$

$$
x^2 - 4x + 4 + y^2 < x^2 + y^2 - 2y + 1
$$

$$
4x - 2y > 3
$$

Checking the excluded points against $4x - 2y > 3$:
- At $z = 2$ $(2, 0)$: $4(2) - 2(0) = 8 > 3$, so $(2, 0)$ lies inside the half-plane and **must be explicitly excluded**.
- At $z = i$ $(0, 1)$: $4(0) - 2(1) = -2 \not> 3$, so $(0, 1)$ is already outside.

Therefore, the locus is the open half-plane **$4x - 2y > 3$ excluding the point $(2, 0)$** (or $z \neq 2, z \neq i$).

---

### Circle, Disc, and Annulus (Ring)

| Region | Complex Equation / Inequality | Geometric Meaning |
| :--- | :--- | :--- |
| **Circle** | $|z - z_0| = r$ $(r > 0)$ | Circle with center $z_0$ and radius $r$ |
| **Closed Disc** | $|z - z_0| \le r$ $(r > 0)$ | Circle with center $z_0$, radius $r$, and its interior |
| **Open Disc** | $|z - z_0| < r$ $(r > 0)$ | Interior of the circle (boundary excluded) |
| **Exterior of Circle** | $|z - z_0| > r$ $(r > 0)$ | All points strictly outside the circle |
| **Ring / Annulus** | $r_1 \le |z - z_0| \le r_2$ $(0 < r_1 < r_2)$ | Region between two concentric circles centered at $z_0$ |

**Proof:** Writing $z = x + iy$ and $z_0 = x_0 + iy_0$, $|z - z_0| = r$ becomes $\sqrt{(x - x_0)^2 + (y - y_0)^2} = r$, or $(x - x_0)^2 + (y - y_0)^2 = r^2$, which is the standard Cartesian equation of a circle centered at $(x_0, y_0)$ with radius $r$. Replacing $=$ with $\le$ or $\ge$ selects the interior or exterior.

### Example 5: Logarithmic Modulus Inequality

Find the locus of $z$ in the Argand plane satisfying:

$$
\log_{1/2}\left(\frac{|z - 1| + 4}{3|z - 1| - 2}\right) > 1, \quad \text{where } |z - 1| \neq \frac{2}{3}
$$

**Idea / Strategy:** Write $1 = \log_{1/2}(1/2)$, reverse the inequality because the base is $1/2 < 1$, and ensure the argument inside the logarithm is positive.

First, for the logarithm to be defined, we need $\frac{|z - 1| + 4}{3|z - 1| - 2} > 0$. Since $|z - 1| + 4 > 0$ always, this requires:

$$
3|z - 1| - 2 > 0 \implies |z - 1| > \frac{2}{3}
$$

Now rewrite the inequality as:

$$
\log_{1/2}\left(\frac{|z - 1| + 4}{3|z - 1| - 2}\right) > \log_{1/2}\left(\frac{1}{2}\right)
$$

Since base $1/2 < 1$, the inequality reverses:

$$
\frac{|z - 1| + 4}{3|z - 1| - 2} < \frac{1}{2}
$$

Because $3|z - 1| - 2 > 0$, we can multiply both sides by $2(3|z - 1| - 2)$ without flipping the sign:

$$
2|z - 1| + 8 < 3|z - 1| - 2
$$

$$
|z - 1| > 10
$$

Notice that $|z - 1| > 10$ automatically satisfies $|z - 1| > \frac{2}{3}$. Hence, the locus is the **exterior of the circle** $|z - 1| = 10$ (center $(1, 0)$, radius $10$).

### Example 6: Minimum and Maximum of $|z + 1|$ Inside a Disc

If $|z + 3| \le 3$, find the minimum and maximum values of $|z + 1|$.

**Idea / Strategy:** Sketch the closed disc $|z - (-3)| \le 3$ (center $(-3, 0)$, radius $3$) and locate the target point $-1$ $(-1, 0)$ relative to this disc.

- The disc $|z + 3| \le 3$ has center $C(-3, 0)$ and radius $r = 3$.
- The distance from the center $C(-3, 0)$ to the point $A(-1, 0)$ is $CA = |-1 - (-3)| = 2$.
- Since $CA = 2 < r = 3$, the point $A(-1, 0)$ lies **inside** the disc!
- Therefore, $z$ can be chosen right at $z = -1$, making $|z + 1| = 0$. Thus:

$$
\min |z + 1| = 0
$$

- The farthest point on the disc from $A(-1, 0)$ lies on the opposite side of the diameter through $C(-3, 0)$, which is at $z = -6$:

$$
\max |z + 1| = |-6 + 1| = 5 \quad (\text{or } r + CA = 3 + 2 = 5)
$$

Hence, the minimum and maximum values are **$0$ and $5$**, respectively.

---

### Apollonius Circle

**Formula:**

![Family of Apollonius circles defined by constant distance ratios to two fixed foci](assets/apollonian-circles-svg.webp)
*Figure: Apollonius circles formed by points whose ratio of distances to two fixed points is a constant k not equal to 1.*

$$
\left|\frac{z - z_1}{z - z_2}\right| = k \quad (k > 0, \; k \neq 1)
$$

**Intuition and Derivation:**
When $k = 1$, $|z - z_1| = |z - z_2|$ is a straight line (the perpendicular bisector). When $k \neq 1$, the point $z$ is $k$ times as far from $z_1$ as from $z_2$, and its locus bends into a **circle** (called the Apollonius circle).

To prove this algebraically, square both sides:

$$
|z - z_1|^2 = k^2 |z - z_2|^2
$$

$$
(z - z_1)(\bar{z} - \bar{z}_1) = k^2(z - z_2)(\bar{z} - \bar{z}_2)
$$

$$
(1 - k^2)z\bar{z} - (\bar{z}_1 - k^2\bar{z}_2)z - (z_1 - k^2 z_2)\bar{z} + |z_1|^2 - k^2|z_2|^2 = 0
$$

Since $k \neq 1$, divide by $1 - k^2 \neq 0$:

$$
z\bar{z} - \frac{\bar{z}_1 - k^2\bar{z}_2}{1 - k^2}z - \frac{z_1 - k^2 z_2}{1 - k^2}\bar{z} + \frac{|z_1|^2 - k^2|z_2|^2}{1 - k^2} = 0
$$

This has the standard circle form $z\bar{z} + \bar{a}z + a\bar{z} + c = 0$. Furthermore, the two points on the line joining $z_1$ and $z_2$ that divide the segment $z_1 z_2$ **internally** and **externally** in the ratio $k : 1$ are:

$$
z_{\text{int}} = \frac{z_1 + k z_2}{1 + k}, \qquad z_{\text{ext}} = \frac{z_1 - k z_2}{1 - k}
$$

These two points are the **endpoints of a diameter** of the Apollonius circle!

### Example 7: Radius of an Apollonius Circle

If $\left|\frac{z - 2}{z - 3}\right| = 2$ represents a circle, find its radius.

**Idea / Strategy:** Find the two points on the line joining $z_1 = 2$ and $z_2 = 3$ that divide the segment internally and externally in the ratio $2 : 1$; they form the endpoints of a diameter.

Here $z_1 = 2$, $z_2 = 3$, and $k = 2$. The endpoints of the diameter along the real axis are:

$$
z_{\text{int}} = \frac{1 \cdot 2 + 2 \cdot 3}{1 + 2} = \frac{8}{3}, \qquad z_{\text{ext}} = \frac{1 \cdot 2 - 2 \cdot 3}{1 - 2} = \frac{-4}{-1} = 4
$$

So the diameter connects $\left(\frac{8}{3}, 0\right)$ and $(4, 0)$. The radius is half the distance between them:

$$
r = \frac{1}{2}\left|4 - \frac{8}{3}\right| = \frac{1}{2} \cdot \frac{4}{3} = \frac{2}{3}
$$

The radius of the circle is **$\frac{2}{3}$**.

---

### Diameter-Form Circle

**Formula:**

$$
|z - z_1|^2 + |z - z_2|^2 = |z_1 - z_2|^2
$$

**Intuition and Derivation:**
By Thales' theorem, a point $P(z)$ lies on the circle with diameter $AB$ (where $A$ is $z_1$ and $B$ is $z_2$) if and only if $\angle APB = 90^\circ$ (or $P$ coincides with $A$ or $B$). By the Pythagorean theorem in $\triangle APB$:

$$
PA^2 + PB^2 = AB^2 \implies |z - z_1|^2 + |z - z_2|^2 = |z_1 - z_2|^2
$$

### Example 8: Finding $k$ in a Diameter-Form Circle

If the equation $|z - z_1|^2 + |z - z_2|^2 = k$ represents the equation of a circle, where $z_1 = 2 + 3i$ and $z_2 = 4 + 3i$ are the extremities of a diameter, find the value of $k$.

**Idea / Strategy:** Match the given equation directly to the diameter form $|z - z_1|^2 + |z - z_2|^2 = |z_1 - z_2|^2$.

Here $z_1 = 2 + 3i$ and $z_2 = 4 + 3i$, so:

$$
k = |z_1 - z_2|^2 = |(2 + 3i) - (4 + 3i)|^2 = |-2|^2 = 4
$$

Thus, **$k = 4$**.

---

### Ellipse and Line Segment

**Formula:**

![Ellipse showing two foci F1 and F2, center, semi-major axis a, semi-minor axis b, and a point P on the curve](content/jee/mathematics/ellipse/assets/shifted-ellipse.webp)
*Figure: An ellipse with foci F1 and F2: the sum of distances from any point P on the curve to the two foci is constant.*

$$
|z - z_1| + |z - z_2| = c \quad (c > 0)
$$

- If $c > |z_1 - z_2|$, the locus of $z$ is an **ellipse** with foci at $z_1$ and $z_2$, major axis length $2a = c$, and distance between foci $2ae = |z_1 - z_2|$.
- If $c = |z_1 - z_2|$, the locus of $z$ is the **line segment** joining $z_1$ and $z_2$.
- If $c < |z_1 - z_2|$, there is **no locus** (empty set), because by the triangle inequality $|z - z_1| + |z - z_2| \ge |z_1 - z_2|$.

### Example 9: Degenerate Case   Line Segment

If $z$ is a complex number such that $|3z - 2| + |3z + 2| = 4$, find the locus of $z$.

**Idea / Strategy:** Factor out $3$ from inside each modulus so the equation is in the standard form $|z - z_1| + |z - z_2| = c$, then compare $c$ with $|z_1 - z_2|$.

Dividing both sides by $3$:

$$
\left|z - \frac{2}{3}\right| + \left|z + \frac{2}{3}\right| = \frac{4}{3}
$$

Here, the two fixed points are $A\left(\frac{2}{3}, 0\right)$ and $B\left(-\frac{2}{3}, 0\right)$. The distance between them is:

$$
AB = \left|\frac{2}{3} - \left(-\frac{2}{3}\right)\right| = \frac{4}{3}
$$

Since $PA + PB = AB$, the point $P(z)$ must lie on the **line segment** joining $\left(\frac{2}{3}, 0\right)$ and $\left(-\frac{2}{3}, 0\right)$.

### Example 10: Ellipse Region Inequality

Describe the region in the Argand diagram defined by $|z - 1| + |z + 1| \le 4$.

**Idea / Strategy:** Compare the constant $4$ with the distance between the foci $z_1 = 1$ and $z_2 = -1$.

Here $z_1 = 1$, $z_2 = -1$, and $c = 4$. The distance between the foci is:

$$
|z_1 - z_2| = |1 - (-1)| = 2
$$

Since $4 > 2$, the boundary $|z - 1| + |z + 1| = 4$ is an ellipse with foci at $(1, 0)$ and $(-1, 0)$. Because of the $\le$ sign, the inequality represents the **interior and boundary of an ellipse**.

---

### Hyperbola and Pair of Rays

**Formula:**

$$
\big||z - z_1| - |z - z_2|\big| = c \quad (c \ge 0)
$$

- If $0 < c < |z_1 - z_2|$, the locus of $z$ is a **hyperbola** with foci at $z_1$ and $z_2$ and transverse axis length $2a = c$.
- If $c = |z_1 - z_2|$, the locus of $z$ is a **pair of rays** emanating from $z_1$ and $z_2$ along the line joining them (pointing away from each other).
- If $c = 0$, $|z - z_1| = |z - z_2|$ is the **perpendicular bisector** of the segment joining $z_1$ and $z_2$.
- If $c > |z_1 - z_2|$, there is **no locus** (empty set), because $\big||z - z_1| - |z - z_2|\big| \le |z_1 - z_2|$ by the triangle inequality.

### Example 11: Condition for a Hyperbola

Find the values of $k$ for which the equation $|z + i| - |z - i| = k$ represents a hyperbola.

**Idea / Strategy:** Compare $|k|$ with the distance between the foci $z_1 = -i$ and $z_2 = i$.

The distance between the foci $z_1 = -i$ and $z_2 = i$ is:

$$
|z_1 - z_2| = |-i - i| = 2
$$

By the triangle inequality, $\big||z + i| - |z - i|\big| \le 2$. For the equation to represent a hyperbola (specifically, one branch when $k \neq 0$), we need $k^2 < 4$ (i.e., $4 - \frac{16}{k^2} < 0$ in the standard conic reduction), which gives:

$$
-2 < k < 2
$$

*(Note: At $k = 0$, $|z + i| = |z - i|$ reduces to the real axis, while for $0 < |k| < 2$ it is a single branch of a hyperbola.)*

---

## Geometry Related to Argument $\arg(z)$

### Ray from the Origin and Ray from $z_1$

1. **Ray from the origin:** $\arg(z) = \theta$ represents all non-zero points ($z \neq 0$) on the ray starting at the origin $O$ and making an angle $\theta$ with the positive real axis. The origin $O$ itself is excluded because $\arg(0)$ is undefined.
2. **Ray from $z_1$:** $\arg(z - z_1) = \theta$ represents all points ($z \neq z_1$) on the ray starting at $z_1$ and making an angle $\theta$ with the positive direction of the real axis. The initial point $z_1$ is excluded.

### Example 12: Argument Difference with $\arg(4/z)$

If $\arg(z) = \frac{\pi}{4}$, find the value of $\arg(z) - \arg\left(\frac{4}{z}\right)$.

**Idea / Strategy:** Use the quotient property $\arg(a/b) = \arg(a) - \arg(b)$ (up to multiples of $2\pi$, here within principal values) and note that $\arg(4) = 0$ since $4$ is a positive real number.

$$
\arg(z) - \arg\left(\frac{4}{z}\right) = \arg(z) - (\arg(4) - \arg(z))
$$

$$
= 2\arg(z) - \arg(4) = 2\left(\frac{\pi}{4}\right) - 0 = \frac{\pi}{2}
$$

### Example 13: Conjugate Pairs and Arguments

If $z_1, z_2$ and $z_3, z_4$ are two pairs of conjugate complex numbers, find $\arg\left(\frac{z_1}{z_4}\right) + \arg\left(\frac{z_2}{z_3}\right)$.

**Idea / Strategy:** Recall that for a conjugate pair $(z, \bar{z})$, $\arg(\bar{z}) = -\arg(z)$, so $\arg(z_1) + \arg(z_2) = 0$ and $\arg(z_3) + \arg(z_4) = 0$.

$$
\arg\left(\frac{z_1}{z_4}\right) + \arg\left(\frac{z_2}{z_3}\right) = (\arg z_1 - \arg z_4) + (\arg z_2 - \arg z_3)
$$

$$
= (\arg z_1 + \arg z_2) - (\arg z_3 + \arg z_4) = 0 - 0 = 0
$$

### Example 14: Sketching an Argument Inequality Region

Sketch the region given by $\text{Arg}(z - 1 - i) \ge \frac{\pi}{3}$.

**Idea / Strategy:** Rewrite $z - 1 - i = z - (1 + i)$. Remember that principal argument $\text{Arg}(w)$ is always bounded by $(-\pi, \pi]$, so $\text{Arg}(z - 1 - i) \ge \frac{\pi}{3}$ actually means $\frac{\pi}{3} \le \text{Arg}(z - 1 - i) \le \pi$.

- Locate the vertex at $z_1 = 1 + i$, i.e., $(1, 1)$ (excluded from the region because $\text{Arg}(0)$ is undefined).
- Draw the boundary ray $\text{Arg}(z - 1 - i) = \frac{\pi}{3}$ starting at $(1, 1)$ at an angle $\frac{\pi}{3}$ above the horizontal.
- Draw the upper boundary ray $\text{Arg}(z - 1 - i) = \pi$, which is the horizontal ray extending **leftward** from $(1, 1)$ (parallel to the negative real axis).
- The required region is the **angular sector (wedge)** swept counterclockwise from the ray at $\frac{\pi}{3}$ to the ray at $\pi$ (including both boundary rays, excluding the vertex $(1, 1)$).

### Example 15: Intersection of a Disc and an Argument Region

Sketch the region given by $|z| \le 5$ and $\text{Arg}(z - i - 1) > \frac{\pi}{6}$.

**Idea / Strategy:** Graph both regions separately on the same Argand plane and take their intersection.

- $|z| \le 5$ is the closed disc centered at the origin $(0, 0)$ with radius $5$.
- $\text{Arg}(z - (1 + i)) > \frac{\pi}{6}$ means $\frac{\pi}{6} < \text{Arg}(z - (1 + i)) \le \pi$. This is the angular sector with vertex $(1, 1)$ bounded below (strictly, dashed line) by the ray at angle $\frac{\pi}{6}$ and bounded above (solid line, since $\text{Arg} = \pi$ is included) by the horizontal ray going left from $(1, 1)$.
- The intersection is the **shaded portion of the disc $|z| \le 5$** lying inside this angular sector (with the $\frac{\pi}{6}$ ray and vertex $(1, 1)$ excluded, and the horizontal ray at $\pi$ and circular boundary included).

---

### Circular Arc

**Formula:**

![Inscribed angle theorem on a circle](content/jee/mathematics/circle/assets/inscribed-angle.webp)
*Figure: An inscribed angle on a circular arc is half the central angle subtended by the same chord.*

$$\text{Arg}\left(\frac{z - z_1}{z - z_2}\right) = \theta \quad (\theta \neq 0, \pi)$$

**Intuition and Derivation:**
Recall that $\text{Arg}\left(\frac{z - z_1}{z - z_2}\right) = \arg(z - z_1) - \arg(z - z_2)$ is the directed angle from the vector $\overrightarrow{z_2 z}$ to the vector $\overrightarrow{z_1 z}$. By the inscribed angle theorem, the set of points $z$ from which the chord joining $z_1$ and $z_2$ subtends a constant directed angle $\theta$ is a **circular arc** with endpoints $z_1$ and $z_2$ (excluding $z_1$ and $z_2$ themselves):

- If $0 < \theta < \frac{\pi}{2}$, the locus is the **major arc** (on one side of line $z_1 z_2$).
- If $\theta = \pm \frac{\pi}{2}$, the locus is a **semicircle** with diameter $z_1 z_2$.
- If $\frac{\pi}{2} < |\theta| < \pi$, the locus is a **minor arc**.

### Example 16: Length of a Circular Arc

Find the length of the arc given by $\text{Arg}\left(\frac{z - 1}{z + 2i}\right) = \frac{\pi}{3}$.

**Idea / Strategy:** Identify the endpoints of the chord $z_1 = 1$ $(1, 0)$ and $z_2 = -2i$ $(0, -2)$, find the chord length, use the inscribed angle $\frac{\pi}{3}$ to find the circle's radius $r$, and determine whether the arc is major or minor to get the central angle.

1. **Chord length:** The endpoints are $A(1, 0)$ and $B(0, -2)$. The length of chord $AB$ is:

$$AB = |1 - (-2i)| = |1 + 2i| = \sqrt{1^2 + 2^2} = \sqrt{5}$$

2. **Radius of the circle:** An inscribed angle of $\frac{\pi}{3}$ subtends half the chord $\frac{AB}{2} = \frac{\sqrt{5}}{2}$ from the center's perpendicular bisector, so:

$$\frac{AB / 2}{r} = \sin\left(\frac{\pi}{3}\right) \implies \frac{\sqrt{5}/2}{r} = \frac{\sqrt{3}}{2} \implies r = \sqrt{\frac{5}{3}}$$

3. **Central angle of the arc:** Since the inscribed angle is $\frac{\pi}{3} < \frac{\pi}{2}$, the locus is the **major arc**. The minor arc subtends a central angle of $2 \cdot \frac{\pi}{3} = \frac{2\pi}{3}$, so the major arc subtends a central angle of:

$$\phi = 2\pi - \frac{2\pi}{3} = \frac{4\pi}{3}$$

4. **Arc length:**

$$\text{Length of arc} = r \phi = \sqrt{\frac{5}{3}} \cdot \frac{4\pi}{3} = \frac{4\pi}{3}\sqrt{\frac{5}{3}}$$

---

## Quick Formula Summary

| Concept | Formula | Condition / Domain |
| :--- | :--- | :--- |
| **Distance** | $d = \|z_1 - z_2\|$ | Any $z_1, z_2 \in \mathbb{C}$ |
| **Perpendicular Bisector** | $\|z - z_1\| = \|z - z_2\|$ | $z_1 \neq z_2$ |
| **Circle** | $\|z - z_0\| = r$ | Center $z_0$, radius $r > 0$ |
| **Closed Disc** | $\|z - z_0\| \le r$ | Center $z_0$, radius $r > 0$ |
| **Annulus (Ring)** | $r_1 \le \|z - z_0\| \le r_2$ | Concentric circles, $0 < r_1 < r_2$ |
| **Apollonius Circle** | $\left\|\frac{z - z_1}{z - z_2}\right\| = k$ | $k > 0, \; k \neq 1, \; z \neq z_2$ |
| **Diameter-Form Circle** | $\|z - z_1\|^2 + \|z - z_2\|^2 = \|z_1 - z_2\|^2$ | Diameter endpoints $z_1, z_2$ |
| **Ellipse** | $\|z - z_1\| + \|z - z_2\| = c$ | $c > \|z_1 - z_2\|$ |
| **Line Segment** | $\|z - z_1\| + \|z - z_2\| = c$ | $c = \|z_1 - z_2\|$ |
| **Hyperbola** | $\big\|\|z - z_1\| - \|z - z_2\|\big\| = c$ | $0 < c < \|z_1 - z_2\|$ |
| **Pair of Rays** | $\big\|\|z - z_1\| - \|z - z_2\|\big\| = c$ | $c = \|z_1 - z_2\|$ |
| **Ray from Origin** | $\arg(z) = \theta$ | $z \neq 0$ |
| **Ray from $z_1$** | $\arg(z - z_1) = \theta$ | $z \neq z_1$ |
| **Circular Arc** | $\text{Arg}\left(\frac{z - z_1}{z - z_2}\right) = \theta$ | $\theta \neq 0, \pi$; $z \neq z_1, z_2$ |

---

## Common Mistakes and JEE Traps

| Trap | Wrong Approach | Correct Approach |
| :--- | :--- | :--- |
| **Forgetting domain exclusions in $\log$ or ratios** | Writing $\log_{0.5}\|z-2\| > \log_{0.5}\|z-i\| \implies 4x - 2y > 3$ as the full answer. | Always exclude points where the $\log$ argument is $0$ ($z \neq 2, z \neq i$). Since $(2, 0)$ satisfies $4x - 2y > 3$, it must be explicitly removed. |
| **Confusing ellipse vs. line segment** | Assuming $\|z - z_1\| + \|z - z_2\| = c$ is always an ellipse. | First compare $c$ with $\|z_1 - z_2\|$. If $c = \|z_1 - z_2\|$, it collapses to a **line segment**; if $c < \|z_1 - z_2\|$, it is empty. |
| **Using $\min\|z - a\| = \|r - d\|$ blindly** | Saying $\min\|z + 1\| = 3 - 2 = 1$ for $\|z + 3\| \le 3$. | That formula only gives the distance to the *boundary* circle $\|z + 3\| = 3$. For a *disc* $\|z + 3\| \le 3$ containing $-1$ inside, the minimum is **$0$**. |
| **Major vs. minor arc in $\text{Arg}\left(\frac{z - z_1}{z - z_2}\right) = \theta$** | Using central angle $2\theta$ for arc length when $\theta < \pi/2$. | When $0 < \theta < \pi/2$, the locus is the **major arc**, whose central angle is $2\pi - 2\theta$, not $2\theta$. |

---

## Quick Check (Try It Yourself)

**1.** Find the locus of $z$ in the Argand plane if $|z - 2 + i| = |z + 1 - 3i|$.

<details>
<summary>Show Answer & Explanation</summary>

Rewrite as $|z - (2 - i)| = |z - (-1 + 3i)|$. This is the **perpendicular bisector** of the line segment joining $A(2, -1)$ and $B(-1, 3)$.

Squaring $(x - 2)^2 + (y + 1)^2 = (x + 1)^2 + (y - 3)^2$:

$$x^2 - 4x + 4 + y^2 + 2y + 1 = x^2 + 2x + 1 + y^2 - 6y + 9$$

$$6x - 8y + 5 = 0$$

</details>

**2.** Find the center and radius of the circle $\left|\frac{z - 1}{z - 4}\right| = 2$.

<details>
<summary>Show Answer & Explanation</summary>

The endpoints of the diameter along the real axis divide the segment joining $z_1 = 1$ and $z_2 = 4$ internally and externally in the ratio $2 : 1$:

$$z_{\text{int}} = \frac{1 \cdot 1 + 2 \cdot 4}{1 + 2} = 3, \qquad z_{\text{ext}} = \frac{1 \cdot 1 - 2 \cdot 4}{1 - 2} = 7$$

So the **center** is $\frac{3 + 7}{2} = 5$ (i.e., $(5, 0)$) and the **radius** is $\frac{7 - 3}{2} = 2$.

</details>

**3.** What does the equation $|z - 3i| + |z + 3i| = 6$ represent in the Argand plane?

<details>
<summary>Show Answer & Explanation</summary>

Here $z_1 = 3i$ and $z_2 = -3i$, so $|z_1 - z_2| = |3i - (-3i)| = 6$. Since the constant on the right-hand side equals $|z_1 - z_2|$, the locus is the **line segment** along the imaginary axis joining $(0, -3)$ and $(0, 3)$.

</details>

