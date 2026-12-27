---
deckId: "jee-mathematics-vector-algebra-scalar-triple-product-parallelepiped-and-tetrahedron-deck-01"
lessonId: "jee-mathematics-vector-algebra-scalar-triple-product-parallelepiped-and-tetrahedron"
title: "Scalar Triple Product, Parallelepiped, and Coplanarity"
subject: "Mathematics"
chapter: "Vector Algebra"
description: "Meaningful three-vector products, the box product, parallelepiped volume and center, coplanarity, and box-product identities."
cardCount: 20
---

# Scalar Triple Product, Parallelepiped, and Coplanarity

Meaningful three-vector products, the box product, parallelepiped volume and center, coplanarity, and box-product identities.

## Card 1

- **Type:** definition
- **Difficulty:** easy
- **Tags:** vector-products, meaningful-expressions, scalar-triple-product
- **Source:** Products of Three Vectors

**Front:**
For three non-zero vectors $\vec{a}, \vec{b}, \vec{c}$, is the expression $(\vec{a}\cdot\vec{b})\times\vec{c}$ meaningful? Justify using the input types each product requires.

**Hint:**
Evaluate the bracket first and ask what kind of object it produces; recall which types the cross product accepts.

**Solution:**
**Answer:** No — it is meaningless.

- Inside the brackets, $\vec{a}\cdot\vec{b}$ is a **scalar**, not a vector.
- The cross product $\times$ is defined only between two vectors, so $(\text{scalar})\times\vec{c}$ is undefined.
- By contrast, $(\vec{a}\times\vec{b})\cdot\vec{c}$ is meaningful because $\vec{a}\times\vec{b}$ is a vector and its dot product with $\vec{c}$ gives a scalar.
- Trap: evaluating left to right without checking the intermediate type is the usual mistake.

## Card 2

- **Type:** definition
- **Difficulty:** easy
- **Tags:** scalar-triple-product, box-product, notation
- **Source:** Scalar Triple Product (Box Product) and Parallelepiped

**Front:**
Define the scalar triple product of three vectors $\vec{a}, \vec{b}, \vec{c}$, give its bracket notation, and state two alternative names.

**Hint:**
Combine a cross product of the first two vectors with a dot product against the third; think of the three names used in the lesson.

**Solution:**
**Answer:** $(\vec{a}\times\vec{b})\cdot\vec{c}$, written $[\vec{a}\ \vec{b}\ \vec{c}]$; also called the **box product** or **mixed product**.

- It produces a single signed scalar.
- The dot and cross may be interchanged: $\vec{a}\cdot(\vec{b}\times\vec{c}) = (\vec{a}\times\vec{b})\cdot\vec{c}$.
- Its magnitude equals the volume of the parallelepiped on $\vec{a}, \vec{b}, \vec{c}$ as coterminous edges.

## Card 3

- **Type:** definition
- **Difficulty:** easy
- **Tags:** parallelepiped, coterminous-edges, geometry
- **Source:** Scalar Triple Product (Box Product) and Parallelepiped

**Front:**
What is a parallelepiped, and how are its coterminous edges used to define it geometrically?

**Hint:**
Think of a 3D prism built from parallel faces and identify the three edges that meet at a single vertex.

**Solution:**
**Answer:** A 3D prism whose base and all six faces are parallelograms; its three coterminous edges meeting at a vertex $O$ are vectors $\vec{a}, \vec{b}, \vec{c}$.

- The parallelogram formed by $\vec{a}$ and $\vec{b}$ is taken as the base, with area $|\vec{a}\times\vec{b}|$.
- The third edge $\vec{c}$ determines the height perpendicular to that base.
- Its signed volume is the box product $[\vec{a}\ \vec{b}\ \vec{c}]$; the physical volume is its absolute value.

## Card 4

- **Type:** formula
- **Difficulty:** medium
- **Tags:** scalar-triple-product, angle-formula, magnitudes
- **Source:** Scalar Triple Product (Box Product) and Parallelepiped

**Front:**
Express $[\vec{a}\ \vec{b}\ \vec{c}]$ in terms of $|\vec{a}|$, $|\vec{b}|$, $|\vec{c}|$, the angle $\theta$ between $\vec{a}$ and $\vec{b}$, and the angle $\phi$ between $\vec{a}\times\vec{b}$ and $\vec{c}$.

