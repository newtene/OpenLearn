# Scalar Dot Product, Algebraic Identities, and Projections

## Introduction

When you push a box across a floor, only the part of your force that points along the direction of motion actually moves the box forward. In 3D geometry and physics, we constantly need a clean algebraic tool to answer questions like: *What is the angle between two directions? Are two lines perpendicular? How much of one vector lies along another?*

The **scalar (dot) product** is the exact operation built for these questions. Unlike vector addition, which takes two vectors and produces another vector, the dot product takes two vectors and produces a single real number (a scalar). That single number encodes both the lengths of the vectors and the angle between them, turning geometric questions about angles, perpendicularity, distances, and maxima/minima into straightforward algebra.

**Prerequisites:** Before starting, you should be comfortable with:
- Representing vectors in terms of the orthonormal unit vectors $\hat{i}$, $\hat{j}$, and $\hat{k}$.
- Computing the magnitude of a vector $|\vec{a}| = \sqrt{a_1^2 + a_2^2 + a_3^2}$ and finding a unit vector $\hat{a} = \frac{\vec{a}}{|\vec{a}|}$.
- Triangle and parallelogram laws of vector addition and subtraction.

---

## Definition and Sign of the Scalar Dot Product

Let $\vec{a}$ and $\vec{b}$ be two non-zero vectors inclined at an angle $\theta$, where $0 \le \theta \le \pi$ (measured when the two vectors are placed tail-to-tail or head-to-head). The **scalar product** (or **dot product**) of $\vec{a}$ and $\vec{b}$, denoted by $\vec{a} \cdot \vec{b}$, is defined as:

![Diagram showing two vectors A and B at an angle theta with the perpendicular projection of A onto B.](assets/dot-product.webp)
*Figure: Geometric view of the dot product: projecting vector A onto the direction of vector B.*

$$
\vec{a} \cdot \vec{b} = |\vec{a}||\vec{b}|\cos\theta, \quad 0 \le \theta \le \pi
$$

Notice that $|\vec{a}| \ge 0$ and $|\vec{b}| \ge 0$, so the **sign** of $\vec{a} \cdot \vec{b}$ depends entirely on $\cos\theta$:

| Angle $\theta$ between $\vec{a}$ and $\vec{b}$ | Value of $\cos\theta$ | Sign of $\vec{a} \cdot \vec{b}$ | Geometric Meaning |
| :--- | :--- | :--- | :--- |
| $\theta = 0$ | $\cos 0 = 1$ | $\vec{a} \cdot \vec{b} = |\vec{a}||\vec{b}| > 0$ | Vectors point in the same direction (parallel) |
| $0 < \theta < \frac{\pi}{2}$ (acute) | $\cos\theta > 0$ | $\vec{a} \cdot \vec{b} > 0$ | Angle between vectors is acute |
| $\theta = \frac{\pi}{2}$ (right) | $\cos\frac{\pi}{2} = 0$ | $\vec{a} \cdot \vec{b} = 0$ | Vectors are perpendicular (orthogonal) |
| $\frac{\pi}{2} < \theta < \pi$ (obtuse) | $\cos\theta < 0$ | $\vec{a} \cdot \vec{b} < 0$ | Angle between vectors is obtuse |
| $\theta = \pi$ | $\cos\pi = -1$ | $\vec{a} \cdot \vec{b} = -|\vec{a}||\vec{b}| < 0$ | Vectors point in opposite directions (antiparallel) |

If either $\vec{a} = \vec{0}$ or $\vec{b} = \vec{0}$, then $\vec{a} \cdot \vec{b} = 0$ by definition.

### Example 1: Impossible Dot Product Value for Unit Vectors (Easy)

If $\vec{a}$ and $\vec{b}$ are unit vectors, then which of the following values of $\vec{a} \cdot \vec{b}$ is **not** possible?
(A) $3$
(B) $\frac{\sqrt{3}}{2}$
(C) $\frac{1}{2}$
(D) $-\frac{1}{2}$

**Idea / Strategy:** Use the definition $\vec{a} \cdot \vec{b} = |\vec{a}||\vec{b}|\cos\theta$ with $|\vec{a}| = |\vec{b}| = 1$, and apply the fundamental bound $-1 \le \cos\theta \le 1$.

**Solution:**
Since $\vec{a}$ and $\vec{b}$ are unit vectors, we have $|\vec{a}| = 1$ and $|\vec{b}| = 1$. Substituting into the dot product definition:

$$
\vec{a} \cdot \vec{b} = |\vec{a}||\vec{b}|\cos\theta = (1)(1)\cos\theta = \cos\theta
$$

For any real angle $\theta \in [0, \pi]$, the cosine function is bounded:

$$
-1 \le \cos\theta \le 1 \implies -1 \le \vec{a} \cdot \vec{b} \le 1
$$

Checking each option:
- (A) $3 > 1$, which is outside $[-1, 1]$ and therefore impossible.
- (B) $\frac{\sqrt{3}}{2} \approx 0.866 \in [-1, 1]$ (occurs at $\theta = \frac{\pi}{6}$).
- (C) $\frac{1}{2} \in [-1, 1]$ (occurs at $\theta = \frac{\pi}{3}$).
- (D) $-\frac{1}{2} \in [-1, 1]$ (occurs at $\theta = \frac{2\pi}{3}$).

**Answer:** (A) $3$.

### Example 2: Median to the Base of an Isosceles Triangle (Medium)

Prove that the median to the base of an isosceles triangle is perpendicular to the base.

**Idea / Strategy:** Place the vertex $A$ at the origin $\vec{0}$, express the median $\vec{AP}$ and the base $\vec{BC}$ in terms of $\vec{b}$ and $\vec{c}$, and show that $\vec{AP} \cdot \vec{BC} = 0$.

**Solution:**
Let $\triangle ABC$ be an isosceles triangle with equal sides $AB = AC$. Choose vertex $A$ as the origin, so $A$ has position vector $\vec{0}$, and let $B$ and $C$ have position vectors $\vec{b}$ and $\vec{c}$ respectively.

Then:

$$
|\vec{b}| = AB, \quad |\vec{c}| = AC \implies |\vec{b}| = |\vec{c}| \implies b^2 = c^2
$$

Let $P$ be the midpoint of the base $BC$. By the midpoint formula, the position vector of $P$ is:

$$
\vec{AP} = \frac{\vec{b} + \vec{c}}{2}
$$

The vector along the base $BC$ is:

$$
\vec{BC} = \vec{c} - \vec{b}
$$

Taking the dot product of $\vec{AP}$ and $\vec{BC}$:

