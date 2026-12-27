---
deckId: "jee-mathematics-vector-algebra-vector-cross-product-area-and-shortest-distance-deck-01"
lessonId: "jee-mathematics-vector-algebra-vector-cross-product-area-and-shortest-distance"
title: "Vector Cross Product Definitions, Properties, and Determinant Expansion"
subject: "Mathematics"
chapter: "Vector Algebra"
description: "Covers cross product definition, right-hand rule orientation, determinant expansion, orthogonal unit normals, and algebraic properties."
cardCount: 20
---

## Card 1
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [cross-product, definition, geometry]
- **Source:** public/openlearn/content/jee/mathematics/vector-algebra/vector-cross-product-area-and-shortest-distance.md
- **Asset:** assets/cross-product-right-hand-rule.webp

**Front:**
What is the geometric and algebraic definition of the vector cross product $\vec{a} \times \vec{b}$ for two non-zero vectors $\vec{a}$ and $\vec{b}$ inclined at an angle $\theta$ ($0 \le \theta \le \pi$)?

**Hint:**
It produces a vector whose magnitude depends on the sine of the angle between them and whose direction is perpendicular to both vectors.

**Solution:**
**Answer:**
1. The cross product is defined as $\vec{a} \times \vec{b} = |\vec{a}||\vec{b}|\sin\theta \, \hat{n}$.
2. Here, $|\vec{a}||\vec{b}|\sin\theta$ represents the magnitude, and $\hat{n}$ is a unit vector perpendicular to both $\vec{a}$ and $\vec{b}$.
3. The orientation of $\hat{n}$ follows the right-hand screw system when rotating $\vec{a}$ toward $\vec{b}$.

## Card 2
- **Type:** formula
- **Difficulty:** easy
- **Tags:** [cross-product, components, determinant]
- **Source:** public/openlearn/content/jee/mathematics/vector-algebra/vector-cross-product-area-and-shortest-distance.md

**Front:**
Write the $3 \times 3$ determinant expression for the cross product of two vectors $\vec{a} = a_1\hat{i} + a_2\hat{j} + a_3\hat{k}$ and $\vec{b} = b_1\hat{i} + b_2\hat{j} + b_3\hat{k}$.

**Hint:**
The first row consists of unit vectors $\hat{i}, \hat{j}, \hat{k}$, followed by the components of $\vec{a}$ and $\vec{b}$.

**Solution:**
**Answer:**
1. Form the determinant with standard unit vectors in the first row:
$$
\vec{a} \times \vec{b} = \begin{vmatrix} \hat{i} & \hat{j} & \hat{k} \\ a_1 & a_2 & a_3 \\ b_1 & b_2 & b_3 \end{vmatrix}
$$
2. Expand along the first row:
$$
= (a_2 b_3 - a_3 b_2)\hat{i} - (a_1 b_3 - a_3 b_1)\hat{j} + (a_1 b_2 - a_2 b_1)\hat{k}
$$

## Card 3
- **Type:** formula
- **Difficulty:** easy
- **Tags:** [unit-vector, perpendicular, cross-product]
- **Source:** public/openlearn/content/jee/mathematics/vector-algebra/vector-cross-product-area-and-shortest-distance.md

**Front:**
What are the formulas for unit vectors perpendicular to the plane containing two non-collinear vectors $\vec{a}$ and $\vec{b}$?

**Hint:**
Divide the cross product vector by its magnitude and consider both opposing directions.

**Solution:**
**Answer:**
1. The unit vectors perpendicular to the plane of $\vec{a}$ and $\vec{b}$ are given by:
$$
\hat{n} = \pm \frac{\vec{a} \times \vec{b}}{|\vec{a} \times \vec{b}|}
$$
2. The $\pm$ sign accounts for the two opposite normal directions (upward and downward relative to the plane).

## Card 4
- **Type:** derivation
- **Difficulty:** medium
- **Tags:** [lagrange-identity, cross-product, dot-product]
- **Source:** public/openlearn/content/jee/mathematics/vector-algebra/vector-cross-product-area-and-shortest-distance.md

**Front:**
State and derive Lagrange's identity expressing $|\vec{a} \times \vec{b}|^2$ in terms of dot products and magnitudes.

**Hint:**
Start with $|\vec{a} \times \vec{b}|^2 = (|\vec{a}|| \vec{b}|\sin\theta)^2$ and use $\sin^2\theta = 1 - \cos^2\theta$.