**Hint:**
Start from the cross-product magnitude-angle form for $\vec{a}\times\vec{b}$ and then take its dot product with $\vec{c}$.

**Solution:**
**Answer:** $[\vec{a}\ \vec{b}\ \vec{c}] = |\vec{a}||\vec{b}||\vec{c}|\sin\theta\cos\phi$.

- Write $\vec{a}\times\vec{b} = |\vec{a}||\vec{b}|\sin\theta\,\hat{n}$, where $\hat{n}$ is perpendicular to the plane of $\vec{a},\vec{b}$.
- Then $(\vec{a}\times\vec{b})\cdot\vec{c} = |\vec{a}||\vec{b}|\sin\theta\,(\hat{n}\cdot\vec{c}) = |\vec{a}||\vec{b}||\vec{c}|\sin\theta\cos\phi$.
- Conditions: $\theta$ is between $\vec{a}$ and $\vec{b}$; $\phi$ is between $\vec{a}\times\vec{b}$ and $\vec{c}$ (so the sign tracks handedness).

## Card 5

- **Type:** formula
- **Difficulty:** easy
- **Tags:** parallelepiped, volume, absolute-value
- **Source:** Scalar Triple Product (Box Product) and Parallelepiped

**Front:**
Write the volume of a parallelepiped whose coterminous edges are $\vec{a}, \vec{b}, \vec{c}$.

**Hint:**
Base area multiplied by perpendicular height is a signed box product; geometry needs a non-negative quantity.

**Solution:**
**Answer:** $V = |[\vec{a}\ \vec{b}\ \vec{c}]|$ cubic units.

- Base area $= |\vec{a}\times\vec{b}|$; perpendicular height $h = |\vec{c}||\cos\phi|$.
- Thus $V = |\vec{a}\times\vec{b}||\vec{c}||\cos\phi| = |[\vec{a}\ \vec{b}\ \vec{c}]|$.
- Conditions: $\vec{a}, \vec{b}, \vec{c}$ must be coterminous edges of the parallelepiped.
- Trap: the determinant value itself is signed; the negative sign only records left-handed orientation.

## Card 6

- **Type:** formula
- **Difficulty:** medium
- **Tags:** parallelepiped, center, position-vector
- **Source:** Scalar Triple Product (Box Product) and Parallelepiped

**Front:**
A parallelepiped has one vertex at the origin $O$ and coterminous edges $\vec{OA}=\vec{a}$, $\vec{OB}=\vec{b}$, $\vec{OC}=\vec{c}$. Give the position vector of its center.

**Hint:**
The center is the concurrent bisection point of the space diagonals; use midpoint reasoning on a body diagonal.

**Solution:**
**Answer:** $\vec{P} = \dfrac{\vec{a}+\vec{b}+\vec{c}}{2} = \dfrac{\vec{OA}+\vec{OB}+\vec{OC}}{2}$.

- The space diagonals and the lines joining midpoints of opposite edge pairs are concurrent and bisected at the center.
- A body diagonal runs from $\vec{0}$ to $\vec{a}+\vec{b}+\vec{c}$, whose midpoint is $\frac{\vec{a}+\vec{b}+\vec{c}}{2}$.
- Condition: the origin is at one vertex and $\vec{a},\vec{b},\vec{c}$ are the three coterminous edges from it.

## Card 7

- **Type:** formula
- **Difficulty:** medium
- **Tags:** determinant-form, scalar-triple-product, components
- **Source:** Properties of the Scalar Triple Product

**Front:**
For $\vec{a}=a_1\hat{i}+a_2\hat{j}+a_3\hat{k}$, $\vec{b}=b_1\hat{i}+b_2\hat{j}+b_3\hat{k}$, and $\vec{c}=c_1\hat{i}+c_2\hat{j}+c_3\hat{k}$, write $[\vec{a}\ \vec{b}\ \vec{c}]$ as a determinant.

**Hint:**
Arrange each vector's components as a row of a $3\times 3$ determinant.

**Solution:**
**Answer:** $[\vec{a}\ \vec{b}\ \vec{c}] = \begin{vmatrix} a_1 & a_2 & a_3 \\ b_1 & b_2 & b_3 \\ c_1 & c_2 & c_3 \end{vmatrix}$.

- The box product is signed; swapping two rows reverses the sign, matching the sign change from swapping two vectors.
- Row order matters: $[\vec{a}\ \vec{b}\ \vec{c}]$ uses $\vec{a}$ first, $\vec{b}$ second, $\vec{c}$ third.

