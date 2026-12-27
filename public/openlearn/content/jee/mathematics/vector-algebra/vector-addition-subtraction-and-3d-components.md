# Vector Addition, Subtraction, and 3D Component Representation

## Introduction

In physics and geometry, quantities like displacement, velocity, and force cannot be described by a single number alone you also need to know *which way* they point. **Vector algebra** gives us a precise mathematical language to combine, reverse, and measure these directed quantities in both 2D planes and 3D space.

Think of vectors as instructions for a treasure hunt: "Walk 3 meters east, then 4 meters north." Even though you walked a total distance of 7 meters, your actual change in position (displacement) is 5 meters northeast. Vectors obey geometric rules of combination rather than ordinary scalar arithmetic. In fact, having magnitude and direction is *not* enough on its own a quantity is only a vector if it obeys the **law of vector addition** (for example, finite rotations of a rigid body have magnitude and direction, yet do not obey vector addition and are therefore not vectors).

**Prerequisites:** Basic Euclidean geometry (triangles, parallelograms), the Pythagorean theorem, and elementary trigonometry.

---

## Vector Addition: Triangle Law and Parallelogram Law

### Triangle Law of Vector Addition

**Intuition:** Imagine walking from point $O$ to point $A$ along vector $\vec{a}$, and then immediately from point $A$ to point $B$ along vector $\vec{b}$. Your net displacement from start to finish is simply the direct arrow from $O$ to $B$.

**Statement:** If two vectors $\vec{a}$ and $\vec{b}$ are represented in magnitude and direction by two sides of a triangle taken in the **same order** (head-to-tail), then their sum $\vec{a} + \vec{b}$ is represented in magnitude and direction by the third side taken in the **reverse order** (from the initial point of the first vector to the terminal point of the second).

Let $\vec{OA} = \vec{a}$ and $\vec{AB} = \vec{b}$, so that the terminal point (head) of $\vec{a}$ coincides with the initial point (tail) of $\vec{b}$. Then:

$$
\vec{OB} = \vec{OA} + \vec{AB} = \vec{a} + \vec{b}
$$

### Parallelogram Law of Vector Addition

**Intuition:** Suppose two forces pull on an object simultaneously from the *same* starting point $O$ one along $\vec{OP}$ and the other along $\vec{OQ}$. Instead of sliding one vector head-to-tail, you can complete the parallelogram formed by the two vectors; the combined effect lies along the diagonal starting at $O$.

![Parallelogram law of vector addition showing two co-initial vectors and their diagonal resultant](assets/parallelogram-law.webp)
*Figure: Parallelogram Law: two vectors placed tail-to-tail form adjacent sides of a parallelogram, and their sum is the diagonal from the common origin.*

**Statement:** If two vectors $\vec{a}$ and $\vec{b}$ are represented in magnitude and direction by the two adjacent sides of a parallelogram drawn from a common initial point $O$, then their sum is represented by the diagonal passing through that co-initial point $O$.

Let $\vec{OP} = \vec{a}$ and $\vec{OQ} = \vec{b}$. Completing the parallelogram $OPRQ$ (so that $\vec{PR} = \vec{OQ} = \vec{b}$ and $\vec{QR} = \vec{OP} = \vec{a}$), the diagonal $\vec{OR}$ gives:

$$
\vec{OP} + \vec{OQ} = \vec{OR} \implies \vec{a} + \vec{b} = \vec{OR}
$$

Notice that in $\triangle OPR$, $\vec{OP} + \vec{PR} = \vec{OR}$ is just the Triangle Law! Thus, the Triangle Law and Parallelogram Law are completely equivalent.

### Example 1: Resultant of Forces Acting at Two Points (Easy)

$A, B, P, Q, R$ are five points in any plane. Forces $\vec{AP}, \vec{AQ}, \vec{AR}$ act at point $A$, and forces $\vec{PB}, \vec{QB}, \vec{RB}$ act at point $B$. Find their resultant.

**Idea / Strategy:** Pair each vector starting at $A$ with the corresponding vector ending at $B$ that shares the same intermediate point ($P$, $Q$, or $R$), and apply the Triangle Law directly.

**Step-by-step solution:**

By the Triangle Law of vector addition, moving from $A$ to $P$ and then $P$ to $B$ gives the direct vector from $A$ to $B$:

$$
\vec{AP} + \vec{PB} = \vec{AB}
$$

Similarly, for the paths through $Q$ and $R$:

$$
\vec{AQ} + \vec{QB} = \vec{AB}
$$

$$
\vec{AR} + \vec{RB} = \vec{AB}
$$