**Solution:**
**Answer:**
1. Starting from magnitude squared:
$$
|\vec{a} \times \vec{b}|^2 = (|\vec{a}||\vec{b}|\sin\theta)^2 = a^2 b^2 \sin^2\theta
$$
2. Substitute $\sin^2\theta = 1 - \cos^2\theta$:
$$
= a^2 b^2 (1 - \cos^2\theta) = a^2 b^2 - a^2 b^2 \cos^2\theta
$$
3. Since $\vec{a} \cdot \vec{b} = ab\cos\theta$, we substitute $a^2 b^2 \cos^2\theta = (\vec{a} \cdot \vec{b})^2$ to get:
$$
|\vec{a} \times \vec{b}|^2 = a^2 b^2 - (\vec{a} \cdot \vec{b})^2 = \begin{vmatrix} \vec{a} \cdot \vec{a} & \vec{a} \cdot \vec{b} \\ \vec{b} \cdot \vec{a} & \vec{b} \cdot \vec{b} \end{vmatrix}
$$

## Card 5
- **Type:** application
- **Difficulty:** easy
- **Tags:** [angle-between-vectors, sin-theta, cross-product]
- **Source:** public/openlearn/content/jee/mathematics/vector-algebra/vector-cross-product-area-and-shortest-distance.md

**Front:**
How can you determine the sine of the angle $\theta$ between two non-zero vectors $\vec{a}$ and $\vec{b}$ using their cross product?

**Hint:**
Take the magnitude of both sides of the cross product definition equation.

**Solution:**
**Answer:**
1. From $\vec{a} \times \vec{b} = |\vec{a}||\vec{b}|\sin\theta \, \hat{n}$, take magnitudes:
$$
|\vec{a} \times \vec{b}| = |\vec{a}|| \vec{b}|\sin\theta |\hat{n}|
$$
2. Since $|\hat{n}| = 1$ and $\sin\theta \ge 0$ for $0 \le \theta \le \pi$:
$$
\sin\theta = \frac{|\vec{a} \times \vec{b}|}{|\vec{a}||\vec{b}|}
$$

## Card 6
- **Type:** comparison
- **Difficulty:** medium
- **Tags:** [dot-product, cross-product, comparison]
- **Source:** public/openlearn/content/jee/mathematics/vector-algebra/vector-cross-product-area-and-shortest-distance.md

**Front:**
Compare the algebraic commutativity and result types of the dot product ($\vec{a} \cdot \vec{b}$) versus the cross product ($\vec{a} \times \vec{b}$).

**Hint:**
Consider whether swapping the order changes the sign or value, and whether the output is a scalar or a vector.

**Solution:**
**Answer:**
1. **Result type:** Dot product yields a scalar ($|\vec{a}||\vec{b}|\cos\theta$); cross product yields a vector ($|\vec{a}||\vec{b}|\sin\theta \, \hat{n}$).
2. **Commutativity:** Dot product is commutative ($\vec{a} \cdot \vec{b} = \vec{b} \cdot \vec{a}$); cross product is anti-commutative ($\vec{a} \times \vec{b} = -(\vec{b} \times \vec{a})$).

## Card 7
- **Type:** trap
- **Difficulty:** medium
- **Tags:** [collinearity, parallel-vectors, trap]
- **Source:** public/openlearn/content/jee/mathematics/vector-algebra/vector-cross-product-area-and-shortest-distance.md

**Front:**
If $\vec{a} \times \vec{b} = \vec{0}$ for two vectors, does it always imply that either $\vec{a} = \vec{0}$ or $\vec{b} = \vec{0}$? Explain the common trap.

**Hint:**
Think about parallel vectors whose cross product is zero even when both are non-zero.

**Solution:**
**Answer:**
1. **Trap:** Assuming one vector must be the zero vector.
2. **Fact:** $\vec{a} \times \vec{b} = \vec{0}$ holds if and only if $\vec{a}$ and $\vec{b}$ are collinear ($\vec{a} = \lambda\vec{b}$), which includes non-zero parallel or anti-parallel vectors.

## Card 8
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [basis-vectors, cross-product, unit-vectors]
- **Source:** public/openlearn/content/jee/mathematics/vector-algebra/vector-cross-product-area-and-shortest-distance.md

**Front:**
What are the cross products of identical standard unit vectors ($\hat{i} \times \hat{i}$, $\hat{j} \times \hat{j}$, $\hat{k} \times \hat{k}$) and cyclic cross products ($\hat{i} \times \hat{j}$, $\hat{j} \times \hat{k}$, $\hat{k} \times \hat{i}$)?