$$
\vec{AP} \cdot \vec{BC} = \left(\frac{\vec{b} + \vec{c}}{2}\right) \cdot (\vec{c} - \vec{b}) = \frac{1}{2}\left(\vec{c} \cdot \vec{c} - \vec{b} \cdot \vec{b}\right) = \frac{1}{2}\left(c^2 - b^2\right)
$$

Since $AB = AC$, we have $c^2 - b^2 = 0$, so:

$$
\vec{AP} \cdot \vec{BC} = 0
$$

Since neither $\vec{AP}$ nor $\vec{BC}$ is a zero vector (for a non-degenerate triangle), the median $AP$ is perpendicular to the base $BC$.

### Example 3: Angle Between the Diagonals of a Parallelogram (Medium)

The vectors $\vec{AB} = 3\hat{i} + 2\hat{j} + 2\hat{k}$ and $\vec{BC} = -\hat{i} - 2\hat{k}$ are adjacent sides of a parallelogram $ABCD$. Find the angle between its diagonals.

**Idea / Strategy:** Express the diagonals $\vec{AC}$ and $\vec{BD}$ using $\vec{AB}$ and $\vec{BC}$, then compute $\cos\theta = \frac{\vec{AC} \cdot \vec{BD}}{|\vec{AC}||\vec{BD}|}$. Note that two intersecting lines form both an acute angle $\theta$ and an obtuse angle $\pi - \theta$.

**Solution:**
In parallelogram $ABCD$, the diagonal $\vec{AC}$ is given by the triangle law:

$$
\vec{AC} = \vec{AB} + \vec{BC} = (3\hat{i} + 2\hat{j} + 2\hat{k}) + (-\hat{i} - 2\hat{k}) = 2\hat{i} + 2\hat{j}
$$

Since $\vec{AD} = \vec{BC}$, the other diagonal $\vec{BD}$ is:

$$
\vec{BD} = \vec{BA} + \vec{AD} = -\vec{AB} + \vec{BC} = (-3\hat{i} - 2\hat{j} - 2\hat{k}) + (-\hat{i} - 2\hat{k}) = -4\hat{i} - 2\hat{j} - 4\hat{k}
$$

Now compute the magnitudes of both diagonals:

$$
|\vec{AC}| = \sqrt{2^2 + 2^2 + 0^2} = \sqrt{8} = 2\sqrt{2}
$$

$$
|\vec{BD}| = \sqrt{(-4)^2 + (-2)^2 + (-4)^2} = \sqrt{16 + 4 + 16} = \sqrt{36} = 6
$$

Next, compute the dot product $\vec{AC} \cdot \vec{BD}$:

$$
\vec{AC} \cdot \vec{BD} = (2)(-4) + (2)(-2) + (0)(-4) = -8 - 4 + 0 = -12
$$

Therefore, the cosine of the angle $\theta$ between $\vec{AC}$ and $\vec{BD}$ is:

$$
\cos\theta = \frac{\vec{AC} \cdot \vec{BD}}{|\vec{AC}||\vec{BD}|} = \frac{-12}{2\sqrt{2} \cdot 6} = -\frac{1}{\sqrt{2}}
$$

This gives $\theta = 135^\circ$. Since the angle between two diagonals can also be stated as the acute angle $180^\circ - 135^\circ = 45^\circ$, the angles between the diagonals are $45^\circ$ and $135^\circ$.

---

## Fundamental Properties of the Dot Product

The dot product obeys five foundational algebraic rules that make vector equations behave almost like ordinary algebra:

1. **Square of a Vector:** When $\vec{b} = \vec{a}$, the angle $\theta = 0$, so $\cos 0 = 1$:

$$
\vec{a} \cdot \vec{a} = |\vec{a}||\vec{a}|\cos 0 = |\vec{a}|^2 = a^2
$$

2. **Commutativity:** Since $|\vec{a}||\vec{b}|\cos\theta = |\vec{b}||\vec{a}|\cos\theta$, order does not matter:

$$
\vec{a} \cdot \vec{b} = \vec{b} \cdot \vec{a}
$$

3. **Distributivity over Addition:** For any three vectors $\vec{a}, \vec{b}, \vec{c}$:

$$
\vec{a} \cdot (\vec{b} + \vec{c}) = \vec{a} \cdot \vec{b} + \vec{a} \cdot \vec{c}
$$

   *(Why? Geometrically, the signed projection of $\vec{b} + \vec{c}$ onto $\vec{a}$ equals the sum of the signed projections of $\vec{b}$ and $\vec{c}$ onto $\vec{a}$.)*

4. **Orthogonality Condition:** For non-zero vectors $\vec{a} \neq \vec{0}$ and $\vec{b} \neq \vec{0}$:

$$
\vec{a} \cdot \vec{b} = 0 \iff \vec{a} \perp \vec{b}
$$

5. **Unit Vector Dot Products:** Since $\hat{i}, \hat{j}, \hat{k}$ are mutually perpendicular unit vectors:

$$
\hat{i} \cdot \hat{i} = \hat{j} \cdot \hat{j} = \hat{k} \cdot \hat{k} = 1, \qquad \hat{i} \cdot \hat{j} = \hat{j} \cdot \hat{k} = \hat{k} \cdot \hat{i} = 0
$$

### Example 4: Finding a Parameter Using Perpendicularity (Easy)

If $\vec{a} = 2\hat{i} - \hat{j} + \hat{k}$, $\vec{b} = \lambda\hat{i} + \lambda\hat{j} - 2\lambda\hat{k}$, and $\vec{c} = \hat{i} + 3\hat{j} - (\lambda^2 + 3\lambda)\hat{k}$ (where $\lambda$ is a constant), and $\vec{a}$ is perpendicular to $\vec{c} - \vec{b}$, find the sum of all distinct values of $\lambda$.

**Idea / Strategy:** Compute $\vec{c} - \vec{b}$ component-wise and set $\vec{a} \cdot (\vec{c} - \vec{b}) = 0$ to obtain a quadratic equation in $\lambda$.

**Solution:**
First, compute $\vec{c} - \vec{b}$:

$$
\vec{c} - \vec{b} = (1 - \lambda)\hat{i} + (3 - \lambda)\hat{j} + \left(2\lambda - \lambda^2 - 3\lambda\right)\hat{k} = (1 - \lambda)\hat{i} + (3 - \lambda)\hat{j} + (-\lambda^2 - \lambda)\hat{k}
$$

Since $\vec{a} \perp (\vec{c} - \vec{b})$, their dot product must be zero:

$$
\vec{a} \cdot (\vec{c} - \vec{b}) = 0
$$

$$
\left(2\hat{i} - \hat{j} + \hat{k}\right) \cdot \left[(1 - \lambda)\hat{i} + (3 - \lambda)\hat{j} + (2\lambda - \lambda^2 - 3\lambda)\hat{k}\right] = 0
$$

