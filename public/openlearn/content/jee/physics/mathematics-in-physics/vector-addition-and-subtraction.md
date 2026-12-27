## Introduction

Imagine walking $3\text{ km}$ East and then $4\text{ km}$ North. Your total distance walked is $7\text{ km}$, yet you are only $5\text{ km}$ away from your starting point. Why doesn't $3 + 4$ equal $7$ here? Because displacement has both magnitude and direction it is a **vector**, not a simple number (scalar).

In physics, quantities like displacement, velocity, force, and acceleration all combine according to the rules of **vector addition and subtraction** rather than ordinary arithmetic. Whether you are finding the net force on a block, calculating how a boat crosses a flowing river, or determining the change in velocity of a turning car, you need to know how to add and subtract vectors both geometrically and algebraically.

Before starting this lesson, you should be comfortable with:

- Basic right-triangle trigonometry ($\sin\theta$, $\cos\theta$, $\tan\theta$) and the Pythagorean theorem.
- Standard trigonometric identities, especially $1 + \cos\theta = 2\cos^2(\theta/2)$ and $1 - \cos\theta = 2\sin^2(\theta/2)$.
- The definition of a vector, parallel shifting of a vector, and finding the angle $\theta$ ($0 \le \theta \le \pi$) between two vectors placed tail-to-tail.

---

## Geometric Laws of Vector Addition

Adding two vectors $\vec{A}$ and $\vec{B}$ gives a single equivalent vector called the **resultant vector** $\vec{R} = \vec{A} + \vec{B}$. Geometrically, there are two equivalent ways to construct $\vec{R}$.

### Triangle Law of Vector Addition

If you walk along vector $\vec{A}$ and then immediately continue along vector $\vec{B}$, your net displacement is the straight arrow from where you started to where you finished. This gives the **Triangle Law**:

![Triangle law diagram showing vector a placed head-to-tail with vector b and the resultant vector a + b](assets/triangle-law-vector-addition.webp)
*Figure: Geometric addition of vectors a and b using the head-to-tail triangle method to form the resultant vector a + b.*

If two vectors are represented by two sides of a triangle taken in the same order (tail-to-head), then their sum or resultant vector $\vec{R} = \vec{A} + \vec{B}$ is given by the third side of the triangle taken in the opposite order (from the tail of the first vector to the head of the second vector).

To apply this method:

1. Keep vector $\vec{A}$ fixed.
2. Shift vector $\vec{B}$ parallel to itself (which does not change the vector) until the tail of $\vec{B}$ touches the head of $\vec{A}$.
3. Draw the resultant $\vec{R}$ from the tail of $\vec{A}$ to the head of $\vec{B}$.

### Parallelogram Law of Vector Addition

When two forces pull on the same object at a single point, both vectors naturally start from the same tail. Instead of shifting one vector to the head of the other, you can use the **Parallelogram Law**:

![Parallelogram law diagram showing two vectors starting from a common point with their resultant along the diagonal](content/jee/mathematics/vector-algebra/assets/parallelogram-law.webp)
*Figure: Parallelogram law of vector addition showing two adjacent vectors starting from a common tail and their resultant vector along the diagonal.*

If two vectors $\vec{A}$ and $\vec{B}$ are represented by two adjacent sides of a parallelogram directed away from their common point, then their sum $\vec{R} = \vec{A} + \vec{B}$ is given by the diagonal of the parallelogram passing through that common point.

In a parallelogram $ABCD$ where $\vec{AB} = \vec{A}$ and $\vec{AD} = \vec{B}$, the diagonal $\vec{AC}$ gives the resultant:

$$
\vec{AB} + \vec{AD} = \vec{AC} \implies \vec{A} + \vec{B} = \vec{R}
$$

Notice that the opposite side $\vec{BC}$ is parallel and equal to $\vec{AD}$, so the Parallelogram Law and the Triangle Law always produce the exact same resultant vector.

---

## Analytical Derivation of Resultant Magnitude and Direction

Drawing triangles to scale works for rough estimates, but in physics problems we need exact formulas for the length (magnitude) and angle (direction) of $\vec{R}$. We can derive both using a single right-angled triangle.

### Deriving the Magnitude $|\vec{R}|$