**Hint:**
Parallel vectors have an angle of $0^\circ$, while cyclic unit vectors follow right-handed orthogonal orientation.

**Solution:**
**Answer:**
1. **Self cross products:** $\hat{i} \times \hat{i} = \hat{j} \times \hat{j} = \hat{k} \times \hat{k} = \vec{0}$ (since angle is $0^\circ$).
2. **Cyclic products:** $\hat{i} \times \hat{j} = \hat{k}$, $\hat{j} \times \hat{k} = \hat{i}$, and $\hat{k} \times \hat{i} = \hat{j}$.

## Card 9
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [orthogonality, dot-product, cross-product]
- **Source:** public/openlearn/content/jee/mathematics/vector-algebra/vector-cross-product-area-and-shortest-distance.md

**Front:**
How do the dot products of the cross product vector $(\vec{a} \times \vec{b})$ with its constituent vectors $\vec{a}$ and $\vec{b}$ behave? State the mathematical identity.

**Hint:**
A vector is always perpendicular to its own cross product.

**Solution:**
**Answer:**
1. Since $\vec{a} \times \vec{b}$ is perpendicular to the plane containing $\vec{a}$ and $\vec{b}$, it is orthogonal to both input vectors:
$$
(\vec{a} \times \vec{b}) \cdot \vec{a} = 0 \quad \text{and} \quad (\vec{a} \times \vec{b}) \cdot \vec{b} = 0
$$

## Card 10
- **Type:** derivation
- **Difficulty:** hard
- **Tags:** [distributivity, cross-product, vector-algebra]
- **Source:** public/openlearn/content/jee/mathematics/vector-algebra/vector-cross-product-area-and-shortest-distance.md

**Front:**
Outline the derivation of the distributive property $\vec{a} \times (\vec{b} + \vec{c}) = \vec{a} \times \vec{b} + \vec{a} \times \vec{c}$ using geometric projection and component expansions.

**Hint:**
Projecting a vector sum onto a plane perpendicular to $\vec{a}$ scales and rotates each vector component linearly.

**Solution:**
**Answer:**
1. Express $\vec{a}$, $\vec{b}$, and $\vec{c}$ in component form: $a_i, b_i, c_i$.
2. Substitute into the determinant definition of cross product:
$$
\vec{a} \times (\vec{b} + \vec{c}) = \begin{vmatrix} \hat{i} & \hat{j} & \hat{k} \\ a_1 & a_2 & a_3 \\ b_1+c_1 & b_2+c_2 & b_3+c_3 \end{vmatrix}
$$
3. By determinant linearity along rows, this splits into the sum of two determinants equal to $\vec{a} \times \vec{b} + \vec{a} \times \vec{c}$.

## Card 11
- **Type:** application
- **Difficulty:** easy
- **Tags:** [parallel-condition, scalar-multiple, cross-product]
- **Source:** public/openlearn/content/jee/mathematics/vector-algebra/vector-cross-product-area-and-shortest-distance.md

**Front:**
If two vectors $\vec{a} = 2\hat{i} + 3\hat{j} - 5\hat{k}$ and $\vec{b} = m\hat{i} + n\hat{j} + 12\hat{k}$ are parallel ($\vec{a} \times \vec{b} = \vec{0}$), what equations determine $m$ and $n$?

**Hint:**
Expand the cross product determinant component-wise and set each component coefficient to zero.

**Solution:**
**Answer:**
1. Compute $\vec{a} \times \vec{b} = \begin{vmatrix} \hat{i} & \hat{j} & \hat{k} \\ 2 & 3 & -5 \\ m & n & 12 \end{vmatrix} = (36 + 5n)\hat{i} - (24 + 5m)\hat{j} + (2n - 3m)\hat{k}$.
2. Setting each component to zero yields:
$$
36 + 5n = 0 \implies n = -\frac{36}{5}, \quad 24 + 5m = 0 \implies m = -\frac{24}{5}
$$

## Card 12
- **Type:** comparison
- **Difficulty:** medium
- **Tags:** [associativity, cross-product, vector-algebra]
- **Source:** public/openlearn/content/jee/mathematics/vector-algebra/vector-cross-product-area-and-shortest-distance.md

**Front:**
Is the cross product associative? That is, does $(\vec{a} \times \vec{b}) \times \vec{c} = \vec{a} \times (\vec{b} \times \vec{c})$ hold in general? Provide a counterexample or explanation.

**Hint:**
Test with unit vectors like $\hat{i}$ and $\hat{j}$.