Expanding component by component:

$$
2(1 - \lambda) - 1(3 - \lambda) + 1(2\lambda - \lambda^2 - 3\lambda) = 0
$$

$$
2 - 2\lambda - 3 + \lambda + 2\lambda - \lambda^2 - 3\lambda = 0
$$

$$
-\lambda^2 - 2\lambda - 1 = 0 \implies \lambda^2 + 2\lambda + 1 = 0 \implies (\lambda + 1)^2 = 0
$$

Thus, $\lambda = -1$ is the only value of $\lambda$. The sum of different values of $\lambda$ is $-1$.

### Example 5: Ratio of Diagonals in a Right Trapezium (Medium–JEE Level)

In a right trapezium $ABCD$, the diagonals are perpendicular, and the ratio of the lengths of the parallel bases is $AD : BC = 2 : 3$. Find the ratio of the lengths of the diagonals $AC : BD$.

**Idea / Strategy:** Place the right-angled corner $B$ at the origin so that $\vec{BA} = \vec{a}$ and $\vec{BC} = \vec{c}$ are orthogonal ($\vec{a} \cdot \vec{c} = 0$). Express $D$ using $AD = \frac{2}{3}BC$, then apply $\vec{AC} \cdot \vec{BD} = 0$.

**Solution:**
Let $ABCD$ be a right trapezium with $\angle ABC = \angle BAD = 90^\circ$ and parallel bases $AD \parallel BC$. Take $B$ as the origin $\vec{0}$, and let:

$$
\vec{BA} = \vec{a}, \quad \vec{BC} = \vec{c}
$$

Since $\angle ABC = 90^\circ$, we have $\vec{a} \perp \vec{c}$, so:

$$
\vec{a} \cdot \vec{c} = 0
$$

Because $AD \parallel BC$ and $AD : BC = 2 : 3$, we have $\vec{AD} = \frac{2}{3}\vec{c}$. Thus, the position vector of $D$ relative to $B$ is:

$$
\vec{BD} = \vec{a} + \frac{2}{3}\vec{c}
$$

The vector along diagonal $AC$ is:

$$
\vec{AC} = \vec{BC} - \vec{BA} = \vec{c} - \vec{a}
$$

Since the diagonals are perpendicular, $\vec{AC} \cdot \vec{BD} = 0$:

$$
(\vec{c} - \vec{a}) \cdot \left(\vec{a} + \frac{2}{3}\vec{c}\right) = 0
$$

Expanding using distributivity and $\vec{a} \cdot \vec{c} = 0$:

$$
\frac{2}{3}c^2 - a^2 + \left(1 - \frac{2}{3}\right)(\vec{a} \cdot \vec{c}) = 0 \implies \frac{2}{3}c^2 - a^2 = 0 \implies a^2 = \frac{2}{3}c^2
$$

Now compute the ratio of the lengths of the diagonals $AC : BD$:

$$
AC = |\vec{c} - \vec{a}| = \sqrt{c^2 + a^2 - 2\vec{a}\cdot\vec{c}} = \sqrt{c^2 + a^2}
$$

$$
BD = \left|\vec{a} + \frac{2}{3}\vec{c}\right| = \sqrt{a^2 + \frac{4}{9}c^2 + \frac{4}{3}\vec{a}\cdot\vec{c}} = \sqrt{a^2 + \frac{4}{9}c^2}
$$

Substituting $a^2 = \frac{2}{3}c^2$:

$$
\frac{AC}{BD} = \frac{\sqrt{c^2 + \frac{2}{3}c^2}}{\sqrt{\frac{2}{3}c^2 + \frac{4}{9}c^2}} = \frac{\sqrt{\frac{5}{3}}c}{\sqrt{\frac{10}{9}}c} = \sqrt{\frac{5}{3} \cdot \frac{9}{10}} = \sqrt{\frac{3}{2}} = \frac{\sqrt{3}}{\sqrt{2}}
$$

Hence, $AC : BD = \sqrt{3} : \sqrt{2}$.

### Example 6: Median Perpendicular to the Angle Bisector (JEE Level)

Let $OA$ and $OB$ be two sides of a triangle $\triangle OAB$. The median $AM$ is perpendicular to the angle bisector $OL$, and $AM : OL = 1 : 2$. Find the angle between $OA$ and $OB$.

**Idea / Strategy:** Let $\vec{OA} = \vec{a}$ and $\vec{OB} = 2\vec{b}$ so that the midpoint $M$ of $OB$ has position vector $\vec{b}$. Use $\vec{AM} \cdot \vec{OL} = 0$ to prove $|\vec{a}| = |\vec{b}|$, then use the length ratio $|\vec{OL}| : |\vec{AM}| = 2 : 1$ to solve for $\cos\theta$.

**Solution:**
Let $O$ be the origin, $\vec{OA} = \vec{a}$, and $\vec{OB} = 2\vec{b}$. Since $M$ is the midpoint of $OB$, its position vector is $\vec{OM} = \vec{b}$. Thus:

$$
\vec{AM} = \vec{b} - \vec{a}
$$

Let $|\vec{a}| = a$, $|\vec{b}| = b$ (so $|\vec{OB}| = 2b$), and let $\theta \in (0, \pi)$ be the angle between $\vec{OA}$ and $\vec{OB}$.

By the angle bisector theorem, $L$ divides $AB$ in the ratio $OA : OB = a : 2b$, so:

$$
\vec{OL} = \frac{2b\vec{a} + a(2\vec{b})}{2b + a} = \frac{2(b\vec{a} + a\vec{b})}{a + 2b}
$$

Since $AM \perp OL$, we have $\vec{AM} \cdot \vec{OL} = 0$:

$$
(\vec{b} - \vec{a}) \cdot (b\vec{a} + a\vec{b}) = 0
$$

Expanding:

$$
b(\vec{b}\cdot\vec{a}) + a b^2 - b a^2 - a(\vec{a}\cdot\vec{b}) = 0
$$

Using $\vec{a}\cdot\vec{b} = ab\cos\theta$:

$$
ab^2\cos\theta + ab^2 - a^2 b - a^2 b\cos\theta = 0
$$

$$
(b - a)ab(1 + \cos\theta) = 0
$$

Since $0 < \theta < \pi$, we have $\cos\theta \neq -1$, so $1 + \cos\theta \neq 0$. Also $a, b > 0$, which forces:

$$
b = a
$$

Therefore, $\triangle OAM$ is isosceles ($OA = OM = a$), and substituting $b = a$ into $\vec{OL}$ gives:

$$
\vec{OL} = \frac{2(a\vec{a} + a\vec{b})}{a + 2a} = \frac{2}{3}(\vec{a} + \vec{b})
$$