## Card 8

- **Type:** formula
- **Difficulty:** medium
- **Tags:** coplanarity, linear-dependence, zero-box-product
- **Source:** Properties of the Scalar Triple Product

**Front:**
State the necessary and sufficient condition, using the scalar triple product, for three vectors $\vec{a}, \vec{b}, \vec{c}$ to be coplanar (linearly dependent).

**Hint:**
Relate coplanarity to the volume of the parallelepiped the three vectors would span.

**Solution:**
**Answer:** $[\vec{a}\ \vec{b}\ \vec{c}] = 0 \iff \vec{a}, \vec{b}, \vec{c}$ are coplanar (linearly dependent).

- If the vectors lie in one plane, the parallelepiped has zero volume, so the box product vanishes.
- Conversely, $[\vec{a}\ \vec{b}\ \vec{c}] = 0$ forces the determinant to vanish, so the vectors are linearly dependent.
- Immediate cases: $[\vec{a}\ \vec{a}\ \vec{b}] = 0$ and $[\vec{a}\ k\vec{a}\ \vec{b}] = 0$ because two vectors are equal or parallel.
- Trap: for non-coplanarity, require $[\vec{a}\ \vec{b}\ \vec{c}] \neq 0$.

## Card 9

- **Type:** derivation
- **Difficulty:** medium
- **Tags:** parallelepiped, volume, geometric-derivation
- **Source:** Scalar Triple Product (Box Product) and Parallelepiped

**Front:**
Derive the volume formula for a parallelepiped from its base area and perpendicular height using coterminous edges $\vec{a}, \vec{b}, \vec{c}$.

**Hint:**
Take the parallelogram spanned by $\vec{a}$ and $\vec{b}$ as the base, then project $\vec{c}$ onto the base normal.

**Solution:**
**Answer:** $V = |\vec{a}\times\vec{b}||\vec{c}||\cos\phi| = |[\vec{a}\ \vec{b}\ \vec{c}]|$.

- Base area: the parallelogram formed by $\vec{a}$ and $\vec{b}$ has area $|\vec{a}\times\vec{b}|$, with normal $\vec{n}=\vec{a}\times\vec{b}$.
- Height: if $\phi$ is the angle between $\vec{c}$ and $\vec{n}$, the perpendicular height is $h = |\vec{c}||\cos\phi|$.
- Multiply: $V = (\text{Base area})\times(\text{Height}) = |\vec{a}\times\vec{b}||\vec{c}||\cos\phi| = |(\vec{a}\times\vec{b})\cdot\vec{c}| = |[\vec{a}\ \vec{b}\ \vec{c}]|$.
- The absolute value is required because the signed box product is negative for a left-handed system.

## Card 10

- **Type:** derivation
- **Difficulty:** hard
- **Tags:** sum-identity, box-product, determinant-proof
- **Source:** Properties of the Scalar Triple Product

**Front:**
Using the non-coplanar basis determinant, prove that $[\vec{a}+\vec{b}\ \ \vec{b}+\vec{c}\ \ \vec{c}+\vec{a}] = 2[\vec{a}\ \vec{b}\ \vec{c}]$.

**Hint:**
Write each new vector in the basis $\{\vec{a},\vec{b},\vec{c}\}$ and read off the rows of a $3\times 3$ coefficient determinant.

**Solution:**
**Answer:** The coefficient determinant is $\begin{vmatrix} 1 & 1 & 0 \\ 0 & 1 & 1 \\ 1 & 0 & 1 \end{vmatrix} = 2$, so the box product is $2[\vec{a}\ \vec{b}\ \vec{c}]$.

- Express $\vec{a}+\vec{b}=(1,1,0)$, $\vec{b}+\vec{c}=(0,1,1)$, $\vec{c}+\vec{a}=(1,0,1)$ in the basis $\{\vec{a},\vec{b},\vec{c}\}$.
- By multilinearity, $[\vec{a}+\vec{b}\ \ \vec{b}+\vec{c}\ \ \vec{c}+\vec{a}] = \det(\text{coefficient matrix})[\vec{a}\ \vec{b}\ \vec{c}]$.
- Expanding: $1(1-0)-1(0-1)+0 = 1+1 = 2$.
- Companion identity: $[\vec{a}-\vec{b}\ \ \vec{b}-\vec{c}\ \ \vec{c}-\vec{a}] = 0$, since the three difference vectors are coplanar.