**Solution:**
**Answer:**
1. **Property:** The cross product is **non-associative**.
2. **Counterexample:** Let $\vec{a} = \hat{i}, \vec{b} = \hat{i}, \vec{c} = \hat{j}$. Then $(\hat{i} \times \hat{i}) \times \hat{j} = \vec{0} \times \hat{j} = \vec{0}$, whereas $\hat{i} \times (\hat{i} \times \hat{j}) = \hat{i} \times \hat{k} = -\hat{j}$. Since $\vec{0} \neq -\hat{j}$, associativity fails.

## Card 13
- **Type:** trap
- **Difficulty:** medium
- **Tags:** [anti-cyclic, cross-product, sign-convention]
- **Source:** public/openlearn/content/jee/mathematics/vector-algebra/vector-cross-product-area-and-shortest-distance.md

**Front:**
What is the result of reversing the order in cyclic cross products, such as $\hat{j} \times \hat{i}$, $\hat{k} \times \hat{j}$, and $\hat{i} \times \hat{k}$? Explain the sign change.

**Hint:**
Reversing the rotation direction on a right-handed screw reverses the advance direction.

**Solution:**
**Answer:**
1. By anti-commutativity, reversing the order introduces a negative sign:
$$
\hat{j} \times \hat{i} = -\hat{k}, \quad \hat{k} \times \hat{j} = -\hat{i}, \quad \hat{i} \times \hat{k} = -\hat{j}
$$
2. **Trap:** Forgetting the negative sign when computing determinants or cross products in anti-cyclic order.

## Card 14
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [vector-product, terminology, definition]
- **Source:** public/openlearn/content/jee/mathematics/vector-algebra/vector-cross-product-area-and-shortest-distance.md

**Front:**
Why is the cross product termed a "vector product" as opposed to the dot product being a "scalar product"?

**Hint:**
Look at the algebraic nature of the resulting quantity.

**Solution:**
**Answer:**
1. The dot product multiplies two vectors to yield a scalar quantity ($\vec{a} \cdot \vec{b} \in \mathbb{R}$).
2. The cross product multiplies two vectors to yield a new vector quantity ($\vec{a} \times \vec{b} \in \mathbb{R}^3$) possessing both magnitude and spatial direction.

## Card 15
- **Type:** formula
- **Difficulty:** medium
- **Tags:** [lagrange-identity, determinant, formula]
- **Source:** public/openlearn/content/jee/mathematics/vector-algebra/vector-cross-product-area-and-shortest-distance.md

**Front:**
Express Lagrange's identity in terms of a $2 \times 2$ Gram determinant involving dot products $\vec{a} \cdot \vec{a}$, $\vec{a} \cdot \vec{b}$, and $\vec{b} \cdot \vec{b}$.

**Hint:**
Write the scalar squares as self-dot-products.

**Solution:**
**Answer:**
1. Lagrange's identity can be written as the determinant of inner products:
$$
|\vec{a} \times \vec{b}|^2 = \begin{vmatrix} \vec{a} \cdot \vec{a} & \vec{a} \cdot \vec{b} \\ \vec{b} \cdot \vec{a} & \vec{b} \cdot \vec{b} \end{vmatrix}
$$
2. Expanding this $2 \times 2$ determinant gives $(\vec{a} \cdot \vec{a})(\vec{b} \cdot \vec{b}) - (\vec{a} \cdot \vec{b})^2 = a^2 b^2 - (a b \cos\theta)^2$.

## Card 16
- **Type:** application
- **Difficulty:** medium
- **Tags:** [perpendicular-plane, unit-normal, points]
- **Source:** public/openlearn/content/jee/mathematics/vector-algebra/vector-cross-product-area-and-shortest-distance.md

**Front:**
Given three points $A(1, -1, 2)$, $B(2, 0, -1)$, and $C(0, 2, 1)$, set up the vectors needed to find the unit normal vector to their plane.

**Hint:**
Form vectors $\vec{AB}$ and $\vec{BC}$ by subtracting coordinates.

**Solution:**
**Answer:**
1. Compute vector $\vec{AB}$:
$$
\vec{a} = \vec{AB} = (2-1)\hat{i} + (0-(-1))\hat{j} + (-1-2)\hat{k} = \hat{i} + \hat{j} - 3\hat{k}
$$
2. Compute vector $\vec{BC}$:
$$
\vec{b} = \vec{BC} = (0-2)\hat{i} + (2-0)\hat{j} + (1-(-1))\hat{k} = -2\hat{i} + 2\hat{j} + 2\hat{k}
$$