Adding all three equations together gives the resultant of all six forces:

$$
(\vec{AP} + \vec{AQ} + \vec{AR}) + (\vec{PB} + \vec{QB} + \vec{RB}) = \vec{AB} + \vec{AB} + \vec{AB} = 3\vec{AB}
$$

**Answer:** The resultant force is $3\vec{AB}$.

### Example 2: Midpoint Theorem Using Vector Addition (Medium)

Prove that the line segment joining the midpoints of two sides of a triangle is parallel to the third side and has half its length.

**Idea / Strategy:** Express the two full sides of $\triangle ABC$ as twice the half-segments leading to and from the midpoints $D$ and $E$, then apply the Triangle Law to $\triangle ABC$ and $\triangle ADE$.

**Step-by-step proof:**

Let $D$ and $E$ be the midpoints of sides $AB$ and $AC$ of $\triangle ABC$, respectively.

Since $D$ is the midpoint of $AB$, the vector $\vec{BA}$ has the same direction as $\vec{DA}$ and twice its length:

$$
\vec{BA} = 2\vec{DA}
$$

Since $E$ is the midpoint of $AC$, the vector $\vec{AC}$ has the same direction as $\vec{AE}$ and twice its length:

$$
\vec{AC} = 2\vec{AE}
$$

Now apply the Triangle Law of vector addition in $\triangle ABC$:

$$
\vec{BA} + \vec{AC} = \vec{BC}
$$

Substitute $\vec{BA} = 2\vec{DA}$ and $\vec{AC} = 2\vec{AE}$:

$$
2\vec{DA} + 2\vec{AE} = \vec{BC}
$$

Factor out $2$ and apply the Triangle Law in $\triangle ADE$ ($\vec{DA} + \vec{AE} = \vec{DE}$):

$$
2(\vec{DA} + \vec{AE}) = \vec{BC} \implies \vec{DE} = \frac{1}{2}\vec{BC}
$$

Because $\vec{DE}$ is a positive scalar multiple ($\frac{1}{2}$) of $\vec{BC}$, the segment $DE$ is parallel to $BC$, and taking magnitudes gives $|\vec{DE}| = \frac{1}{2}|\vec{BC}|$.

---

## Properties of Vector Addition and the Polygon Law

### Algebraic Properties of Vector Addition

Vector addition behaves very much like ordinary number addition in four key ways:

| Property | Mathematical Statement | Meaning |
|---|---|---|
| Commutative | $\vec{a} + \vec{b} = \vec{b} + \vec{a}$ | Order of addition does not matter |
| Associative | $(\vec{a} + \vec{b}) + \vec{c} = \vec{a} + (\vec{b} + \vec{c})$ | Grouping of three or more vectors does not matter |
| Additive Identity | $\vec{a} + \vec{0} = \vec{a} = \vec{0} + \vec{a}$ | Adding the zero (null) vector leaves $\vec{a}$ unchanged |
| Additive Inverse | $\vec{a} + (-\vec{a}) = \vec{0} = (-\vec{a}) + \vec{a}$ | Adding the opposite vector cancels out to $\vec{0}$ |

Here, $-\vec{a}$ is a vector with the same magnitude as $\vec{a}$ but the exact opposite direction, and $\vec{0}$ (the **zero vector** or **null vector**) has zero magnitude and an arbitrary direction.

### Polygon Law of Vector Addition

**Intuition:** What if you want to add five vectors $\vec{a}, \vec{b}, \vec{c}, \vec{d}, \vec{e}$? Just chain them head-to-tail one after another!

Suppose we represent $\vec{a}, \vec{b}, \vec{c}, \vec{d}, \vec{e}$ by the directed segments $\vec{OA}, \vec{AB}, \vec{BC}, \vec{CD}, \vec{DE}$ respectively. Repeatedly applying the Triangle Law:

$$
\vec{OA} + \vec{AB} = \vec{OB} \implies \vec{a} + \vec{b} = \vec{OB}
$$

$$
\vec{OB} + \vec{BC} = \vec{OC} \implies (\vec{a} + \vec{b}) + \vec{c} = \vec{OC}
$$

$$
\vec{OC} + \vec{CD} = \vec{OD} \implies (\vec{a} + \vec{b} + \vec{c}) + \vec{d} = \vec{OD}
$$

$$
\vec{OD} + \vec{DE} = \vec{OE} \implies \vec{a} + \vec{b} + \vec{c} + \vec{d} + \vec{e} = \vec{OE}
$$