Now use the given ratio $AM : OL = 1 : 2$, which means $\frac{|\vec{OL}|^2}{|\vec{AM}|^2} = 4$:

$$
\frac{|\vec{OL}|^2}{|\vec{AM}|^2} = \frac{\frac{4}{9}|\vec{a} + \vec{b}|^2}{|\vec{b} - \vec{a}|^2} = \frac{4}{9} \cdot \frac{a^2 + a^2 + 2a^2\cos\theta}{a^2 + a^2 - 2a^2\cos\theta} = \frac{4}{9}\left(\frac{1 + \cos\theta}{1 - \cos\theta}\right)
$$

Setting this equal to $4$:

$$
\frac{4}{9}\left(\frac{1 + \cos\theta}{1 - \cos\theta}\right) = 4 \implies \frac{1 + \cos\theta}{1 - \cos\theta} = 9
$$

$$
1 + \cos\theta = 9 - 9\cos\theta \implies 10\cos\theta = 8 \implies \cos\theta = \frac{4}{5}
$$

Thus, the angle between $OA$ and $OB$ is $\theta = \cos^{-1}\left(\frac{4}{5}\right)$.

---

## General Component Expression and Angle Formula

When two vectors are given in Cartesian components:

$$
\vec{a} = a_1\hat{i} + a_2\hat{j} + a_3\hat{k}, \qquad \vec{b} = b_1\hat{i} + b_2\hat{j} + b_3\hat{k}
$$

we can compute $\vec{a} \cdot \vec{b}$ by applying distributivity and the orthonormal unit-vector rules ($\hat{i}\cdot\hat{i} = \hat{j}\cdot\hat{j} = \hat{k}\cdot\hat{k} = 1$, and all cross-terms vanish):

$$
\vec{a} \cdot \vec{b} = (a_1\hat{i} + a_2\hat{j} + a_3\hat{k}) \cdot (b_1\hat{i} + b_2\hat{j} + b_3\hat{k}) = a_1 b_1 + a_2 b_2 + a_3 b_3
$$

Combining this with $\vec{a} \cdot \vec{b} = |\vec{a}||\vec{b}|\cos\theta$ gives the **angle formula** for non-zero vectors:

$$
\cos\theta = \frac{\vec{a} \cdot \vec{b}}{|\vec{a}||\vec{b}|} = \frac{a_1 b_1 + a_2 b_2 + a_3 b_3}{\sqrt{a_1^2 + a_2^2 + a_3^2}\,\sqrt{b_1^2 + b_2^2 + b_3^2}}
$$

Because $|\cos\theta| \le 1$, we also immediately obtain the **Cauchy–Schwarz Inequality** in vector form:

$$
|\vec{a} \cdot \vec{b}| \le |\vec{a}||\vec{b}|
$$

with equality holding if and only if $\vec{a}$ and $\vec{b}$ are collinear (parallel or antiparallel).

### Example 7: Orthogonality of Logarithm Vectors from a G.P. (Medium)

If the $p\text{th}$, $q\text{th}$, and $r\text{th}$ terms of a Geometric Progression (G.P.) are the positive numbers $a, b, c$ respectively, find the angle between the vectors $\vec{u} = (\log a^2)\hat{i} + (\log b^2)\hat{j} + (\log c^2)\hat{k}$ and $\vec{v} = (q - r)\hat{i} + (r - p)\hat{j} + (p - q)\hat{k}$.

**Idea / Strategy:** Write $a, b, c$ in terms of the first term $x_0$ and common ratio $x$ of the G.P., take logarithms, and compute $\vec{u} \cdot \vec{v}$.

**Solution:**
Let $x_0 > 0$ be the first term and $x > 0$ be the common ratio of the G.P. Then:

$$
a = x_0 x^{p-1}, \quad b = x_0 x^{q-1}, \quad c = x_0 x^{r-1}
$$

Taking logarithms on both sides:

$$
\log a = \log x_0 + (p - 1)\log x
$$

$$
\log b = \log x_0 + (q - 1)\log x
$$

$$
\log c = \log x_0 + (r - 1)\log x
$$

Notice that $\log a^2 = 2\log a$, $\log b^2 = 2\log b$, and $\log c^2 = 2\log c$. Computing the dot product $\vec{u} \cdot \vec{v}$:

$$
\vec{u} \cdot \vec{v} = 2\left[(q - r)\log a + (r - p)\log b + (p - q)\log c\right]
$$

Substitute the expressions for $\log a, \log b, \log c$:

$$
\vec{u} \cdot \vec{v} = 2\log x_0 \left[(q - r) + (r - p) + (p - q)\right] + 2\log x \left[(p - 1)(q - r) + (q - 1)(r - p) + (r - 1)(p - q)\right]
$$

Check both sums:
- $(q - r) + (r - p) + (p - q) = 0$.
- $(p - 1)(q - r) + (q - 1)(r - p) + (r - 1)(p - q) = \left[p(q - r) + q(r - p) + r(p - q)\right] - \left[(q - r) + (r - p) + (p - q)\right] = 0 - 0 = 0$.

Thus, $\vec{u} \cdot \vec{v} = 0$, which means the angle between the two vectors is $\frac{\pi}{2}$ (assuming neither vector is $\vec{0}$).

### Example 8: Finding a Scalar Triplet in a Linear Combination (Easy–Medium)

If $\vec{a} = \hat{i} + 2\hat{j} + 3\hat{k}$, $\vec{b} = 2\hat{i} + 3\hat{j} + \hat{k}$, $\vec{c} = 3\hat{i} + \hat{j} + 2\hat{k}$, and $\alpha\vec{a} + \beta\vec{b} + \gamma\vec{c} = -3(\hat{i} - \hat{k})$, find the triplet $(\alpha, \beta, \gamma)$.

**Idea / Strategy:** Equate the coefficients of $\hat{i}$, $\hat{j}$, and $\hat{k}$ (equivalently, take dot products with $\hat{i}$, $\hat{j}$, and $\hat{k}$) to form a $3 \times 3$ linear system.

**Solution:**
Substituting the component forms into $\alpha\vec{a} + \beta\vec{b} + \gamma\vec{c} = -3\hat{i} + 0\hat{j} + 3\hat{k}$:

$$\alpha(1, 2, 3) + \beta(2, 3, 1) + \gamma(3, 1, 2) = (-3, 0, 3)$$

Equating the $\hat{i}$, $\hat{j}$, and $\hat{k}$ components gives:

$$\alpha + 2\beta + 3\gamma = -3 \quad \text{--- (1)}$$

$$2\alpha + 3\beta + \gamma = 0 \quad \text{--- (2)}$$

$$3\alpha + \beta + 2\gamma = 3 \quad \text{--- (3)}$$