## Card 17
- **Type:** derivation
- **Difficulty:** hard
- **Tags:** [sine-angle, cross-product, derivation]
- **Source:** public/openlearn/content/jee/mathematics/vector-algebra/vector-cross-product-area-and-shortest-distance.md

**Front:**
Derive the formula $\sin\theta = \frac{|\vec{a} \times \vec{b}|}{|\vec{a}||\vec{b}|}$ starting from the definition of cross product magnitude.

**Hint:**
Take magnitudes and use the property $|\hat{n}| = 1$.

**Solution:**
**Answer:**
1. Start with the cross product definition: $\vec{a} \times \vec{b} = |\vec{a}||\vec{b}|\sin\theta \, \hat{n}$.
2. Take absolute magnitude on both sides:
$$
|\vec{a} \times \vec{b}| = ||\vec{a}||\vec{b}|\sin\theta \, \hat{n}| = |\vec{a}||\vec{b}||\sin\theta| |\hat{n}|
$$
3. Since $0 \le \theta \le \pi$, $\sin\theta \ge 0$, and $|\hat{n}| = 1$:
$$
|\vec{a} \times \vec{b}| = |\vec{a}||\vec{b}|\sin\theta \implies \sin\theta = \frac{|\vec{a} \times \vec{b}|}{|\vec{a}||\vec{b}|}
$$

## Card 18
- **Type:** trap
- **Difficulty:** hard
- **Tags:** [simultaneous-zero, collinear, orthogonal, trap]
- **Source:** public/openlearn/content/jee/mathematics/vector-algebra/vector-cross-product-area-and-shortest-distance.md

**Front:**
If both $\vec{a} \times \vec{b} = \vec{0}$ and $\vec{a} \cdot \vec{b} = 0$ hold simultaneously for two vectors $\vec{a}$ and $\vec{b}$, what can you definitively conclude about $\vec{a}$ or $\vec{b}$?

**Hint:**
Can two non-zero vectors be both parallel and perpendicular at the same time?

**Solution:**
**Answer:**
1. **Analysis:** $\vec{a} \times \vec{b} = \vec{0}$ implies $\vec{a}, \vec{b}$ are parallel, while $\vec{a} \cdot \vec{b} = 0$ implies they are perpendicular.
2. **Conclusion:** Since no two non-zero vectors can be both parallel and perpendicular simultaneously, at least one must be the zero vector ($\vec{a} = \vec{0}$ or $\vec{b} = \vec{0}$).

## Card 19
- **Type:** diagram
- **Difficulty:** medium
- **Tags:** [right-hand-rule, orientation, diagram]
- **Source:** public/openlearn/content/jee/mathematics/vector-algebra/vector-cross-product-area-and-shortest-distance.md
- **Asset:** assets/cross-product-right-hand-rule.webp

**Front:**
Explain how the right-hand rule depicted in `assets/cross-product-right-hand-rule.webp` determines whether $\vec{a} \times \vec{b}$ points upward or downward relative to the plane of $\vec{a}$ and $\vec{b}$.

**Hint:**
Curl the fingers of your right hand from the first vector to the second vector.

**Solution:**
**Answer:**
1. Align your right hand such that the fingers curl from vector $\vec{a}$ to vector $\vec{b}$ through the angle $\theta$.
2. The extended thumb points in the direction of $\vec{a} \times \vec{b}$, establishing the standard right-handed orientation.

## Card 20
- **Type:** quiz
- **Difficulty:** medium
- **Tags:** [quiz-practice, cross-product, angle]
- **Source:** public/openlearn/content/jee/mathematics/vector-algebra/vector-cross-product-area-and-shortest-distance.md

**Front:**
If $|\vec{a} \cdot \vec{b}| = 5$ and $|\vec{a} \times \vec{b}| = 12$, find the acute angle $\theta$ between $\vec{a}$ and $\vec{b}$.

**Hint:**
Divide $|\vec{a} \times \vec{b}|$ by $|\vec{a} \cdot \vec{b}|$ to obtain $\tan\theta$.

**Solution:**
**Answer:**
1. We have $ab|\cos\theta| = 5$ and $ab\sin\theta = 12$.
2. Dividing the second by the first gives $\tan\theta = \frac{12}{5}$ for the acute angle.
3. From a $5$-$12$-$13$ right triangle, $\cos\theta = \frac{5}{13}$, so $\theta = \cos^{-1}\left(\frac{5}{13}\right)$.