Suppose $\vec{A}$ and $\vec{B}$ are placed tail-to-head with an angle $\theta$ between them (remember that $\theta$ is the angle between $\vec{A}$'s forward extension and $\vec{B}$). Drop a perpendicular from the head of $\vec{B}$ down to the extended line of $\vec{A}$.

This forms a large right-angled triangle whose:

- **Base** has length $A + B\cos\theta$ (the length of $\vec{A}$ plus the horizontal projection of $\vec{B}$).
- **Height** has length $B\sin\theta$ (the vertical projection of $\vec{B}$).
- **Hypotenuse** is the resultant length $|\vec{R}|$.

Applying the Pythagorean theorem to this right-angled triangle gives:

$$
|\vec{R}| = |\vec{A} + \vec{B}| = \sqrt{(A + B\cos\theta)^2 + (B\sin\theta)^2}
$$

Expanding the squared terms inside the square root:

$$
|\vec{R}| = \sqrt{A^2 + B^2\cos^2\theta + 2AB\cos\theta + B^2\sin^2\theta}
$$

Factoring $B^2$ from the trigonometric terms and using $\cos^2\theta + \sin^2\theta = 1$:

$$
|\vec{R}| = \sqrt{A^2 + B^2(\cos^2\theta + \sin^2\theta) + 2AB\cos\theta}
$$

$$
|\vec{R}| = \sqrt{A^2 + B^2 + 2AB\cos\theta}
$$

Here, $\theta$ is the angle between $\vec{A}$ and $\vec{B}$.

### Deriving the Direction ($\alpha$ and $\beta$)

From the same right-angled triangle, if the resultant $\vec{R}$ makes an angle $\alpha$ with vector $\vec{A}$, the ratio of the opposite side (height) to the adjacent side (base) gives:

$$
\tan\alpha = \frac{B\sin\theta}{A + B\cos\theta}
$$

Similarly, if $\vec{R}$ makes an angle $\beta$ with vector $\vec{B}$ (so $\alpha + \beta = \theta$), swapping the roles of $A$ and $B$ gives:

$$
\tan\beta = \frac{A\sin\theta}{B + A\cos\theta}
$$

---

## Properties of Vector Addition

Vector addition shares key algebraic properties with ordinary numbers, with one crucial physical restriction:

- **Commutative Law:** The order in which you add two vectors does not matter:

$$
\vec{A} + \vec{B} = \vec{B} + \vec{A}
$$

- **Associative Law:** When adding three or more vectors, how you group them does not matter:

$$
\vec{A} + (\vec{B} + \vec{C}) = (\vec{A} + \vec{B}) + \vec{C}
$$

- **Physical Homogeneity:** Only vectors representing the **same physical quantity** can be added. For example, you can add two forces or two velocities, but adding a force vector to a velocity vector is meaningless.

---

## Special Cases of Vector Addition

Recognizing a few common angles and magnitudes saves significant calculation time.

### Maximum Resultant ($\theta = 0^\circ$)

When $\vec{A}$ and $\vec{B}$ are parallel ($\theta = 0^\circ$), $\cos 0^\circ = 1$. The resultant reaches its maximum possible magnitude:

$$
R_{\max} = |\vec{A} + \vec{B}|_{\max} = \sqrt{A^2 + B^2 + 2AB(1)} = \sqrt{(A + B)^2} = A + B
$$

The direction of $\vec{R}_{\max}$ is along both $\vec{A}$ and $\vec{B}$.

### Minimum Resultant ($\theta = 180^\circ$)

When $\vec{A}$ and $\vec{B}$ are antiparallel ($\theta = 180^\circ$), $\cos 180^\circ = -1$. The resultant reaches its minimum possible magnitude:

$$
R_{\min} = |\vec{A} + \vec{B}|_{\min} = \sqrt{A^2 + B^2 + 2AB(-1)} = \sqrt{(A - B)^2} = |A - B|
$$

The direction of $\vec{R}_{\min}$ is along the vector with the larger magnitude. For any angle $\theta$, the resultant magnitude always lies in the range:

$$
|A - B| \le R \le A + B
$$

### Perpendicular Vectors ($\theta = 90^\circ$)

When $\vec{A}$ and $\vec{B}$ are perpendicular ($\theta = 90^\circ$), $\cos 90^\circ = 0$, so the formula simplifies to the Pythagorean theorem.

Consider two forces of $3\text{ N}$ and $4\text{ N}$ acting at $90^\circ$ to each other:

$$
R = \sqrt{3^2 + 4^2 + 2(3)(4)\cos 90^\circ} = \sqrt{3^2 + 4^2} = 5\text{ N}
$$

To find the angle $\alpha$ that the $5\text{ N}$ resultant makes with the $4\text{ N}$ force:

$$
\tan\alpha = \frac{3}{4} \implies \alpha = \tan^{-1}\left(\frac{3}{4}\right) = 37^\circ
$$

Thus, the resultant force has magnitude $5\text{ N}$ acting at $37^\circ$ from the $4\text{ N}$ force.

### Equal-Magnitude Vectors ($|\vec{A}| = |\vec{B}| = a$)

When two vectors have equal magnitude $a$ and an angle $\theta$ between them, symmetry dictates that the resultant lies directly along the **angle bisector** of $\vec{A}$ and $\vec{B}$ (making an angle $\theta/2$ with each). Substituting $A = B = a$ into the magnitude formula:

$$
|\vec{R}| = \sqrt{a^2 + a^2 + 2a^2\cos\theta} = \sqrt{2a^2(1 + \cos\theta)}
$$

Using the identity $1 + \cos\theta = 2\cos^2(\theta/2)$:

$$
|\vec{R}| = |\vec{A} + \vec{B}| = \sqrt{4a^2\cos^2\left(\frac{\theta}{2}\right)} = 2a\cos\left(\frac{\theta}{2}\right)
$$

A particularly famous special case occurs at $\theta = 120^\circ$:

$$
R = 2a\cos\left(\frac{120^\circ}{2}\right) = 2a\cos 60^\circ = 2a\left(\frac{1}{2}\right) = a
$$

So when two equal vectors of magnitude $a$ are inclined at $120^\circ$, their resultant also has magnitude $a$ ($|\vec{A} + \vec{B}| = |\vec{A}| = |\vec{B}| = a$).

### Non-Coplanar Vectors Giving Zero Resultant

Three vectors lying in the same plane can add up to zero if they form a closed triangle. However, if three vectors are **non-coplanar** (not in the same plane), the sum of any two lies in their plane, and the third vector points out of that plane so it can never cancel the first two. Therefore, the resultant of three non-coplanar vectors can never be zero; the **minimum number of non-coplanar vectors whose sum can be zero is four**.

| Condition | Angle $\theta$ | Resultant Magnitude $R$ | Resultant Direction |
| :--- | :--- | :--- | :--- |
| Parallel vectors | $0^\circ$ | $A + B$ ($R_{\max}$) | Along both vectors |
| Antiparallel vectors | $180^\circ$ | $\lvert A - B \rvert$ ($R_{\min}$) | Along the larger vector |
| Perpendicular vectors | $90^\circ$ | $\sqrt{A^2 + B^2}$ | $\tan\alpha = B/A$ from $\vec{A}$ |
| Equal magnitudes ($\lvert\vec{A}\rvert = \lvert\vec{B}\rvert = a$) | $\theta$ | $2a\cos(\theta/2)$ | Along angle bisector ($\theta/2$) |
| Equal magnitudes at $120^\circ$ | $120^\circ$ | $a$ | Along angle bisector ($60^\circ$) |

---

## Polygon Law of Vector Addition

When you need to add more than two vectors, you simply extend the Triangle Law head-to-tail:

![Polygon law diagram showing vectors a, b, c, and d placed head-to-tail and their resultant closing side](assets/polygon-law-vector-addition.webp)
*Figure: Polygon law of vector addition showing vectors a, b, c, and d arranged head-to-tail with the resultant vector closing the polygon.*

If several vectors are represented by the sides of a polygon taken in the same order, then their resultant vector is represented by the closing side of the polygon taken in the opposite order.

For four vectors $\vec{A}$, $\vec{B}$, $\vec{C}$, and $\vec{D}$ placed head-to-tail, the closing side from the tail of $\vec{A}$ to the head of $\vec{D}$ gives:

$$
\vec{R} = \vec{A} + \vec{B} + \vec{C} + \vec{D}
$$

Two important consequences follow from the Polygon Law:

1. **Closed Polygon:** If all vectors taken in the same order form a closed polygon meaning the head of the last vector coincides with the tail of the first vector then their resultant is a **null vector** ($\vec{0}$). For five such vectors:

$$
\vec{A} + \vec{B} + \vec{C} + \vec{D} + \vec{E} = \vec{0}
$$

2. **Symmetry of $n$ Equal Coplanar Vectors:** If $n$ coplanar vectors of equal magnitude are arranged at equal angles of separation ($360^\circ / n$ between adjacent vectors), they naturally form a closed regular polygon when placed head-to-tail, so their resultant is **always zero**.

---

## Subtraction of Two Vectors

Vector subtraction is not a brand-new operation it is simply vector addition with a reversed vector.

To subtract $\vec{B}$ from $\vec{A}$, we treat $\vec{A} - \vec{B}$ as the sum of $\vec{A}$ and the negative vector $-\vec{B}$ (which has the same magnitude as $\vec{B}$ but points in the opposite direction):

$$
\vec{A} - \vec{B} = \vec{A} + (-\vec{B})
$$

### Magnitude and Direction of $\vec{A} - \vec{B}$

If the angle between $\vec{A}$ and $\vec{B}$ is $\theta$, then reversing $\vec{B}$ to form $-\vec{B}$ changes the angle between $\vec{A}$ and $-\vec{B}$ to $\pi - \theta$ (or $180^\circ - \theta$).

Substituting $\pi - \theta$ into our vector addition magnitude formula and using $\cos(\pi - \theta) = -\cos\theta$:

$$
|\vec{A} - \vec{B}| = \sqrt{A^2 + B^2 + 2AB\cos(\pi - \theta)} = \sqrt{A^2 + B^2 - 2AB\cos\theta}
$$

Similarly, substituting $\pi - \theta$ into the direction formula and using $\sin(\pi - \theta) = \sin\theta$ gives the angle $\alpha$ that $\vec{A} - \vec{B}$ makes with $\vec{A}$:

$$
\tan\alpha = \frac{B\sin(\pi - \theta)}{A + B\cos(\pi - \theta)} = \frac{B\sin\theta}{A - B\cos\theta}
$$

### Properties and Parallelogram Diagonals

Unlike vector addition, vector subtraction is **neither commutative nor associative**:

- **Non-commutative:** $\vec{A} - \vec{B} \neq \vec{B} - \vec{A}$ (they have the same magnitude but opposite directions).
- **Non-associative:** $(\vec{A} - \vec{B}) - \vec{C} \neq \vec{A} - (\vec{B} - \vec{C})$.

In a parallelogram formed by adjacent vectors $\vec{A}$ and $\vec{B}$ starting from a common tail:

- One diagonal (from the common tail to the opposite corner) represents the sum $\vec{A} + \vec{B}$.
- The other diagonal (from the head of $\vec{B}$ to the head of $\vec{A}$) represents the difference $\vec{A} - \vec{B}$.

### Equal-Magnitude Difference and Change in a Vector

If two vectors have equal magnitude $|\vec{A}| = |\vec{B}| = a$ and an angle $\theta$ between them, their difference magnitude is:

$$
|\vec{A} - \vec{B}| = \sqrt{a^2 + a^2 - 2a^2\cos\theta} = \sqrt{2a^2(1 - \cos\theta)}
$$

Using $1 - \cos\theta = 2\sin^2(\theta/2)$:

$$
|\vec{A} - \vec{B}| = \sqrt{4a^2\sin^2\left(\frac{\theta}{2}\right)} = 2a\sin\left(\frac{\theta}{2}\right)
$$

At the special angle $\theta = 60^\circ$:

$$
|\vec{A} - \vec{B}| = 2a\sin\left(\frac{60^\circ}{2}\right) = 2a\sin 30^\circ = a
$$

So $|\vec{A} - \vec{B}| = |\vec{A}| = |\vec{B}| = a$ when $\theta = 60^\circ$.

In kinematics and dynamics, finding the **change in a vector physical quantity** always means subtracting the initial vector from the final vector:

$$
\Delta\vec{V} = \vec{V}_{\text{final}} - \vec{V}_{\text{initial}}
$$

---

## Progressive Worked Examples

### Example 1: Possible Resultants of Displacement Vectors

The magnitudes of pairs of displacement vectors are given below. Which pair **cannot** be added to give a resultant vector of magnitude $13\text{ cm}$?

- (A) $4\text{ cm}, 16\text{ cm}$
- (B) $20\text{ cm}, 7\text{ cm}$
- (C) $1\text{ cm}, 15\text{ cm}$
- (D) $6\text{ cm}, 8\text{ cm}$

**Idea / Strategy:** The resultant magnitude $R$ of two vectors with magnitudes $A$ and $B$ must always lie between their minimum possible resultant $|A - B|$ and their maximum possible resultant $A + B$. Check whether $13\text{ cm}$ falls inside $[|A - B|, A + B]$ for each pair.

For each option, we compute the allowed range $|A - B| \le R \le A + B$:

- **(A) $4\text{ cm}, 16\text{ cm}$:** $|16 - 4| = 12\text{ cm}$ and $16 + 4 = 20\text{ cm}$. Since $12 \le 13 \le 20$, $13\text{ cm}$ is possible.
- **(B) $20\text{ cm}, 7\text{ cm}$:** $|20 - 7| = 13\text{ cm}$ and $20 + 7 = 27\text{ cm}$. Since $13 \le 13 \le 27$, $13\text{ cm}$ is possible (at $\theta = 180^\circ$).
- **(C) $1\text{ cm}, 15\text{ cm}$:** $|15 - 1| = 14\text{ cm}$ and $15 + 1 = 16\text{ cm}$. Since $13 < 14$, $13\text{ cm}$ lies outside the range $[14\text{ cm}, 16\text{ cm}]$ and is **impossible**.
- **(D) $6\text{ cm}, 8\text{ cm}$:** $|8 - 6| = 2\text{ cm}$ and $8 + 6 = 14\text{ cm}$. Since $2 \le 13 \le 14$, $13\text{ cm}$ is possible.

Therefore, the correct answer is **(C)**.

---

### Example 2: Parallelogram Diagonal Identity

For a parallelogram $ABCD$, prove that $\vec{AC} + \vec{BD} = 2\vec{BC}$.

**Idea / Strategy:** Express both diagonals $\vec{AC}$ and $\vec{BD}$ in terms of the sides of the parallelogram using the Triangle Law, then use the fact that opposite sides of a parallelogram have equal magnitude and opposite (or parallel) directions.

Applying the Triangle Law to $\triangle ABC$ and $\triangle BCD$:

$$
\vec{AC} = \vec{AB} + \vec{BC}
$$

$$
\vec{BD} = \vec{BC} + \vec{CD}
$$

Adding these two equations together:

$$
\vec{AC} + \vec{BD} = \vec{AB} + \vec{BC} + \vec{BC} + \vec{CD} = \vec{AB} + 2\vec{BC} + \vec{CD}
$$

Since $ABCD$ is a parallelogram, side $\vec{CD}$ is equal in length and opposite in direction to $\vec{AB}$, which means $\vec{CD} = -\vec{AB}$. Substituting this in:

$$
\vec{AC} + \vec{BD} = \vec{AB} + 2\vec{BC} - \vec{AB} = 2\vec{BC}
$$

Hence proved.

---

### Example 3: Resultant Perpendicular to One Vector

The resultant $\vec{R}$ of two velocity vectors $\vec{A}$ and $\vec{B}$ is perpendicular to $\vec{A}$. The magnitude of the resultant $|\vec{R}|$ is equal to half the magnitude of $\vec{B}$. Find the angle between $\vec{A}$ and $\vec{B}$.

**Idea / Strategy:** Sketch the Triangle Law right-angled triangle formed by $\vec{A}$, $\vec{B}$, and $\vec{R}$. Use right-triangle trigonometry to find the interior angle $\phi$ opposite $\vec{R}$, then relate $\phi$ to the exterior angle between $\vec{A}$ and $\vec{B}$.

Since $\vec{R} = \vec{A} + \vec{B}$ is perpendicular to $\vec{A}$, the vectors $\vec{A}$, $\vec{B}$, and $\vec{R}$ form a right-angled triangle with:

- Base = $A$
- Height = $R$
- Hypotenuse = $B$

Let $\phi$ be the interior angle between $\vec{A}$ and $\vec{B}$ inside this triangle (so the true tail-to-tail angle between $\vec{A}$ and $\vec{B}$ is $180^\circ - \phi$). From the right triangle:

$$
\sin\phi = \frac{R}{B}
$$

Given that $R = \frac{B}{2}$:

$$
\sin\phi = \frac{B/2}{B} = \frac{1}{2} \implies \phi = 30^\circ
$$

The angle between $\vec{A}$ and $\vec{B}$ (when placed tail-to-tail) is the supplement of $\phi$:

$$
\theta = 180^\circ - 30^\circ = 150^\circ
$$

---

### Example 4: Sum and Difference of Two Unit Vectors

If the sum of two unit vectors is also a unit vector, find the magnitude of their difference.

**Idea / Strategy:** Use the vector addition magnitude formula with $|\hat{A}| = |\hat{B}| = 1$ and $|\hat{R}| = 1$ to solve for $\cos\theta$, then substitute $\cos\theta$ into the vector subtraction magnitude formula.

Let $\hat{A}$ and $\hat{B}$ be the two unit vectors ($|\hat{A}| = |\hat{B}| = 1$) and $\theta$ be the angle between them. Since their sum $\hat{R} = \hat{A} + \hat{B}$ is also a unit vector, $|\hat{R}| = 1$:

$$
1 = \sqrt{|\hat{A}|^2 + |\hat{B}|^2 + 2|\hat{A}||\hat{B}|\cos\theta}
$$

$$
1 = \sqrt{1^2 + 1^2 + 2(1)(1)\cos\theta}
$$

Squaring both sides:

$$
1 = 2 + 2\cos\theta \implies \cos\theta = -\frac{1}{2}
$$

Now, substitute $\cos\theta = -\frac{1}{2}$ into the magnitude formula for the difference $|\hat{A} - \hat{B}|$:

$$
|\hat{A} - \hat{B}| = \sqrt{|\hat{A}|^2 + |\hat{B}|^2 - 2|\hat{A}||\hat{B}|\cos\theta}
$$

$$
|\hat{A} - \hat{B}| = \sqrt{1 + 1 - 2(1)(1)\left(-\frac{1}{2}\right)} = \sqrt{2 + 1} = \sqrt{3}
$$

The magnitude of their difference is $\sqrt{3}$.

---

## Quick Formula Summary

Here is a reference table of the core formulas for vector addition and subtraction, assuming $\theta$ is the angle between $\vec{A}$ and $\vec{B}$ placed tail-to-tail.

| Quantity | Formula | Meaning / Units |
| :--- | :--- | :--- |
| Resultant magnitude (addition) | $\lvert\vec{R}\rvert = \sqrt{A^2 + B^2 + 2AB\cos\theta}$ | Magnitude of $\vec{A} + \vec{B}$; same units as $\vec{A}, \vec{B}$ |
| Resultant direction (addition) | $\tan\alpha = \dfrac{B\sin\theta}{A + B\cos\theta}$ | Angle $\alpha$ made by $\vec{A} + \vec{B}$ with $\vec{A}$ (radians or degrees) |
| Range of resultant | $\lvert A - B\rvert \le R \le A + B$ | $R_{\min}$ at $\theta = 180^\circ$; $R_{\max}$ at $\theta = 0^\circ$ |
| Equal-vector sum ($\lvert\vec{A}\rvert = \lvert\vec{B}\rvert = a$) | $\lvert\vec{A} + \vec{B}\rvert = 2a\cos(\theta/2)$ | Directed along angle bisector; equals $a$ at $\theta = 120^\circ$ |
| Difference magnitude (subtraction) | $\lvert\vec{A} - \vec{B}\rvert = \sqrt{A^2 + B^2 - 2AB\cos\theta}$ | Magnitude of $\vec{A} - \vec{B}$; same units as $\vec{A}, \vec{B}$ |
| Difference direction (subtraction) | $\tan\alpha = \dfrac{B\sin\theta}{A - B\cos\theta}$ | Angle $\alpha$ made by $\vec{A} - \vec{B}$ with $\vec{A}$ |
| Equal-vector difference ($\lvert\vec{A}\rvert = \lvert\vec{B}\rvert = a$) | $\lvert\vec{A} - \vec{B}\rvert = 2a\sin(\theta/2)$ | Equals $a$ at $\theta = 60^\circ$ |
| Change in vector | $\Delta\vec{V} = \vec{V}_{\text{final}} - \vec{V}_{\text{initial}}$ | Final vector minus initial vector; same units as $\vec{V}$ |

---

## Common Mistakes and JEE Traps

1. **Reading the wrong angle $\theta$ in head-to-tail diagrams:**
   - *Wrong:* Using the interior angle of the triangle when $\vec{A}$ and $\vec{B}$ are placed head-to-tail (for instance, using $60^\circ$ when $\vec{B}$ is inclined at $60^\circ$ back toward $\vec{A}$'s tail).
   - *Right:* Always shift one vector parallel to itself so both vectors are **tail-to-tail** (or head-to-head) before measuring $\theta$. An interior angle of $60^\circ$ in a head-to-tail triangle corresponds to $\theta = 180^\circ - 60^\circ = 120^\circ$.

2. **Assuming $\vec{A} - \vec{B}$ and $\vec{B} - \vec{A}$ are equal:**
   - *Wrong:* Treating vector subtraction as commutative ($\vec{A} - \vec{B} = \vec{B} - \vec{A}$).
   - *Right:* Vector subtraction is **not commutative** ($\vec{A} - \vec{B} = -(\vec{B} - \vec{A})$). Their magnitudes are equal, but their directions are opposite.

3. **Confusing $2a\cos(\theta/2)$ and $2a\sin(\theta/2)$:**
   - *Wrong:* Using $2a\sin(\theta/2)$ for the sum of two equal vectors or $2a\cos(\theta/2)$ for the difference.
   - *Right:* Sum uses **cosine** ($2a\cos(\theta/2)$, which is maximum at $\theta = 0^\circ$), and difference uses **sine** ($2a\sin(\theta/2)$, which is zero at $\theta = 0^\circ$).

4. **Thinking three non-coplanar vectors can sum to zero:**
   - *Wrong:* Assuming three vectors of equal magnitude in 3D space can always cancel out.
   - *Right:* Three vectors can sum to zero **only if they are coplanar** (forming a closed triangle). For non-coplanar vectors, at least **four** vectors are required to obtain a zero resultant.

---

## Quick Check (Try It Yourself)

**Question 1:** Two forces of $6\text{ N}$ and $8\text{ N}$ act on a body at an angle of $90^\circ$ to each other. Find the magnitude of their resultant force and the angle it makes with the $8\text{ N}$ force (use $\tan 37^\circ = 3/4$).

<details>
<summary>Show Answer & Explanation</summary>

Since the forces are perpendicular ($\theta = 90^\circ$), $\cos 90^\circ = 0$:

$$R = \sqrt{6^2 + 8^2} = \sqrt{36 + 64} = \sqrt{100} = 10\text{ N}$$

The angle $\alpha$ made with the $8\text{ N}$ force is:

$$\tan\alpha = \frac{6}{8} = \frac{3}{4} \implies \alpha = 37^\circ$$

</details>

**Question 2:** Two vectors of equal magnitude $10\text{ units}$ are inclined at an angle of $120^\circ$ to each other. Find the magnitude of their sum $|\vec{A} + \vec{B}|$ and their difference $|\vec{A} - \vec{B}|$.

<details>
<summary>Show Answer & Explanation</summary>

Using the equal-magnitude formulas with $a = 10$ and $\theta = 120^\circ$:

$$|\vec{A} + \vec{B}| = 2a\cos\left(\frac{\theta}{2}\right) = 2(10)\cos 60^\circ = 20\left(\frac{1}{2}\right) = 10\text{ units}$$

$$|\vec{A} - \vec{B}| = 2a\sin\left(\frac{\theta}{2}\right) = 2(10)\sin 60^\circ = 20\left(\frac{\sqrt{3}}{2}\right) = 10\sqrt{3}\text{ units}$$

</details>

**Question 3:** Five coplanar vectors of equal magnitude $F$ are arranged such that the angle between any two adjacent vectors is $72^\circ$. What is the magnitude of their resultant?

<details>
<summary>Show Answer & Explanation</summary>

Here, $n = 5$ coplanar vectors of equal magnitude are arranged at equal angles of separation ($360^\circ / 5 = 72^\circ$). By the Polygon Law, placing them head-to-tail forms a closed regular pentagon, so their resultant is a **null vector** with magnitude $0$.

</details>