Adding equations (1), (2), and (3):

$$6(\alpha + \beta + \gamma) = 0 \implies \alpha + \beta + \gamma = 0 \quad \text{--- (4)}$$

Subtracting $2 \times (4)$ from (2) gives $\alpha - \gamma = 0$? Wait: let us subtract $(4)$ from $(1)$ and $(3)$ cleanly:
- $(1) - (4)$: $\beta + 2\gamma = -3$
- $(3) - (4)$: $2\alpha + \gamma = 3 \implies \gamma = 3 - 2\alpha$

Alternatively, from $(2) - (1)$: $\alpha + \beta - 2\gamma = 3$. Combining with $\alpha + \beta = -\gamma$ from (4):

$$-\gamma - 2\gamma = 3 \implies -3\gamma = 3 \implies \gamma = -1$$

Substituting $\gamma = -1$ into $\beta + 2\gamma = -3$:

$$\beta - 2 = -3 \implies \beta = -1$$

Finally, from (4):

$$\alpha + (-1) + (-1) = 0 \implies \alpha = 2$$

Thus, the triplet is $(\alpha, \beta, \gamma) = (2, -1, -1)$.

### Example 9: Maximum Value Using the Dot Product (Cauchy–Schwarz) (Medium–JEE Level)

If $a^2 + b^2 + c^2 = 1$ (where $a, b, c \in \mathbb{R}$), find the maximum possible value of $3a + 4b + 12c$.

**Idea / Strategy:** Recognize $3a + 4b + 12c$ as the dot product of $\vec{u} = 3\hat{i} + 4\hat{j} + 12\hat{k}$ and $\vec{v} = a\hat{i} + b\hat{j} + c\hat{k}$, then apply $|\vec{u} \cdot \vec{v}| \le |\vec{u}||\vec{v}|$.

**Solution:**
Define the vectors:

$$\vec{u} = 3\hat{i} + 4\hat{j} + 12\hat{k}, \qquad \vec{v} = a\hat{i} + b\hat{j} + c\hat{k}$$

Their dot product is:

$$\vec{u} \cdot \vec{v} = 3a + 4b + 12c$$

By the dot product definition $\vec{u} \cdot \vec{v} = |\vec{u}||\vec{v}|\cos\theta$ and $\cos\theta \le 1$:

$$3a + 4b + 12c \le |\vec{u}||\vec{v}| = \sqrt{3^2 + 4^2 + 12^2}\,\sqrt{a^2 + b^2 + c^2}$$

Compute the magnitudes:

$$|\vec{u}| = \sqrt{9 + 16 + 144} = \sqrt{169} = 13, \qquad |\vec{v}| = \sqrt{a^2 + b^2 + c^2} = \sqrt{1} = 1$$

Therefore:

$$3a + 4b + 12c \le 13 \times 1 = 13$$

Equality is achieved when $\vec{v}$ is in the same direction as $\vec{u}$, i.e., $(a, b, c) = \left(\frac{3}{13}, \frac{4}{13}, \frac{12}{13}\right)$, which satisfies $a^2 + b^2 + c^2 = 1$. Hence, the maximum possible value is $13$.

---

## Algebraic Identities Using the Dot Product

Because the dot product is commutative and distributive, expanding $|\vec{a} \pm \vec{b}|^2 = (\vec{a} \pm \vec{b}) \cdot (\vec{a} \pm \vec{b})$ works just like ordinary algebra, with $\vec{a}\cdot\vec{a} = a^2$ and $\vec{b}\cdot\vec{b} = b^2$:

1. **Difference of Squares:**

$$(\vec{a} + \vec{b}) \cdot (\vec{a} - \vec{b}) = \vec{a}\cdot\vec{a} - \vec{a}\cdot\vec{b} + \vec{b}\cdot\vec{a} - \vec{b}\cdot\vec{b} = a^2 - b^2$$

2. **Square of a Sum:**

$$|\vec{a} + \vec{b}|^2 = (\vec{a} + \vec{b}) \cdot (\vec{a} + \vec{b}) = a^2 + 2(\vec{a} \cdot \vec{b}) + b^2 = a^2 + b^2 + 2ab\cos\theta$$

3. **Square of a Difference:**

$$|\vec{a} - \vec{b}|^2 = (\vec{a} - \vec{b}) \cdot (\vec{a} - \vec{b}) = a^2 - 2(\vec{a} \cdot \vec{b}) + b^2 = a^2 + b^2 - 2ab\cos\theta$$

4. **Relating Sum and Difference Squares:** Subtracting Identity 3 from Identity 2 gives:

$$|\vec{a} + \vec{b}|^2 = |\vec{a} - \vec{b}|^2 + 4(\vec{a} \cdot \vec{b})$$

5. **Square of a Three-Vector Sum:**

$$|\vec{a} + \vec{b} + \vec{c}|^2 = a^2 + b^2 + c^2 + 2(\vec{a} \cdot \vec{b} + \vec{b} \cdot \vec{c} + \vec{c} \cdot \vec{a})$$

6. **Polarization Identity (Recovering Dot Product from Lengths):** Rearranging Identity 4:

$$\vec{a} \cdot \vec{b} = \frac{1}{4}\left(|\vec{a} + \vec{b}|^2 - |\vec{a} - \vec{b}|^2\right)$$

### Example 10: Angle from Equal Vector Sum and Difference Magnitudes (Easy)

If $\vec{a}$ and $\vec{b}$ are two non-zero vectors such that $|\vec{a} + 2\vec{b}| = |\vec{a} - 2\vec{b}|$, find the angle between $\vec{a}$ and $\vec{b}$.

**Idea / Strategy:** Square both sides (safe because both sides are non-negative) and expand using $|\vec{u} \pm \vec{v}|^2 = u^2 \pm 2\vec{u}\cdot\vec{v} + v^2$.

**Solution:**
Squaring both sides of $|\vec{a} + 2\vec{b}| = |\vec{a} - 2\vec{b}|$:

$$|\vec{a} + 2\vec{b}|^2 = |\vec{a} - 2\vec{b}|^2$$

Expanding both sides:

$$a^2 + 4b^2 + 2\vec{a} \cdot (2\vec{b}) = a^2 + 4b^2 - 2\vec{a} \cdot (2\vec{b})$$

$$4(\vec{a} \cdot \vec{b}) = -4(\vec{a} \cdot \vec{b}) \implies 8(\vec{a} \cdot \vec{b}) = 0 \implies \vec{a} \cdot \vec{b} = 0$$

Since $\vec{a}$ and $\vec{b}$ are non-zero vectors, $\vec{a} \cdot \vec{b} = 0$ implies that the angle between them is $90^\circ$ (or $\frac{\pi}{2}$).