## Card 11

- **Type:** application
- **Difficulty:** medium
- **Tags:** parallelepiped, volume, determinant
- **Source:** Scalar Triple Product (Box Product) and Parallelepiped

**Front:**
Find the volume of the parallelepiped with coterminous edges $\vec{a}=2\hat{i}-3\hat{j}+4\hat{k}$, $\vec{b}=\hat{i}+2\hat{j}-2\hat{k}$, $\vec{c}=3\hat{i}-\hat{j}+\hat{k}$.

**Hint:**
Form the $3\times 3$ determinant of the components and remember that geometric volume is non-negative.

**Solution:**
**Answer:** $7$ cubic units.

- Compute $[\vec{a}\ \vec{b}\ \vec{c}] = \begin{vmatrix} 2 & -3 & 4 \\ 1 & 2 & -2 \\ 3 & -1 & 1 \end{vmatrix}$.
- First row: $2(2-2) + 3(1+6) + 4(-1-6) = 0 + 21 - 28 = -7$.
- Volume $V = |[\vec{a}\ \vec{b}\ \vec{c}]| = |-7| = 7$ cubic units.
- Trap: $-7$ is the signed box product (left-handed orientation), not the volume.

## Card 12

- **Type:** application
- **Difficulty:** medium
- **Tags:** coplanarity, parameter, determinant
- **Source:** Properties of the Scalar Triple Product

**Front:**
If $\vec{a}=\hat{i}-\hat{j}+\hat{k}$, $\vec{b}=\hat{i}+2\hat{j}-\hat{k}$, and $\vec{c}=3\hat{i}+p\hat{j}+5\hat{k}$ are coplanar, find $p$.

**Hint:**
Coplanarity makes a certain $3\times 3$ determinant vanish; expand and solve the resulting linear equation for $p$.

**Solution:**
**Answer:** $p = -6$.

- Coplanarity gives $\begin{vmatrix} 1 & -1 & 1 \\ 1 & 2 & -1 \\ 3 & p & 5 \end{vmatrix} = 0$.
- Expand along the first row: $1(10+p) - (-1)(5+3) + 1(p-6) = 0$.
- Simplify: $(10+p) + 8 + (p-6) = 0 \implies 2p + 12 = 0 \implies p = -6$.
- Check: the three vectors then have zero box product, confirming coplanarity.

## Card 13

- **Type:** application
- **Difficulty:** hard
- **Tags:** non-coplanar, parameter, basis-determinant
- **Source:** Properties of the Scalar Triple Product

**Front:**
If $\vec{a}, \vec{b}, \vec{c}$ are non-coplanar vectors and $\lambda$ is real, for which $\lambda$ are the vectors $\vec{a}+2\vec{b}+3\vec{c}$, $\lambda\vec{b}+4\vec{c}$, and $(2\lambda-1)\vec{c}$ non-coplanar?

**Hint:**
Put the three coefficient rows in the non-coplanar basis $\{\vec{a},\vec{b},\vec{c}\}$ and examine when the upper-triangular determinant is non-zero.

**Solution:**
**Answer:** For all real $\lambda$ except $\lambda = 0$ and $\lambda = \dfrac{1}{2}$.

- Coefficient matrix: $\begin{vmatrix} 1 & 2 & 3 \\ 0 & \lambda & 4 \\ 0 & 0 & 2\lambda-1 \end{vmatrix} = 1\cdot\lambda\cdot(2\lambda-1)$.
- Since $[\vec{a}\ \vec{b}\ \vec{c}]\neq 0$, coplanarity occurs exactly when $\lambda(2\lambda-1)=0$, i.e. $\lambda=0$ or $\lambda=\frac{1}{2}$.
- Therefore the vectors are non-coplanar for every real $\lambda$ except these two values.
- Trap: the question asks for **non-coplanar**, so exclude the two roots rather than report them.

## Card 14

- **Type:** application
- **Difficulty:** hard
- **Tags:** cross-products, box-product-identity, square
- **Source:** Properties of the Scalar Triple Product

**Front:**
If $\vec{a}, \vec{b}, \vec{c}$ are vectors with $[\vec{a}\ \vec{b}\ \vec{c}] = 4$, find $[\vec{a}\times\vec{b}\ \ \vec{b}\times\vec{c}\ \ \vec{c}\times\vec{a}]$.