Thus, the sum is represented by the closing side $\vec{OE}$ of the polygon $OABCDE$ taken in reverse order (from the initial point $O$ of the first vector to the terminal point $E$ of the last vector).

**Closed Polygon Rule:** If the terminal point of the last vector coincides with the initial point of the first vector (forming a closed polygon taken in order), then the sum of all the vectors is the **null vector** ($\vec{0}$).

### Example 3: Vectors from the Center of a Regular Hexagon (Easy)

Let $O$ be the center of a regular hexagon $ABCDEF$. Find the magnitude of the sum of the vectors $\vec{OA}, \vec{OB}, \vec{OC}, \vec{OD}, \vec{OE}$, and $\vec{OF}$.

**Idea / Strategy:** Use the symmetry of a regular hexagon its center bisects every main diagonal, creating pairs of equal and opposite vectors (additive inverses).

**Step-by-step solution:**

Since $O$ is the center of the regular hexagon $ABCDEF$, $O$ is the midpoint of the diagonals $AD$, $BE$, and $CF$. Therefore:

$$
\vec{OA} = -\vec{OD}, \quad \vec{OB} = -\vec{OE}, \quad \vec{OC} = -\vec{OF}
$$

Rearranging each relation using the additive inverse property:

$$
\vec{OA} + \vec{OD} = \vec{0}, \quad \vec{OB} + \vec{OE} = \vec{0}, \quad \vec{OC} + \vec{OF} = \vec{0}
$$

Using the commutative and associative properties to group opposite pairs:

$$
\vec{OA} + \vec{OB} + \vec{OC} + \vec{OD} + \vec{OE} + \vec{OF} = (\vec{OA} + \vec{OD}) + (\vec{OB} + \vec{OE}) + (\vec{OC} + \vec{OF}) = \vec{0} + \vec{0} + \vec{0} = \vec{0}
$$

**Answer:** The magnitude of the sum is $|\vec{0}| = 0$.

---

## Subtraction of Vectors

**Intuition:** Subtraction is simply addition in reverse. To subtract $\vec{b}$ from $\vec{a}$, flip $\vec{b}$ around to get $-\vec{b}$ (same length, opposite direction) and add it to $\vec{a}$:

![Diagram illustrating vector subtraction a minus b as adding negative b to a](assets/vector-subtraction.webp)
*Figure: Geometrical representation of vector subtraction: reversing vector b and adding it to a yields a - b.*

$$
\vec{a} - \vec{b} = \vec{a} + (-\vec{b})
$$

### Geometrical Representation

Let $\vec{OA} = \vec{a}$ and $\vec{AB} = \vec{b}$. Extend the line $AB$ backwards beyond $A$ to a point $C$ such that $AC = AB$. Then $\vec{AC} = -\vec{b}$. Joining $O$ to $C$ by the Triangle Law gives:

$$
\vec{OC} = \vec{OA} + \vec{AC} = \vec{a} + (-\vec{b}) = \vec{a} - \vec{b}
$$

Alternatively, if $\vec{a}$ and $\vec{b}$ are drawn co-initially from $O$ ($\vec{OA} = \vec{a}$ and $\vec{OB} = \vec{b}$), then the vector from the head of $\vec{b}$ to the head of $\vec{a}$ is $\vec{BA} = \vec{a} - \vec{b}$ (since $\vec{OB} + \vec{BA} = \vec{OA}$).

### Key Non-Properties of Vector Subtraction

Unlike vector addition, vector subtraction is **neither commutative nor associative**:

1. $\vec{a} - \vec{a} = \vec{a} + (-\vec{a}) = \vec{0}$.
2. **Non-commutative:** $\vec{a} - \vec{b} \neq \vec{b} - \vec{a}$ in general (in fact, $\vec{b} - \vec{a} = -(\vec{a} - \vec{b})$, which has the opposite direction unless $\vec{a} = \vec{b}$).
3. **Non-associative:** $\vec{a} - (\vec{b} - \vec{c}) \neq (\vec{a} - \vec{b}) - \vec{c}$ in general (the left side equals $\vec{a} - \vec{b} + \vec{c}$, while the right side equals $\vec{a} - \vec{b} - \vec{c}$).

### Example 4: Geometrical Interpretation of $|\vec{a} + \vec{b}| = |\vec{a} - \vec{b}|$ (Medium)

If $\vec{a}$ and $\vec{b}$ are any two vectors, give the geometrical interpretation of the relation $|\vec{a} + \vec{b}| = |\vec{a} - \vec{b}|$.

**Idea / Strategy:** Construct a parallelogram with adjacent sides $\vec{a}$ and $\vec{b}$ so that $\vec{a} + \vec{b}$ and $\vec{a} - \vec{b}$ become its two diagonals.