### Example 11: Least Value of Sum of Squared Unit-Vector Sums (Medium–JEE Level)

If $\hat{a}$, $\hat{b}$, and $\hat{c}$ are unit vectors, find the least value of $|\hat{a} + \hat{b}|^2 + |\hat{b} + \hat{c}|^2 + |\hat{c} + \hat{a}|^2$.

**Idea / Strategy:** Expand each squared term using $|\hat{a}| = |\hat{b}| = |\hat{c}| = 1$, then bound $\hat{a}\cdot\hat{b} + \hat{b}\cdot\hat{c} + \hat{c}\cdot\hat{a}$ from below using $|\hat{a} + \hat{b} + \hat{c}|^2 \ge 0$.

**Solution:**
Expand the given expression:

$$S = |\hat{a} + \hat{b}|^2 + |\hat{b} + \hat{c}|^2 + |\hat{c} + \hat{a}|^2$$

$$S = \left(1 + 1 + 2\hat{a}\cdot\hat{b}\right) + \left(1 + 1 + 2\hat{b}\cdot\hat{c}\right) + \left(1 + 1 + 2\hat{c}\cdot\hat{a}\right)$$

$$S = 6 + 2\left(\hat{a}\cdot\hat{b} + \hat{b}\cdot\hat{c} + \hat{c}\cdot\hat{a}\right)$$

Now, for any three vectors, the square of their sum is non-negative:

$$|\hat{a} + \hat{b} + \hat{c}|^2 \ge 0$$

Expanding using Identity 5:

$$|\hat{a}|^2 + |\hat{b}|^2 + |\hat{c}|^2 + 2\left(\hat{a}\cdot\hat{b} + \hat{b}\cdot\hat{c} + \hat{c}\cdot\hat{a}\right) \ge 0$$

$$1 + 1 + 1 + 2\left(\hat{a}\cdot\hat{b} + \hat{b}\cdot\hat{c} + \hat{c}\cdot\hat{a}\right) \ge 0$$

$$\hat{a}\cdot\hat{b} + \hat{b}\cdot\hat{c} + \hat{c}\cdot\hat{a} \ge -\frac{3}{2}$$

Substituting this lower bound back into $S$:

$$S = 6 + 2\left(\hat{a}\cdot\hat{b} + \hat{b}\cdot\hat{c} + \hat{c}\cdot\hat{a}\right) \ge 6 + 2\left(-\frac{3}{2}\right) = 6 - 3 = 3$$

Equality holds when $\hat{a} + \hat{b} + \hat{c} = \vec{0}$ (for example, three coplanar unit vectors separated by $120^\circ$). Thus, the least value is $3$.

### Example 12: Range of the Product of Diagonal Lengths of a Parallelogram (JEE Level)

In a parallelogram $ABCD$, $AB = 2$ and $AD = 3$. If $M$ and $m$ denote the maximum and minimum integral values of the product of the lengths of its diagonals, $AC \cdot BD$, find $M - m$.

**Idea / Strategy:** Let $\vec{AB} = \vec{a}$ and $\vec{AD} = \vec{b}$ with angle $\theta \in (0, \pi)$ between them. Express $|\vec{AC}| = |\vec{a} + \vec{b}|$ and $|\vec{BD}| = |\vec{a} - \vec{b}|$ in terms of $\cos\theta$, multiply them, and use $0 \le \cos^2\theta < 1$.

**Solution:**
Let $\vec{AB} = \vec{a}$ and $\vec{AD} = \vec{b}$, so $|\vec{a}| = 2$ and $|\vec{b}| = 3$. Let $\theta \in (0, \pi)$ be the angle between $\vec{a}$ and $\vec{b}$ (note $\theta \neq 0, \pi$ since $ABCD$ is a non-degenerate parallelogram).

The lengths of the diagonals are:

$$AC = |\vec{a} + \vec{b}| = \sqrt{a^2 + b^2 + 2ab\cos\theta} = \sqrt{4 + 9 + 12\cos\theta} = \sqrt{13 + 12\cos\theta}$$

$$BD = |\vec{a} - \vec{b}| = \sqrt{a^2 + b^2 - 2ab\cos\theta} = \sqrt{4 + 9 - 12\cos\theta} = \sqrt{13 - 12\cos\theta}$$

Multiplying the two lengths:

$$AC \cdot BD = \sqrt{13 + 12\cos\theta}\,\sqrt{13 - 12\cos\theta} = \sqrt{169 - 144\cos^2\theta}$$

Since $\theta \in (0, \pi)$, we have $-1 < \cos\theta < 1$, which gives:

$$0 \le \cos^2\theta < 1$$

Therefore:

$$169 - 144(1) < 169 - 144\cos^2\theta \le 169 - 0$$

$$25 < 169 - 144\cos^2\theta \le 169 \implies 5 < AC \cdot BD \le 13$$

So $AC \cdot BD \in (5, 13]$. Note that $5$ is **not** included because $\cos^2\theta = 1$ would collapse the parallelogram into a line segment.

The minimum integral value is $m = 6$, and the maximum integral value is $M = 13$. Hence:

$$M - m = 13 - 6 = 7$$

---

## Geometrical Interpretation: Scalar Projection and Vector Components

Imagine shining a light straight down onto vector $\vec{b}$ (perpendicular to $\vec{b}$). The "shadow" that $\vec{a}$ casts onto the line of $\vec{b}$ is the geometric meaning of the dot product:

![Vector a decomposed into its projection a1 along b and its orthogonal rejection a2 perpendicular to b.](assets/projection-and-rejection.webp)
*Figure: Decomposing a vector into two orthogonal parts: the component along b and the component perpendicular to b.*

![Diagram illustrating the scalar and vector projection of one vector onto a line parallel to another vector.](content/jee/mathematics/three-dimensional-geometry/assets/scalar-vector-projection.webp)
*Figure: Scalar projection gives the signed length along the target direction, while vector projection attaches the unit direction vector.*

1. **Scalar Projection of $\vec{a}$ on $\vec{b}$:**
   From the right triangle formed by dropping a perpendicular from the tip of $\vec{a}$ to $\vec{b}$, the signed length of the shadow is $|\vec{a}|\cos\theta$. Using the dot product:

$$\text{Scalar projection of }\vec{a}\text{ on }\vec{b} = |\vec{a}|\cos\theta = \frac{\vec{a} \cdot \vec{b}}{|\vec{b}|} = \vec{a} \cdot \hat{b}$$

   This quantity can be positive (when $\theta$ is acute), negative (when $\theta$ is obtuse), or zero (when $\vec{a} \perp \vec{b}$).