**Hint:**
Expand the inner cross product using the vector triple product rule, then regroup into box products of the original vectors.

**Solution:**
**Answer:** $16$.

- Write $[\vec{a}\times\vec{b}\ \ \vec{b}\times\vec{c}\ \ \vec{c}\times\vec{a}] = (\vec{a}\times\vec{b})\cdot[(\vec{b}\times\vec{c})\times(\vec{c}\times\vec{a})]$.
- With $\vec{u}=\vec{b}\times\vec{c}$, the vector triple product gives $\vec{u}\times(\vec{c}\times\vec{a}) = (\vec{u}\cdot\vec{a})\vec{c} - (\vec{u}\cdot\vec{c})\vec{a} = [\vec{b}\ \vec{c}\ \vec{a}]\vec{c}$ since $[\vec{b}\ \vec{c}\ \vec{c}]=0$.
- Then the expression equals $[\vec{b}\ \vec{c}\ \vec{a}]\big((\vec{a}\times\vec{b})\cdot\vec{c}\big) = [\vec{a}\ \vec{b}\ \vec{c}]^2 = 4^2 = 16$ by cyclic invariance.
- Trap: it is the square of the box product, not $4$ or $2\times 4$.

## Card 15

- **Type:** comparison
- **Difficulty:** medium
- **Tags:** cyclic-permutation, sign-change, properties
- **Source:** Properties of the Scalar Triple Product

**Front:**
Compare the effect of a cyclic permutation of $(\vec{a},\vec{b},\vec{c})$ with the effect of swapping two adjacent vectors on the scalar triple product $[\vec{a}\ \vec{b}\ \vec{c}]$.

**Hint:**
Track the sign under even (cyclic) versus odd (single swap) rearrangements.

**Solution:**
**Answer:** Cyclic permutations leave it unchanged; swapping any two adjacent vectors reverses its sign.

- Cyclic invariance: $[\vec{a}\ \vec{b}\ \vec{c}] = [\vec{b}\ \vec{c}\ \vec{a}] = [\vec{c}\ \vec{a}\ \vec{b}]$.
- Swap rule: $[\vec{a}\ \vec{b}\ \vec{c}] = -[\vec{a}\ \vec{c}\ \vec{b}] = -[\vec{b}\ \vec{a}\ \vec{c}] = -[\vec{c}\ \vec{b}\ \vec{a}]$.
- Trap: a single swap is not a cyclic permutation; only cyclic order preserves the value, and a swap flips orientation.

## Card 16

- **Type:** comparison
- **Difficulty:** medium
- **Tags:** scalar-triple-product, vector-triple-product, result-type
- **Source:** Products of Three Vectors

**Front:**
Compare the scalar triple product and the vector triple product: give the defining expression and result type of each.

**Hint:**
Both start with $\vec{a}\times\vec{b}$; look at whether the outer operation with $\vec{c}$ is a dot or a cross.

**Solution:**
**Answer:** Scalar triple product $=(\vec{a}\times\vec{b})\cdot\vec{c}$ (scalar); vector triple product $=(\vec{a}\times\vec{b})\times\vec{c}$ (vector).

- Both are meaningful because the inner cross product $\vec{a}\times\vec{b}$ is a vector, so the outer dot or cross with $\vec{c}$ is defined.
- The scalar triple product is written $[\vec{a}\ \vec{b}\ \vec{c}]$ and its magnitude measures the parallelepiped volume.
- The vector triple product produces a vector result.
- Trap: expressions such as $(\vec{a}\cdot\vec{b})\times\vec{c}$ and $(\vec{a}\times\vec{b})\vec{c}$ are meaningless because of invalid input types or a missing operator.

## Card 17

- **Type:** trap
- **Difficulty:** medium
- **Tags:** volume, absolute-value, orientation
- **Source:** Common Mistakes and JEE Traps

**Front:**
A student evaluates $[\vec{a}\ \vec{b}\ \vec{c}] = -7$ for the coterminous edges of a parallelepiped and reports the volume as $-7$ cubic units. Identify the error and give the correct volume.

**Hint:**
Volume is a geometric magnitude; ask what the negative sign of a box product actually tells you.

**Solution:**
**Answer:** The error is dropping the absolute value; the correct volume is $7$ cubic units.