**Step-by-step solution:**

Let $\vec{OP} = \vec{a}$ and $\vec{PQ} = \vec{b}$. Complete the parallelogram $OPQR$ so that $\vec{OR} = \vec{b}$ and $\vec{RQ} = \vec{a}$.

In $\triangle OPQ$, by the Triangle Law:

$$
\vec{OQ} = \vec{OP} + \vec{PQ} = \vec{a} + \vec{b}
$$

In $\triangle ORP$, $\vec{OR} + \vec{RP} = \vec{OP}$, so:

$$
\vec{RP} = \vec{OP} - \vec{OR} = \vec{a} - \vec{b}
$$

The given condition $|\vec{a} + \vec{b}| = |\vec{a} - \vec{b}|$ therefore means:

$$
|\vec{OQ}| = |\vec{RP}| \implies OQ = RP
$$

This states that the two diagonals of parallelogram $OPQR$ are equal in length. A parallelogram whose diagonals are equal is a **rectangle**, which means adjacent sides $OP$ and $OR$ are perpendicular:

$$
\vec{OP} \perp \vec{OR} \implies \vec{a} \perp \vec{b}
$$

**Edge-case check:** If either $\vec{a} = \vec{0}$ or $\vec{b} = \vec{0}$, the parallelogram degenerates into a line segment, and $|\vec{a} + \vec{b}| = |\vec{a} - \vec{b}|$ holds trivially. For non-zero vectors, $\vec{a}$ and $\vec{b}$ are perpendicular.

---

## Representation of a Vector in Space (3D Orthonormal Triad)

**Intuition:** To locate any point in a 3D room, you can give three step-by-step directions: how far to walk along the length ($x$-axis), how far along the width ($y$-axis), and how far straight up ($z$-axis).

![3D vector resolved into orthogonal x, y, and z components](assets/3d-vector-components.webp)
*Figure: A position vector in 3D space decomposed into its mutually perpendicular x, y, and z components.*

Let $\hat{i}$, $\hat{j}$, and $\hat{k}$ be the **unit vectors** (vectors of magnitude $1$) along the mutually perpendicular coordinate axes $OX$, $OY$, and $OZ$, respectively. Together, $(\hat{i}, \hat{j}, \hat{k})$ form an **orthonormal triad** of unit vectors.

Let $P(x, y, z)$ be any point in space with projections $A, B, C$ on the $x$-, $y$-, and $z$-axes such that $OA = x$, $OB = y$, and $OC = z$. Then:

$$
\vec{OA} = x\hat{i}, \quad \vec{OB} = y\hat{j}, \quad \vec{OC} = z\hat{k}
$$