2. **Vector Component of $\vec{a}$ along $\vec{b}$ (Vector Projection):**
   To turn the signed length $\vec{a} \cdot \hat{b}$ into a vector pointing along $\vec{b}$, multiply by the unit vector $\hat{b} = \frac{\vec{b}}{|\vec{b}|}$:

$$\vec{a}_{\parallel} = (\vec{a} \cdot \hat{b})\hat{b} = \left(\frac{\vec{a} \cdot \vec{b}}{|\vec{b}|^2}\right)\vec{b}$$

3. **Vector Component of $\vec{a}$ perpendicular to $\vec{b}$ (Vector Rejection):**
   Subtracting the component along $\vec{b}$ from $\vec{a}$ leaves the part of $\vec{a}$ orthogonal to $\vec{b}$:

$$\vec{a}_{\perp} = \vec{a} - (\vec{a} \cdot \hat{b})\hat{b} = \vec{a} - \left(\frac{\vec{a} \cdot \vec{b}}{|\vec{b}|^2}\right)\vec{b}$$

   You can verify that $\vec{a}_{\perp} \cdot \vec{b} = \vec{a}\cdot\vec{b} - \frac{\vec{a}\cdot\vec{b}}{|\vec{b}|^2}(\vec{b}\cdot\vec{b}) = 0$, so $\vec{a}_{\perp} \perp \vec{b}$ always holds.

### Example 13: Distance of a Point from a Line Using Projection (Medium)

Find the perpendicular distance of the point $B(\hat{i} + 2\hat{j} + 3\hat{k})$ from the line passing through $A(4\hat{i} + 2\hat{j} + 2\hat{k})$ and parallel to the vector $\vec{C} = 2\hat{i} + 3\hat{j} + 6\hat{k}$.

**Idea / Strategy:** Let $M$ be the foot of the perpendicular from $B$ to the line. Find $AM$ as the scalar projection of $\vec{AB}$ onto $\vec{C}$, then use Pythagoras' theorem $BM^2 = AB^2 - AM^2$.

**Solution:**
First, compute $\vec{AB}$:

$$\vec{AB} = (\hat{i} + 2\hat{j} + 3\hat{k}) - (4\hat{i} + 2\hat{j} + 2\hat{k}) = -3\hat{i} + \hat{k}$$

Find the squared length $AB^2$:

$$AB^2 = (-3)^2 + 0^2 + 1^2 = 9 + 1 = 10 \implies AB = \sqrt{10}$$

Find the unit vector $\hat{c}$ along $\vec{C} = 2\hat{i} + 3\hat{j} + 6\hat{k}$:

$$|\vec{C}| = \sqrt{2^2 + 3^2 + 6^2} = \sqrt{4 + 9 + 36} = \sqrt{49} = 7$$

$$\hat{c} = \frac{2\hat{i} + 3\hat{j} + 6\hat{k}}{7}$$

The signed length $AM$ is the scalar projection of $\vec{AB}$ onto $\vec{C}$:

$$AM = \vec{AB} \cdot \hat{c} = (-3\hat{i} + \hat{k}) \cdot \left(\frac{2\hat{i} + 3\hat{j} + 6\hat{k}}{7}\right) = \frac{(-3)(2) + (0)(3) + (1)(6)}{7} = \frac{-6 + 6}{7} = 0$$

Since $AM = 0$, $\vec{AB}$ is already perpendicular to $\vec{C}$ (so $M$ coincides with $A$). By Pythagoras' theorem:

$$BM^2 = AB^2 - AM^2 = 10 - 0 = 10 \implies BM = \sqrt{10}$$

The distance of point $B$ from the line is $\sqrt{10}$ units.

### Example 14: Altitude Vector of a Parallelogram (Medium)

Let $\vec{a}$ and $\vec{b}$ be two given vectors forming adjacent sides $\vec{OA} = \vec{a}$ and $\vec{OB} = \vec{b}$ of a parallelogram. Find the altitude vector $\vec{BN}$ of the parallelogram that is perpendicular to $\vec{a}$ (where $N$ lies on the line $OA$).

**Idea / Strategy:** Since $N$ is the foot of the perpendicular from $B$ onto $OA$, $\vec{ON}$ is the vector component of $\vec{b}$ along $\vec{a}$. Then $\vec{BN} = \vec{ON} - \vec{OB}$.

**Solution:**
The vector projection of $\vec{OB} = \vec{b}$ onto $\vec{OA} = \vec{a}$ is:

$$\vec{ON} = (\vec{b} \cdot \hat{a})\hat{a} = \left(\vec{b} \cdot \frac{\vec{a}}{|\vec{a}|}\right)\frac{\vec{a}}{|\vec{a}|} = \left(\frac{\vec{a} \cdot \vec{b}}{|\vec{a}|^2}\right)\vec{a}$$

By the triangle law in $\triangle OBN$, $\vec{OB} + \vec{BN} = \vec{ON}$, so the altitude vector $\vec{BN}$ is:

$$\vec{BN} = \vec{ON} - \vec{OB} = \left(\frac{\vec{a} \cdot \vec{b}}{|\vec{a}|^2}\right)\vec{a} - \vec{b}$$

*(Quick check: $\vec{BN} \cdot \vec{a} = \frac{\vec{a}\cdot\vec{b}}{|\vec{a}|^2}(\vec{a}\cdot\vec{a}) - \vec{b}\cdot\vec{a} = 0$, confirming $\vec{BN} \perp \vec{a}$.)*

---

## Quick Formula Summary