- Volume is always non-negative: $V = |[\vec{a}\ \vec{b}\ \vec{c}]| = |-7| = 7$.
- The negative sign only means $(\vec{a},\vec{b},\vec{c})$ form a **left-handed** system.
- Trap: reporting a signed box product directly as volume is one of the standard JEE mistakes.

## Card 18

- **Type:** trap
- **Difficulty:** medium
- **Tags:** non-coplanar-basis, basis-factor, determinant
- **Source:** Common Mistakes and JEE Traps

**Front:**
In a general non-coplanar basis $\{\vec{l},\vec{m},\vec{n}\}$, $\vec{a},\vec{b},\vec{c}$ have component coefficient matrix $M$ row-wise. A student writes $[\vec{a}\ \vec{b}\ \vec{c}] = \det(M)$. What factor is missing, and when may it be omitted?

**Hint:**
Recall how the box product transforms when the basis is not the standard orthonormal triad.

**Solution:**
**Answer:** The missing factor is $[\vec{l}\ \vec{m}\ \vec{n}]$: $[\vec{a}\ \vec{b}\ \vec{c}] = \det(M)[\vec{l}\ \vec{m}\ \vec{n}]$.

- The determinant of $M$ only gives the coefficient combination of the basis box product.
- For the standard basis $\{\hat{i},\hat{j},\hat{k}\}$, $[\hat{i}\ \hat{j}\ \hat{k}]=1$, so the factor drops.
- In general $[\vec{l}\ \vec{m}\ \vec{n}]\neq 0$, so it may be omitted only when testing whether $[\vec{a}\ \vec{b}\ \vec{c}]=0$.
- Trap: dropping $[\vec{l}\ \vec{m}\ \vec{n}]$ gives a wrong actual value, though it does not affect a zero/non-zero coplanarity test.

## Card 19

- **Type:** diagram
- **Difficulty:** medium
- **Tags:** handedness, right-handed, left-handed
- **Source:** Properties of the Scalar Triple Product
- **Asset:** assets/handedness-axes.webp

**Front:**
The figure compares left-handed and right-handed 3D coordinate systems. For non-coplanar $(\vec{a},\vec{b},\vec{c})$, what sign does $[\vec{a}\ \vec{b}\ \vec{c}]$ take in each system, and what is $[\hat{i}\ \hat{j}\ \hat{k}]$ for the standard right-handed triad?

**Hint:**
Imagine rotating $\vec{a}$ toward $\vec{b}$ and compare the resulting direction with the half-space containing $\vec{c}$.

**Solution:**
**Answer:** Positive for a right-handed system, negative for a left-handed system; $[\hat{i}\ \hat{j}\ \hat{k}] = 1$.

- Right-handed: $[\vec{a}\ \vec{b}\ \vec{c}] > 0$ when rotating $\vec{a}$ toward $\vec{b}$ advances a right-handed screw into the half-space containing $\vec{c}$.
- Left-handed: the orientation is reversed, so $[\vec{a}\ \vec{b}\ \vec{c}] < 0$.
- For the standard triad, $[\hat{i}\ \hat{j}\ \hat{k}] = (\hat{i}\times\hat{j})\cdot\hat{k} = \hat{k}\cdot\hat{k} = 1$.
- Note: the sign of the box product tracks orientation, while its magnitude tracks volume.

## Card 20

- **Type:** quiz
- **Difficulty:** medium
- **Tags:** quick-check, sum-identity, box-product
- **Source:** Quick Check (Try It Yourself)

**Front:**
If $\vec{a}, \vec{b}, \vec{c}$ are non-coplanar vectors with $[\vec{a}\ \vec{b}\ \vec{c}] = 5$, find $[\vec{a}+\vec{b}\ \ \vec{b}+\vec{c}\ \ \vec{c}+\vec{a}]$.

**Hint:**
Use the box-product identity for the three pairwise sums rather than expanding nine box products by hand.

**Solution:**
**Answer:** $10$.

- Apply $[\vec{a}+\vec{b}\ \ \vec{b}+\vec{c}\ \ \vec{c}+\vec{a}] = 2[\vec{a}\ \vec{b}\ \vec{c}]$.
- Substitute $[\vec{a}\ \vec{b}\ \vec{c}] = 5$: $2(5) = 10$.
- Trap: the factor is $2$, not $1$; the sum identity doubles the box product.