Let $C'$ be the projection of $P$ onto the $xy$-plane. By the Parallelogram Law in the $xy$-plane, $\vec{OC'} = \vec{OA} + \vec{OB}$. Since $\vec{C'P} = \vec{OC}$, applying the Triangle Law to $\triangle OC'P$ gives:

$$
\vec{OP} = \vec{OC'} + \vec{C'P} = \vec{OA} + \vec{OB} + \vec{OC} = x\hat{i} + y\hat{j} + z\hat{k}
$$

### Magnitude of a 3D Vector

Writing $\vec{r} = \vec{OP} = x\hat{i} + y\hat{j} + z\hat{k}$, we find its length using the Pythagorean theorem twice:
1. In the $xy$-plane, $OC'^2 = OA^2 + OB^2 = x^2 + y^2$.
2. In the right triangle $\triangle OC'P$ (since $C'P \perp OC'$), $OP^2 = OC'^2 + C'P^2 = x^2 + y^2 + z^2$.

Therefore, the magnitude (modulus) of $\vec{r}$ is:

$$
|\vec{r}| = OP = \sqrt{x^2 + y^2 + z^2}
$$

And the **unit vector** in the direction of a non-zero vector $\vec{A}$ is:

$$
\hat{A} = \frac{\vec{A}}{|\vec{A}|}
$$

### Example 5: Finding Unit Vectors in 3D (Easy)

Find the unit vector of:
(a) $\vec{A} = 3\hat{i} + 4\hat{j} - 5\hat{k}$
(b) $\vec{A} = a\hat{i} + (b + c)\hat{j} + c\hat{k}$ (assuming $\vec{A} \neq \vec{0}$)

**Idea / Strategy:** Compute the magnitude $|\vec{A}| = \sqrt{x^2 + y^2 + z^2}$ and divide $\vec{A}$ by $|\vec{A}|$.

**Step-by-step solution:**

**(a)** For $\vec{A} = 3\hat{i} + 4\hat{j} - 5\hat{k}$, the components are $x = 3$, $y = 4$, $z = -5$:

$$
|\vec{A}| = \sqrt{3^2 + 4^2 + (-5)^2} = \sqrt{9 + 16 + 25} = \sqrt{50} = 5\sqrt{2}
$$

Dividing $\vec{A}$ by its magnitude gives the unit vector:

$$
\hat{A} = \frac{3\hat{i} + 4\hat{j} - 5\hat{k}}{\sqrt{50}} = \frac{3\hat{i} + 4\hat{j} - 5\hat{k}}{5\sqrt{2}}
$$

**(b)** For $\vec{A} = a\hat{i} + (b + c)\hat{j} + c\hat{k}$, the components are $x = a$, $y = b + c$, $z = c$:

$$
|\vec{A}| = \sqrt{a^2 + (b + c)^2 + c^2}
$$

Dividing $\vec{A}$ by $|\vec{A}|$ (valid as long as $a^2 + (b+c)^2 + c^2 \neq 0$, i.e., $a, b+c, c$ are not all zero):

$$
\hat{A} = \frac{a\hat{i} + (b + c)\hat{j} + c\hat{k}}{\sqrt{a^2 + (b + c)^2 + c^2}}
$$

### Example 6: Scaling a Unit Vector to a Desired Magnitude (Easy)

Find a vector $\vec{B}$ in the direction of $3\hat{i} + 4\hat{j} + 5\hat{k}$ that has magnitude $3$.

**Idea / Strategy:** A vector of magnitude $k$ in the direction of $\vec{v}$ is simply $k\hat{v} = k \frac{\vec{v}}{|\vec{v}|}$.

**Step-by-step solution:**

Let $\vec{v} = 3\hat{i} + 4\hat{j} + 5\hat{k}$. First compute $|\vec{v}|$:

$$
|\vec{v}| = \sqrt{3^2 + 4^2 + 5^2} = \sqrt{9 + 16 + 25} = \sqrt{50} = 5\sqrt{2}
$$

The unit vector in the direction of $\vec{v}$ is $\hat{v} = \frac{3\hat{i} + 4\hat{j} + 5\hat{k}}{5\sqrt{2}}$. Multiplying by the required magnitude $3$:

$$
\vec{B} = 3 \left(\frac{3\hat{i} + 4\hat{j} + 5\hat{k}}{5\sqrt{2}}\right) = \frac{9\hat{i} + 12\hat{j} + 15\hat{k}}{5\sqrt{2}}
$$

---

## Position Vector and Angle Between Vectors

### Position Vector ($\vec{AB} = \vec{b} - \vec{a}$)

Let $O$ be a fixed origin. The **position vector** (often abbreviated p.v.) of a point $P$ is the vector $\vec{OP}$.

If $\vec{a}$ and $\vec{b}$ are the position vectors of two points $A$ and $B$ respectively (so $\vec{OA} = \vec{a}$ and $\vec{OB} = \vec{b}$), then in $\triangle OAB$, the Triangle Law gives $\vec{OA} + \vec{AB} = \vec{OB}$. Rearranging:

$$
\vec{AB} = \vec{OB} - \vec{OA} = \vec{b} - \vec{a} = (\text{p.v. of } B) - (\text{p.v. of } A)
$$

Always remember: **Terminal minus Initial**!

### Angle Between Two Vectors

The angle $\theta$ between two vectors $\vec{a}$ and $\vec{b}$ (written $\vec{a} \wedge \vec{b} = \theta$) is defined as the angle between them when they are placed **tail-to-tail** (both starting at the same point) or **head-to-head** (both ending at the same point), with $0 \le \theta \le \pi$ ($0^\circ \le \theta \le 180^\circ$).

**Crucial Warning:** If two vectors meet **head-to-tail** inside a triangle and the interior angle there is $\alpha$, the angle between the two vectors is $180^\circ - \alpha$, *not* $\alpha$! Always slide one vector so they are tail-to-tail or head-to-head before reading the angle.

### Example 7: Angle Between $\vec{b}$ and $\vec{b} - \vec{a}$ for Unit Vectors at $120^\circ$ (JEE Level)

If $\vec{a}$ and $\vec{b}$ are two vectors of magnitude $1$ inclined at $120^\circ$, find the angle between $\vec{b}$ and $\vec{b} - \vec{a}$.

**Idea / Strategy:** Represent $\vec{a}$ and $\vec{b}$ as co-initial vectors $\vec{OA}$ and $\vec{OB}$ so that $\vec{b} - \vec{a}$ is directly the side $\vec{AB}$, then use isosceles triangle geometry and check the head-to-head orientation at $B$.

**Step-by-step solution:**

Choose an origin $O$ and set $\vec{OA} = \vec{a}$ and $\vec{OB} = \vec{b}$. Because $\vec{OA}$ and $\vec{OB}$ are tail-to-tail at $O$, the angle between $\vec{a}$ and $\vec{b}$ is:

$$
\angle AOB = 120^\circ
$$

By the position vector formula, the vector from $A$ to $B$ is:

$$
\vec{AB} = \vec{OB} - \vec{OA} = \vec{b} - \vec{a}
$$

Now examine $\triangle OAB$. We are given $|\vec{a}| = |\vec{b}| = 1$, so $OA = OB = 1$. Thus $\triangle OAB$ is an isosceles triangle with equal base angles at $A$ and $B$:

$$
\angle OAB = \angle OBA = \frac{180^\circ - \angle AOB}{2} = \frac{180^\circ - 120^\circ}{2} = 30^\circ = \frac{\pi}{6}
$$

Now check the orientation of $\vec{b} = \vec{OB}$ and $\vec{b} - \vec{a} = \vec{AB}$ at vertex $B$: both vectors have their **heads** at $B$ (head-to-head!). Therefore, the angle between $\vec{b}$ and $\vec{b} - \vec{a}$ is directly $\angle OBA$.

**Answer:** The angle between $\vec{b}$ and $\vec{b} - \vec{a}$ is $30^\circ$ (or $\frac{\pi}{6}$ radians).

---

## Collinear (Parallel) Vectors

**Intuition:** Two vectors are **collinear** (also called **parallel vectors**) if they lie along the same line or along parallel lines, regardless of whether they point the same way or opposite ways and regardless of their lengths.

Two non-zero vectors $\vec{a}$ and $\vec{b}$ are collinear if and only if there exists a non-zero real scalar $K \in \mathbb{R}$ such that:

$$
\vec{a} = K\vec{b}
$$

- If $K > 0$, $\vec{a}$ and $\vec{b}$ point in the **same direction** and are called **like parallel vectors**.
- If $K < 0$, $\vec{a}$ and $\vec{b}$ point in **opposite directions** and are called **unlike parallel vectors**.

**Component form in 3D:** If $\vec{a} = a_1\hat{i} + a_2\hat{j} + a_3\hat{k}$ and $\vec{b} = b_1\hat{i} + b_2\hat{j} + b_3\hat{k}$ are parallel (with non-zero components), then $\vec{a} = K\vec{b}$ gives:

$$
\frac{a_1}{b_1} = \frac{a_2}{b_2} = \frac{a_3}{b_3} = K
$$

**Linear Independence of Non-Collinear Vectors:** If $\vec{a}$ and $\vec{b}$ are *non-collinear* (and non-zero) vectors and $p\vec{a} + q\vec{b} = \vec{0}$ for scalars $p, q \in \mathbb{R}$, then necessarily $p = 0$ and $q = 0$.

### Example 8: Collinearity Parameter for Non-Collinear Combinations (Medium)

If $\vec{a}$ and $\vec{b}$ are non-collinear vectors, find the value of $x$ for which the vectors $\vec{\alpha} = (x - 2)\vec{a} + \vec{b}$ and $\vec{\beta} = (3 + 2x)\vec{a} - 2\vec{b}$ are collinear.

**Idea / Strategy:** Set $\vec{\alpha} = \lambda\vec{\beta}$ for some scalar $\lambda$, collect the coefficients of $\vec{a}$ and $\vec{b}$, and set each coefficient to zero using the linear independence of non-collinear vectors.

**Step-by-step solution:**

Since $\vec{\alpha}$ and $\vec{\beta}$ are collinear (and $\vec{\beta} \neq \vec{0}$ since the $\vec{b}$-coefficient is $-2 \neq 0$), there exists a scalar $\lambda \in \mathbb{R}$ such that $\vec{\alpha} = \lambda\vec{\beta}$:

$$
(x - 2)\vec{a} + \vec{b} = \lambda\{(3 + 2x)\vec{a} - 2\vec{b}\}
$$

Move all terms to the left-hand side and group by $\vec{a}$ and $\vec{b}$:

$$
\bigl(x - 2 - \lambda(3 + 2x)\bigr)\vec{a} + (1 + 2\lambda)\vec{b} = \vec{0}
$$

Because $\vec{a}$ and $\vec{b}$ are non-collinear, both scalar coefficients must vanish simultaneously:

$$
1 + 2\lambda = 0 \implies \lambda = -\frac{1}{2}
$$

Substitute $\lambda = -\frac{1}{2}$ into the first coefficient equation:

$$
x - 2 - \left(-\frac{1}{2}\right)(3 + 2x) = 0
$$

$$
x - 2 + \frac{3}{2} + x = 0 \implies 2x - \frac{1}{2} = 0 \implies 4x - 1 = 0 \implies x = \frac{1}{4}
$$

**Answer:** $x = \frac{1}{4}$.

### Example 9: Collinearity of Three Points in Component Form (Easy)

If the points $A \equiv (2\hat{i} + 3\hat{j})$, $B \equiv (p\hat{i} + 9\hat{j})$, and $C \equiv (\hat{i} - \hat{j})$ are collinear, find the value of $p$.

**Idea / Strategy:** Three points $A, B, C$ are collinear if and only if $\vec{AB} \parallel \vec{AC}$. Form $\vec{AB}$ and $\vec{AC}$ using $\text{terminal} - \text{initial}$, then equate the ratios of their corresponding components.

**Step-by-step solution:**

Compute $\vec{AB}$ and $\vec{AC}$:

$$
\vec{AB} = (p\hat{i} + 9\hat{j}) - (2\hat{i} + 3\hat{j}) = (p - 2)\hat{i} + 6\hat{j}
$$

$$
\vec{AC} = (\hat{i} - \hat{j}) - (2\hat{i} + 3\hat{j}) = -\hat{i} - 4\hat{j}
$$

Since $A, B, C$ are collinear, $\vec{AB} \parallel \vec{AC}$, so the ratios of their $\hat{i}$ and $\hat{j}$ components are equal:

$$
\frac{p - 2}{-1} = \frac{6}{-4}
$$

Simplify the right-hand side and solve for $p$:

$$
-(p - 2) = -\frac{3}{2} \implies p - 2 = \frac{3}{2} \implies p = \frac{7}{2}
$$

**Answer:** $p = \frac{7}{2}$.

### Example 10: Finding a Parameter for Parallel 3D Vectors (Easy)

Find the value of $\lambda$ if $\vec{a} = 2\hat{i} - 3\hat{j} + \hat{k}$ and $\vec{b} = 8\hat{i} + \lambda\hat{j} + 4\hat{k}$ are parallel.

**Idea / Strategy:** For two parallel 3D vectors with non-zero components, the ratios of corresponding $\hat{i}, \hat{j}, \hat{k}$ components must all be equal.

**Step-by-step solution:**

Since $\vec{a} \parallel \vec{b}$:

$$
\frac{2}{8} = \frac{-3}{\lambda} = \frac{1}{4}
$$

From $\frac{-3}{\lambda} = \frac{1}{4}$ (noting $\lambda \neq 0$ since the other ratios are $\frac{1}{4} \neq 0$):

$$
\lambda = -12
$$

**Answer:** $\lambda = -12$.

---

## Quick Formula Summary

| Concept | Formula | Condition / Domain |
|---|---|---|
| Triangle Law | $\vec{OB} = \vec{OA} + \vec{AB} = \vec{a} + \vec{b}$ | Vectors arranged head-to-tail |
| Parallelogram Law | $\vec{OP} + \vec{OQ} = \vec{OR} = \vec{a} + \vec{b}$ | Co-initial adjacent sides $\vec{OP}, \vec{OQ}$ |
| Polygon Law (Closed) | $\vec{a}_1 + \vec{a}_2 + \dots + \vec{a}_n = \vec{0}$ | Terminal point meets initial point |
| Vector Subtraction | $\vec{a} - \vec{b} = \vec{a} + (-\vec{b})$ | Not commutative; not associative |
| 3D Vector & Magnitude | $\vec{r} = x\hat{i} + y\hat{j} + z\hat{k}$, $\|\vec{r}\| = \sqrt{x^2 + y^2 + z^2}$ | Orthonormal triad $(\hat{i}, \hat{j}, \hat{k})$ |
| Unit Vector | $\hat{a} = \frac{\vec{a}}{\|\vec{a}\|}$ | $\vec{a} \neq \vec{0}$ |
| Position Vector $\vec{AB}$ | $\vec{AB} = \vec{b} - \vec{a}$ | $\vec{a}, \vec{b}$ are p.v. of $A, B$ |
| Collinear Vectors | $\vec{a} = K\vec{b}$ ($K \in \mathbb{R}$) | $K > 0$: like; $K < 0$: unlike; $\vec{a}, \vec{b} \neq \vec{0}$ |

---

## Common Mistakes and JEE Traps

1. **Wrong:** Reading the interior angle at a head-to-tail vertex as the angle between two vectors.
   **Right:** Always place vectors **tail-to-tail** or **head-to-head** before measuring the angle $\theta \in [0, \pi]$. If $\vec{AB}$ and $\vec{BC}$ meet at $B$ with interior $\angle ABC = 60^\circ$, the angle between $\vec{AB}$ and $\vec{BC}$ is $180^\circ - 60^\circ = 120^\circ$.

2. **Wrong:** Writing $\vec{AB} = \vec{a} - \vec{b}$ (initial minus terminal).
   **Right:** Always compute $\vec{AB} = \vec{b} - \vec{a}$ (**terminal p.v. minus initial p.v.**).

3. **Wrong:** Assuming vector subtraction is commutative or associative ($\vec{a} - \vec{b} = \vec{b} - \vec{a}$).
   **Right:** $\vec{b} - \vec{a} = -(\vec{a} - \vec{b})$, and $\vec{a} - (\vec{b} - \vec{c}) \neq (\vec{a} - \vec{b}) - \vec{c}$.

4. **Wrong:** Dividing by a zero component when checking $\frac{a_1}{b_1} = \frac{a_2}{b_2} = \frac{a_3}{b_3}$ for parallel vectors.
   **Right:** If $b_i = 0$ for some coordinate, then $a_i$ must also be $0$; use $\vec{a} = K\vec{b}$ directly instead of dividing by zero.

---

## Quick Check (Try It Yourself)

1. If $\vec{a} = 2\hat{i} - \hat{j} + 2\hat{k}$, find the vector in the direction of $\vec{a}$ whose magnitude is $9$.

<details>
<summary>Show Answer & Explanation</summary>

First find the magnitude of $\vec{a}$:

$$
|\vec{a}| = \sqrt{2^2 + (-1)^2 + 2^2} = \sqrt{4 + 1 + 4} = 3
$$

The unit vector along $\vec{a}$ is $\hat{a} = \frac{2\hat{i} - \hat{j} + 2\hat{k}}{3}$. Multiplying by $9$ gives:

$$
9\hat{a} = 9 \left(\frac{2\hat{i} - \hat{j} + 2\hat{k}}{3}\right) = 6\hat{i} - 3\hat{j} + 6\hat{k}
$$

</details>

2. Points $P, Q, R$ have position vectors $\hat{i} + 2\hat{j} - \hat{k}$, $3\hat{i} + 6\hat{j} + \hat{k}$, and $2\hat{i} + m\hat{j}$ respectively. Find $m$ if $P, Q, R$ are collinear.

<details>
<summary>Show Answer & Explanation</summary>

Compute $\vec{PQ}$ and $\vec{PR}$:

$$
\vec{PQ} = (3\hat{i} + 6\hat{j} + \hat{k}) - (\hat{i} + 2\hat{j} - \hat{k}) = 2\hat{i} + 4\hat{j} + 2\hat{k}
$$

$$
\vec{PR} = (2\hat{i} + m\hat{j}) - (\hat{i} + 2\hat{j} - \hat{k}) = \hat{i} + (m - 2)\hat{j} + \hat{k}
$$

For collinearity, $\vec{PQ} \parallel \vec{PR}$, so:

$$
\frac{2}{1} = \frac{4}{m - 2} = \frac{2}{1} \implies m - 2 = 2 \implies m = 4
$$

</details>

3. If $|\vec{a}| = |\vec{b}| = 1$ and the angle between $\vec{a}$ and $\vec{b}$ is $60^\circ$, find the angle between $\vec{a}$ and $\vec{b} - \vec{a}$.

<details>
<summary>Show Answer & Explanation</summary>

Set $\vec{OA} = \vec{a}$ and $\vec{OB} = \vec{b}$ so that $\angle AOB = 60^\circ$ and $\vec{AB} = \vec{b} - \vec{a}$. Since $OA = OB = 1$ and $\angle AOB = 60^\circ$, $\triangle OAB$ is equilateral, so $\angle OAB = 60^\circ$.

At vertex $A$, $\vec{OA}$ has its **head** at $A$ while $\vec{AB}$ has its **tail** at $A$ (head-to-tail!). Therefore, the angle between $\vec{a}$ and $\vec{b} - \vec{a}$ is:

$$
180^\circ - 60^\circ = 120^\circ = \frac{2\pi}{3}
$$

</details>