| Concept | Formula | Condition / Domain |
| :--- | :--- | :--- |
| Scalar (Dot) Product | $\vec{a} \cdot \vec{b} = \|\vec{a}\|\|\vec{b}\|\cos\theta$ | $0 \le \theta \le \pi$ |
| Sign of Dot Product | $\vec{a}\cdot\vec{b} > 0$ (acute), $= 0$ ($\perp$), $< 0$ (obtuse) | $\vec{a}, \vec{b} \neq \vec{0}$ |
| Self Dot Product | $\vec{a} \cdot \vec{a} = \|\vec{a}\|^2 = a^2$ | Any vector $\vec{a}$ |
| Component Form | $\vec{a} \cdot \vec{b} = a_1 b_1 + a_2 b_2 + a_3 b_3$ | Orthonormal basis $\{\hat{i}, \hat{j}, \hat{k}\}$ |
| Angle Between Vectors | $\cos\theta = \frac{\vec{a} \cdot \vec{b}}{\|\vec{a}\|\|\vec{b}\|}$ | $\vec{a}, \vec{b} \neq \vec{0}$, $\theta \in [0, \pi]$ |
| Difference of Squares | $(\vec{a} + \vec{b}) \cdot (\vec{a} - \vec{b}) = a^2 - b^2$ | Any $\vec{a}, \vec{b}$ |
| Squared Sum / Difference | $\|\vec{a} \pm \vec{b}\|^2 = a^2 + b^2 \pm 2\vec{a}\cdot\vec{b}$ | Any $\vec{a}, \vec{b}$ |
| Polarization Identity | $\vec{a} \cdot \vec{b} = \frac{1}{4}\left[\|\vec{a}+\vec{b}\|^2 - \|\vec{a}-\vec{b}\|^2\right]$ | Any $\vec{a}, \vec{b}$ |
| Three-Vector Sum Square | $\|\vec{a}+\vec{b}+\vec{c}\|^2 = a^2 + b^2 + c^2 + 2(\vec{a}\cdot\vec{b}+\vec{b}\cdot\vec{c}+\vec{c}\cdot\vec{a})$ | Any $\vec{a}, \vec{b}, \vec{c}$ |
| Scalar Projection of $\vec{a}$ on $\vec{b}$ | $\frac{\vec{a}\cdot\vec{b}}{\|\vec{b}\|} = \vec{a}\cdot\hat{b}$ | $\vec{b} \neq \vec{0}$ (signed scalar) |
| Vector Component along $\vec{b}$ | $(\vec{a}\cdot\hat{b})\hat{b} = \left(\frac{\vec{a}\cdot\vec{b}}{\|\vec{b}\|^2}\right)\vec{b}$ | $\vec{b} \neq \vec{0}$ |
| Vector Component $\perp$ to $\vec{b}$ | $\vec{a} - (\vec{a}\cdot\hat{b})\hat{b}$ | $\vec{b} \neq \vec{0}$ |

---

## Common Mistakes and JEE Traps

1. **Confusing Scalar Projection with Vector Component:**
   - **Wrong:** Writing the projection of $\vec{a}$ on $\vec{b}$ as $\left(\frac{\vec{a}\cdot\vec{b}}{|\vec{b}|^2}\right)\vec{b}$ when asked for the *projection* (a scalar), or giving $\vec{a}\cdot\hat{b}$ when asked for the *vector component*.
   - **Right:** Scalar projection is a number ($\vec{a}\cdot\hat{b}$); vector component along $\vec{b}$ is a vector ($(\vec{a}\cdot\hat{b})\hat{b}$). Also remember scalar projection can be negative!

2. **Cancelling a Vector in a Dot Product Equation:**
   - **Wrong:** Concluding from $\vec{a} \cdot \vec{b} = \vec{a} \cdot \vec{c}$ (with $\vec{a} \neq \vec{0}$) that $\vec{b} = \vec{c}$.
   - **Right:** $\vec{a} \cdot (\vec{b} - \vec{c}) = 0$ only tells us that either $\vec{b} = \vec{c}$ **or** $\vec{a} \perp (\vec{b} - \vec{c})$. You cannot divide by a vector!

3. **Including Degenerate Angles in Geometric Bounds:**
   - **Wrong:** Using $0 \le \cos^2\theta \le 1$ for the angle $\theta$ between adjacent sides of a parallelogram (as in Example 12), which would give $AC \cdot BD \in [1, 2]$.
   - **Right:** In any non-degenerate triangle or parallelogram, $0 < \theta < \pi$, so $\cos^2\theta < 1$ strictly. That is why $5$ is excluded and the minimum integral value is $6$.

4. **Squaring Vector Magnitudes Without Checking Non-Negativity:**
   - **Wrong:** Dropping the $|\vec{a}|^2$ or forgetting the factor of $2$ in $|\vec{a} + 2\vec{b}|^2 = a^2 + 2b^2 + 4\vec{a}\cdot\vec{b}$.
   - **Right:** $|2\vec{b}|^2 = 4b^2$, not $2b^2$. Always square scalar coefficients as well.

---

## Quick Check (Try It Yourself)

**Question 1:** If $|\vec{a}| = 3$, $|\vec{b}| = 4$, and $|\vec{a} + \vec{b}| = 5$, find the value of $|\vec{a} - \vec{b}|$.

<details>
<summary>Show Answer & Explanation</summary>

Square $|\vec{a} + \vec{b}| = 5$:

$$a^2 + b^2 + 2(\vec{a} \cdot \vec{b}) = 25 \implies 9 + 16 + 2(\vec{a} \cdot \vec{b}) = 25 \implies \vec{a} \cdot \vec{b} = 0$$

Now use $|\vec{a} - \vec{b}|^2 = a^2 + b^2 - 2(\vec{a} \cdot \vec{b})$:

$$|\vec{a} - \vec{b}|^2 = 9 + 16 - 0 = 25 \implies |\vec{a} - \vec{b}| = 5$$

</details>

**Question 2:** Find the scalar projection and vector component of $\vec{a} = 2\hat{i} - \hat{j} + 2\hat{k}$ along $\vec{b} = \hat{i} + 2\hat{j} + 2\hat{k}$.

<details>
<summary>Show Answer & Explanation</summary>

First find $|\vec{b}|$ and $\vec{a} \cdot \vec{b}$:

$$|\vec{b}| = \sqrt{1^2 + 2^2 + 2^2} = \sqrt{9} = 3$$

$$\vec{a} \cdot \vec{b} = (2)(1) + (-1)(2) + (2)(2) = 2 - 2 + 4 = 4$$

- **Scalar projection of $\vec{a}$ on $\vec{b}$:**

$$\vec{a} \cdot \hat{b} = \frac{\vec{a} \cdot \vec{b}}{|\vec{b}|} = \frac{4}{3}$$

- **Vector component of $\vec{a}$ along $\vec{b}$:**

$$(\vec{a} \cdot \hat{b})\hat{b} = \frac{4}{3}\left(\frac{\hat{i} + 2\hat{j} + 2\hat{k}}{3}\right) = \frac{4}{9}(\hat{i} + 2\hat{j} + 2\hat{k})$$

</details>

**Question 3:** If $x^2 + y^2 + z^2 = 4$ for real numbers $x, y, z$, find the maximum value of $2x - y + 2z$.

<details>
<summary>Show Answer & Explanation</summary>

Let $\vec{u} = 2\hat{i} - \hat{j} + 2\hat{k}$ and $\vec{v} = x\hat{i} + y\hat{j} + z\hat{k}$. Then:

$$2x - y + 2z = \vec{u} \cdot \vec{v} \le |\vec{u}||\vec{v}|$$

Here $|\vec{u}| = \sqrt{2^2 + (-1)^2 + 2^2} = \sqrt{9} = 3$ and $|\vec{v}| = \sqrt{x^2 + y^2 + z^2} = \sqrt{4} = 2$.

Thus, the maximum value of $2x - y + 2z$ is $3 \times 2 = 6$.

</details>

