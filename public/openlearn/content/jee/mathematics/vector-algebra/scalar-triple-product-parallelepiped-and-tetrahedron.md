# Scalar Triple Product, Parallelepiped, and Tetrahedron

## Introduction

In two dimensions, the cross product of two vectors gives the area of a parallelogram. When you step into three dimensions, you need a way to measure **volume** and test whether three vectors lie in the same flat plane (**coplanarity**). The **Scalar Triple Product** (also called the **Box Product** or **Mixed Product**) is the exact tool built for this job. It combines a cross product and a dot product to turn three 3D vectors into a single signed number whose magnitude is the volume of a 3D box (a parallelepiped) and whose sign tells you the orientation of the vectors.

**Prerequisites:** Before starting this lesson, make sure you are comfortable with:
- Dot product ($\vec{a} \cdot \vec{b} = |\vec{a}||\vec{b}|\cos\theta$) and its use in finding projections and perpendicularity.
- Cross product ($\vec{a} \times \vec{b} = |\vec{a}||\vec{b}|\sin\theta\,\hat{n}$) and its geometrical meaning as the vector area of a parallelogram.
- Evaluating $3 \times 3$ determinants.

---

## Products of Three Vectors

When three vectors $\vec{a}$, $\vec{b}$, and $\vec{c}$ are combined using dot ($\cdot$) and cross ($\times$) operations, **six** different symbolic expressions can be written. However, not all of them make mathematical sense! A dot product and a cross product both require **two vectors** as inputs you can never take the dot or cross product of a scalar with a vector.

| Expression | Intermediate Result | Final Result | Meaningful? | Name / Interpretation |
| :--- | :--- | :--- | :--- | :--- |
| $(\vec{a} \cdot \vec{b})\vec{c}$ | $\vec{a} \cdot \vec{b}$ is a scalar | Vector | **Yes** | Scalar multiple of $\vec{c}$ |
| $(\vec{a} \cdot \vec{b}) \cdot \vec{c}$ | $\vec{a} \cdot \vec{b}$ is a scalar | Undefined | **No** | Meaningless (dot between scalar and vector) |
| $(\vec{a} \cdot \vec{b}) \times \vec{c}$ | $\vec{a} \cdot \vec{b}$ is a scalar | Undefined | **No** | Meaningless (cross between scalar and vector) |
| $(\vec{a} \times \vec{b})\vec{c}$ | $\vec{a} \times \vec{b}$ is a vector | Undefined | **No** | Meaningless (no operator between two vectors) |
| $(\vec{a} \times \vec{b}) \cdot \vec{c}$ | $\vec{a} \times \vec{b}$ is a vector | Scalar | **Yes** | **Scalar Triple Product** |
| $(\vec{a} \times \vec{b}) \times \vec{c}$ | $\vec{a} \times \vec{b}$ is a vector | Vector | **Yes** | **Vector Triple Product** |

```mermaid
flowchart TD
    A["Three vectors a, b, c with dot/cross"] --> B{"Inner operation"}
    B -->|"a dot b (Scalar)"| C{"Outer operation with c"}
    B -->|"a cross b (Vector)"| D{"Outer operation with c"}
    C -->|"Scalar multiplication"| E["(a dot b)c : Meaningful (Vector)"]
    C -->|"Dot or Cross"| F["Meaningless (cannot dot/cross a scalar)"]
    D -->|"No operator"| G["Meaningless (missing operator)"]
    D -->|"Dot product"| H["(a cross b) dot c : Scalar Triple Product"]
    D -->|"Cross product"| I["(a cross b) cross c : Vector Triple Product"]
```

### Example 1: Identifying Meaningful vs. Meaningless Vector Expressions

For non-zero vectors $\vec{a}, \vec{b}, \vec{c}$, determine which of the following expressions are meaningful and state whether each meaningful result is a scalar or a vector:
1. $(\vec{a} \cdot \vec{b}) \times \vec{c}$
2. $(\vec{a} \times \vec{b}) \cdot \vec{c}$
3. $(\vec{a} \cdot \vec{b})\vec{c}$
4. $(\vec{a} \times \vec{b})\vec{c}$

**Idea / Strategy:** Evaluate the expression inside the parentheses first. Check whether the inner result is a **scalar** or a **vector**, and then check if the outer operation is valid for that type.

**Solution:**
1. Inside the parentheses, $\vec{a} \cdot \vec{b}$ produces a **scalar**. The cross product $\times$ is only defined between two vectors, so $(\text{scalar}) \times \vec{c}$ is **meaningless**.
2. Inside the parentheses, $\vec{a} \times \vec{b}$ produces a **vector**. Taking the dot product of this vector with $\vec{c}$ is valid and produces a **scalar** (the scalar triple product). Thus, it is **meaningful (scalar)**.
3. Inside the parentheses, $\vec{a} \cdot \vec{b}$ produces a **scalar**. Multiplying a vector $\vec{c}$ by a scalar is standard scalar multiplication. Thus, it is **meaningful (vector)**.
4. Inside the parentheses, $\vec{a} \times \vec{b}$ produces a **vector**. Writing two vectors side by side without $\cdot$ or $\times$ has no defined meaning in vector algebra. Thus, it is **meaningless**.

---

## Scalar Triple Product (Box Product) and Parallelepiped

![Parallelepiped formed by three vectors showing base area and perpendicular height](assets/parallelepiped-volume.webp)
*Figure: Geometrical interpretation of the scalar triple product as the volume of a parallelepiped: base area multiplied by perpendicular height.*

### Definition and Formula

The **scalar triple product** of three vectors $\vec{a}$, $\vec{b}$, and $\vec{c}$ is defined as $(\vec{a} \times \vec{b}) \cdot \vec{c}$ and is compactly written as $[\vec{a}\ \vec{b}\ \vec{c}]$ (read as the **box product** of $\vec{a}, \vec{b}, \vec{c}$).

Let $\theta$ be the angle between $\vec{a}$ and $\vec{b}$, and let $\phi$ be the angle between $\vec{a} \times \vec{b}$ and $\vec{c}$. Since $\vec{a} \times \vec{b} = |\vec{a}||\vec{b}|\sin\theta\,\hat{n}$ (where $\hat{n}$ is the unit vector perpendicular to the plane of $\vec{a}$ and $\vec{b}$):

$$
[\vec{a}\ \vec{b}\ \vec{c}] = (\vec{a} \times \vec{b}) \cdot \vec{c} = |\vec{a}||\vec{b}||\vec{c}|\sin\theta\cos\phi
$$

### Geometrical Interpretation: Volume of a Parallelepiped

A **parallelepiped** is a 3D prism whose base and all six faces are parallelograms. Suppose its three coterminous (meeting at a single vertex $O$) edges are represented by $\vec{a}$, $\vec{b}$, and $\vec{c}$:
1. **Base area:** The area of the parallelogram formed by $\vec{a}$ and $\vec{b}$ is $|\vec{a} \times \vec{b}|$.
2. **Height:** The vector $\vec{n} = \vec{a} \times \vec{b}$ is perpendicular to the base. If $\phi$ is the acute angle between $\vec{c}$ and $\vec{n}$, then the perpendicular height of the parallelepiped is $h = |\vec{c}|\cos\phi$.
3. **Volume:** Multiplying base area by height gives:

$$
V = (\text{Base area}) \times (\text{Height}) = |\vec{a} \times \vec{b}|\,|\vec{c}|\cos\phi = (\vec{a} \times \vec{b}) \cdot \vec{c} = [\vec{a}\ \vec{b}\ \vec{c}]
$$

In general, since $[\vec{a}\ \vec{b}\ \vec{c}]$ can be negative depending on orientation, the **volume of the parallelepiped** is:

$$
V = |[\vec{a}\ \vec{b}\ \vec{c}]|
$$

### Center of a Parallelepiped

In any parallelepiped with one vertex at the origin $O(\vec{0})$ and three coterminous edges $\vec{OA} = \vec{a}$, $\vec{OB} = \vec{b}$, and $\vec{OC} = \vec{c}$:
- The four space diagonals of the parallelepiped and the line segments joining the midpoints of each pair of opposite edges are **concurrent** and **bisected** at the point of concurrency.
- This point is called the **center of the parallelepiped**, and its position vector is:

$$
\vec{P} = \frac{\vec{a} + \vec{b} + \vec{c}}{2} = \frac{\vec{OA} + \vec{OB} + \vec{OC}}{2}
$$

### Example 2: Volume of a Parallelepiped from Coterminous Edges

Find the volume of the parallelepiped whose coterminous edges are $\vec{a} = 2\hat{i} - 3\hat{j} + 4\hat{k}$, $\vec{b} = \hat{i} + 2\hat{j} - 2\hat{k}$, and $\vec{c} = 3\hat{i} - \hat{j} + \hat{k}$.

**Idea / Strategy:** The volume of a parallelepiped with coterminous edges $\vec{a}, \vec{b}, \vec{c}$ is $V = |[\vec{a}\ \vec{b}\ \vec{c}]|$. Compute the scalar triple product using the $3 \times 3$ determinant of the components.

**Solution:**

$$
[\vec{a}\ \vec{b}\ \vec{c}] = \begin{vmatrix} 2 & -3 & 4 \\ 1 & 2 & -2 \\ 3 & -1 & 1 \end{vmatrix}
$$

Expanding along the first row:

$$
[\vec{a}\ \vec{b}\ \vec{c}] = 2\big((2)(1) - (-2)(-1)\big) - (-3)\big((1)(1) - (-2)(3)\big) + 4\big((1)(-1) - (2)(3)\big)
$$

$$
= 2(2 - 2) + 3(1 + 6) + 4(-1 - 6)
$$

$$
= 0 + 21 - 28 = -7
$$

Taking the absolute value for the volume:

$$
V = |-7| = 7 \text{ cubic units}
$$

---

## Properties of the Scalar Triple Product

![Comparison of left-handed and right-handed 3D coordinate axes](assets/handedness-axes.webp)
*Figure: Left-handed versus right-handed 3D orientation, which determines the sign of the scalar triple product.*

### 1. Cyclic Interchange and Sign Reversal

In a scalar triple product, the positions of the dot and cross can be interchanged without changing the value:

$$
\vec{a} \cdot (\vec{b} \times \vec{c}) = (\vec{a} \times \vec{b}) \cdot \vec{c}
$$

Because the three vectors form a cycle, **cyclic permutation** leaves the box product unchanged:

$$
[\vec{a}\ \vec{b}\ \vec{c}] = [\vec{b}\ \vec{c}\ \vec{a}] = [\vec{c}\ \vec{a}\ \vec{b}]
$$

However, **swapping any two adjacent vectors** (reversing the cyclic order) flips the sign:

$$
[\vec{a}\ \vec{b}\ \vec{c}] = -[\vec{a}\ \vec{c}\ \vec{b}] = -[\vec{b}\ \vec{a}\ \vec{c}] = -[\vec{c}\ \vec{b}\ \vec{a}]
$$

### 2. Determinant Form and General Non-Coplanar Basis Expansion

If $\vec{a} = a_1\hat{i} + a_2\hat{j} + a_3\hat{k}$, $\vec{b} = b_1\hat{i} + b_2\hat{j} + b_3\hat{k}$, and $\vec{c} = c_1\hat{i} + c_2\hat{j} + c_3\hat{k}$, then:

$$
[\vec{a}\ \vec{b}\ \vec{c}] = \begin{vmatrix} a_1 & a_2 & a_3 \\ b_1 & b_2 & b_3 \\ c_1 & c_2 & c_3 \end{vmatrix}
$$

More generally, if $\vec{l}, \vec{m}, \vec{n}$ are any three **non-coplanar** vectors and:
- $\vec{a} = a_1\vec{l} + a_2\vec{m} + a_3\vec{n}$
- $\vec{b} = b_1\vec{l} + b_2\vec{m} + b_3\vec{n}$
- $\vec{c} = c_1\vec{l} + c_2\vec{m} + c_3\vec{n}$

then by multilinearity of the box product:

$$
[\vec{a}\ \vec{b}\ \vec{c}] = \begin{vmatrix} a_1 & a_2 & a_3 \\ b_1 & b_2 & b_3 \\ c_1 & c_2 & c_3 \end{vmatrix} [\vec{l}\ \vec{m}\ \vec{n}]
$$

### 3. Coplanarity, Linear Dependence, and Equal/Parallel Vectors

- Three vectors $\vec{a}, \vec{b}, \vec{c}$ are **coplanar** (which also means they are **linearly dependent**) if and only if the volume of the parallelepiped they span is zero:

$$
[\vec{a}\ \vec{b}\ \vec{c}] = 0 \iff \vec{a}, \vec{b}, \vec{c} \text{ are coplanar (linearly dependent)}
$$

- The scalar triple product of three vectors where **any two are equal or parallel** is always zero: $[\vec{a}\ \vec{a}\ \vec{b}] = 0$ and $[\vec{a}\ k\vec{a}\ \vec{b}] = 0$.

### 4. Right-Handed vs. Left-Handed System and $[\hat{i}\ \hat{j}\ \hat{k}]$

For non-coplanar vectors $\vec{a}, \vec{b}, \vec{c}$:
- $[\vec{a}\ \vec{b}\ \vec{c}] > 0$ if $(\vec{a}, \vec{b}, \vec{c})$ form a **right-handed system** (rotating $\vec{a}$ toward $\vec{b}$ advances a right-handed screw in the half-space containing $\vec{c}$).
- $[\vec{a}\ \vec{b}\ \vec{c}] < 0$ if $(\vec{a}, \vec{b}, \vec{c})$ form a **left-handed system**.
- For the standard right-handed orthonormal triad $\hat{i}, \hat{j}, \hat{k}$:

$$
[\hat{i}\ \hat{j}\ \hat{k}] = (\hat{i} \times \hat{j}) \cdot \hat{k} = \hat{k} \cdot \hat{k} = 1
$$

### 5. Scalar Multiplication, Distributivity, and Standard Identities

- **Scalar property:** $[k\vec{a}\ \vec{b}\ \vec{c}] = k[\vec{a}\ \vec{b}\ \vec{c}]$ for any scalar $k$.
- **Distributive property:** $[(\vec{a} + \vec{b})\ \vec{c}\ \vec{d}] = [\vec{a}\ \vec{c}\ \vec{d}] + [\vec{b}\ \vec{c}\ \vec{d}]$.
- **Difference and sum identities:**

$$
[\vec{a} - \vec{b}\ \ \vec{b} - \vec{c}\ \ \vec{c} - \vec{a}] = 0
$$

$$
[\vec{a} + \vec{b}\ \ \vec{b} + \vec{c}\ \ \vec{c} + \vec{a}] = 2[\vec{a}\ \vec{b}\ \vec{c}]
$$

*Proof of sum identity:* Using the non-coplanar basis determinant with coefficients $(1,1,0)$, $(0,1,1)$, and $(1,0,1)$:

$$
\begin{vmatrix} 1 & 1 & 0 \\ 0 & 1 & 1 \\ 1 & 0 & 1 \end{vmatrix} [\vec{a}\ \vec{b}\ \vec{c}] = \big(1(1 - 0) - 1(0 - 1) + 0\big)[\vec{a}\ \vec{b}\ \vec{c}] = 2[\vec{a}\ \vec{b}\ \vec{c}]
$$

### Example 3: Finding a Coplanarity Parameter

If $\vec{a} = \hat{i} - \hat{j} + \hat{k}$, $\vec{b} = \hat{i} + 2\hat{j} - \hat{k}$, and $\vec{c} = 3\hat{i} + p\hat{j} + 5\hat{k}$ are coplanar, find the value of $p$.

**Idea / Strategy:** Three vectors are coplanar if and only if their scalar triple product $[\vec{a}\ \vec{b}\ \vec{c}] = 0$. Set up the $3 \times 3$ determinant and solve for $p$.

**Solution:**
Since $\vec{a}, \vec{b}, \vec{c}$ are coplanar:

$$
\begin{vmatrix} 1 & -1 & 1 \\ 1 & 2 & -1 \\ 3 & p & 5 \end{vmatrix} = 0
$$

Expanding along the first row:

$$
1(10 - (-p)) - (-1)(5 - (-3)) + 1(p - 6) = 0
$$

$$
(10 + p) + 8 + (p - 6) = 0
$$

$$
2p + 12 = 0 \implies p = -6
$$

### Example 4: Values of $\lambda$ for Non-Coplanarity

If $\vec{a}, \vec{b}, \vec{c}$ are non-coplanar vectors and $\lambda$ is a real number, for which values of $\lambda$ are the vectors $\vec{a} + 2\vec{b} + 3\vec{c}$, $\lambda\vec{b} + 4\vec{c}$, and $(2\lambda - 1)\vec{c}$ non-coplanar?

**Idea / Strategy:** Express the three vectors in the non-coplanar basis $\{\vec{a}, \vec{b}, \vec{c}\}$. They are non-coplanar if and only if the determinant of their coefficient matrix is non-zero (since $[\vec{a}\ \vec{b}\ \vec{c}] \neq 0$).

**Solution:**
Write the box product of the three given vectors:

$$
[\vec{a} + 2\vec{b} + 3\vec{c}\ \ \lambda\vec{b} + 4\vec{c}\ \ (2\lambda - 1)\vec{c}] = \begin{vmatrix} 1 & 2 & 3 \\ 0 & \lambda & 4 \\ 0 & 0 & 2\lambda - 1 \end{vmatrix} [\vec{a}\ \vec{b}\ \vec{c}]
$$

Since the matrix is upper triangular, its determinant is the product of the diagonal entries:

$$
\det = 1 \cdot \lambda \cdot (2\lambda - 1)
$$

For coplanarity, we set the box product to zero (noting $[\vec{a}\ \vec{b}\ \vec{c}] \neq 0$ because $\vec{a}, \vec{b}, \vec{c}$ are non-coplanar):

$$
\lambda(2\lambda - 1) = 0 \implies \lambda = 0 \text{ or } \lambda = \frac{1}{2}
$$

Therefore, the three vectors are **non-coplanar for all real values of $\lambda$ except two values** ($\lambda = 0$ and $\lambda = \frac{1}{2}$).

### Example 5: Box Product of Cross Products

If $\vec{a}, \vec{b}, \vec{c}$ are vectors such that $[\vec{a}\ \vec{b}\ \vec{c}] = 4$, find $[\vec{a} \times \vec{b}\ \ \vec{b} \times \vec{c}\ \ \vec{c} \times \vec{a}]$.

**Idea / Strategy:** Rewrite the box product as $(\vec{a} \times \vec{b}) \cdot [(\vec{b} \times \vec{c}) \times (\vec{c} \times \vec{a})]$ and expand the inner cross product using the vector triple product rule $\vec{u} \times (\vec{c} \times \vec{a}) = (\vec{u} \cdot \vec{a})\vec{c} - (\vec{u} \cdot \vec{c})\vec{a}$ with $\vec{u} = \vec{b} \times \vec{c}$.

**Solution:**

$$
[\vec{a} \times \vec{b}\ \ \vec{b} \times \vec{c}\ \ \vec{c} \times \vec{a}] = (\vec{a} \times \vec{b}) \cdot \big[(\vec{b} \times \vec{c}) \times (\vec{c} \times \vec{a})\big]
$$

Let $\vec{u} = \vec{b} \times \vec{c}$. Then:

$$
\vec{u} \times (\vec{c} \times \vec{a}) = (\vec{u} \cdot \vec{a})\vec{c} - (\vec{u} \cdot \vec{c})\vec{a} = [\vec{b}\ \vec{c}\ \vec{a}]\vec{c} - [\vec{b}\ \vec{c}\ \vec{c}]\vec{a}
$$

Since $[\vec{b}\ \vec{c}\ \vec{c}] = 0$ (two vectors are equal), this simplifies to $[\vec{b}\ \vec{c}\ \vec{a}]\vec{c}$. Substituting back:

$$
[\vec{a} \times \vec{b}\ \ \vec{b} \times \vec{c}\ \ \vec{c} \times \vec{a}] = (\vec{a} \times \vec{b}) \cdot \big([\vec{b}\ \vec{c}\ \vec{a}]\vec{c}\big) = [\vec{b}\ \vec{c}\ \vec{a}]\big((\vec{a} \times \vec{b}) \cdot \vec{c}\big)
$$

Using cyclic invariance $[\vec{b}\ \vec{c}\ \vec{a}] = [\vec{a}\ \vec{b}\ \vec{c}]$:

$$
[\vec{a} \times \vec{b}\ \ \vec{b} \times \vec{c}\ \ \vec{c} \times \vec{a}] = [\vec{a}\ \vec{b}\ \vec{c}]^2 = 4^2 = 16
$$

### Example 6: Self-Reciprocal Non-Coplanar Triad

If $\vec{a}, \vec{b}, \vec{c}$ are non-coplanar vectors such that $\vec{b} \times \vec{c} = \vec{a}$, $\vec{a} \times \vec{b} = \vec{c}$, and $\vec{c} \times \vec{a} = \vec{b}$, find $[\vec{a}\ \vec{b}\ \vec{c}]$ and $|\vec{a}| + |\vec{b}| + |\vec{c}|$.

**Idea / Strategy:** Dot each given cross product equation with the third vector to express $[\vec{a}\ \vec{b}\ \vec{c}]$ in terms of $|\vec{a}|^2, |\vec{b}|^2, |\vec{c}|^2$, and also use the identity $[\vec{a} \times \vec{b}\ \ \vec{b} \times \vec{c}\ \ \vec{c} \times \vec{a}] = [\vec{a}\ \vec{b}\ \vec{c}]^2$.

**Solution:**
Dotting $\vec{b} \times \vec{c} = \vec{a}$ with $\vec{a}$ gives:

$$
[\vec{a}\ \vec{b}\ \vec{c}] = \vec{a} \cdot (\vec{b} \times \vec{c}) = \vec{a} \cdot \vec{a} = |\vec{a}|^2
$$

Similarly, dotting $\vec{c} \times \vec{a} = \vec{b}$ with $\vec{b}$ and $\vec{a} \times \vec{b} = \vec{c}$ with $\vec{c}$ gives:

$$
[\vec{a}\ \vec{b}\ \vec{c}] = |\vec{b}|^2 \quad \text{and} \quad [\vec{a}\ \vec{b}\ \vec{c}] = |\vec{c}|^2
$$

Also, substituting the given relations into $[\vec{b} \times \vec{c}\ \ \vec{c} \times \vec{a}\ \ \vec{a} \times \vec{b}]$:

$$
[\vec{a}\ \vec{b}\ \vec{c}] = [\vec{b} \times \vec{c}\ \ \vec{c} \times \vec{a}\ \ \vec{a} \times \vec{b}] = [\vec{a}\ \vec{b}\ \vec{c}]^2
$$

Since $\vec{a}, \vec{b}, \vec{c}$ are non-coplanar, $[\vec{a}\ \vec{b}\ \vec{c}] \neq 0$, so we can divide both sides by $[\vec{a}\ \vec{b}\ \vec{c}]$:

$$
[\vec{a}\ \vec{b}\ \vec{c}] = 1
$$

Thus $|\vec{a}|^2 = |\vec{b}|^2 = |\vec{c}|^2 = 1 \implies |\vec{a}| = |\vec{b}| = |\vec{c}| = 1$, and:

$$
|\vec{a}| + |\vec{b}| + |\vec{c}| = 1 + 1 + 1 = 3
$$

---

## Tetrahedron: Volume, Centroid, and Geometry

A **tetrahedron** is a pyramid with a triangular base it has 4 triangular faces, 4 vertices, and 6 edges.

![Tetrahedron with medians from vertices to opposite face centroids meeting at the center](content/jee/mathematics/three-dimensional-geometry/assets/tetrahedron-centroid.webp)
*Figure: Lines joining each vertex of a tetrahedron to the centroid of the opposite face concur at the centroid (center) of the tetrahedron.*

### Volume of a Tetrahedron

Let $OABC$ be a tetrahedron with $O$ as the origin and $\vec{a}, \vec{b}, \vec{c}$ as the position vectors of $A, B, C$.
- The area of the triangular base $OAB$ is $\frac{1}{2}|\vec{a} \times \vec{b}|$.
- The volume of any pyramid is $\frac{1}{3} \times (\text{Base area}) \times (\text{Height})$.
- Since the height $h$ is the projection of $\vec{c}$ onto $\vec{a} \times \vec{b}$, the volume of the tetrahedron is $\frac{1}{6}$ of the volume of the parallelepiped spanned by $\vec{a}, \vec{b}, \vec{c}$:

$$
V = \frac{1}{6}|[\vec{a}\ \vec{b}\ \vec{c}]|
$$

### Centroid (Center) and Concurrency Properties

For a tetrahedron $ABCD$ whose vertices have position vectors $\vec{a}, \vec{b}, \vec{c}, \vec{d}$:
1. **Centroid / Center:** The lines joining each vertex to the centroid of the opposite triangular face are concurrent at a single point $G$ called the **center (centroid) of the tetrahedron**, whose position vector is:

$$
\vec{g} = \frac{\vec{a} + \vec{b} + \vec{c} + \vec{d}}{4}
$$

2. **Opposite edges:** The straight lines joining the midpoints of each pair of opposite edges namely $(AB, CD)$, $(AC, BD)$, and $(AD, BC)$ are also concurrent at the same center $\vec{g}$.
3. **Regular tetrahedron:** If the tetrahedron is **regular** (all 6 edges have equal length), the center $\vec{g}$ is equidistant from all four vertices and equidistant from all four faces.

### Example 7: Distance Between Center of Parallelepiped and Center of Tetrahedron $FAHC$

In a parallelepiped $ABCDEFGH$ with $AB = 3$, $AD = 5$, and $AE = 7$ (where $A$ is at the origin $\vec{0}$, $\vec{AD} = \vec{a}$, $\vec{AB} = \vec{b}$, and $\vec{AE} = \vec{c}$ are coterminous edges, with $F$ having position vector $\vec{b} + \vec{c}$, $H$ having $\vec{a} + \vec{b}$, and $C$ having $\vec{a} + \vec{c}$), find the distance between the center of the parallelepiped and the center of the tetrahedron $FAHC$.

**Idea / Strategy:** Express the position vectors of both centers in terms of the coterminous edge vectors $\vec{a}, \vec{b}, \vec{c}$ from vertex $A$, and subtract them.

**Solution:**
1. **Center of the parallelepiped:** Using the formula $\frac{\vec{a} + \vec{b} + \vec{c}}{2}$ with $A(\vec{0})$ as the origin:

$$
\vec{G}_{\text{parallelepiped}} = \frac{\vec{a} + \vec{b} + \vec{c}}{2}
$$

2. **Center of the tetrahedron $FAHC$:** The four vertices have position vectors $F(\vec{b} + \vec{c})$, $A(\vec{0})$, $H(\vec{a} + \vec{b})$, and $C(\vec{a} + \vec{c})$. Their average is:

$$
\vec{G}_{\text{tetrahedron}} = \frac{(\vec{b} + \vec{c}) + \vec{0} + (\vec{a} + \vec{b}) + (\vec{a} + \vec{c})}{4} = \frac{2(\vec{a} + \vec{b} + \vec{c})}{4} = \frac{\vec{a} + \vec{b} + \vec{c}}{2}
$$

Since both centers have the exact same position vector, the distance between them is **$0$**.

### Example 8: Perpendicularity Conditions in a Tetrahedron

$ABCD$ is a tetrahedron with $\vec{AB} = \vec{a}$, $\vec{PB} = \vec{b}$, $\vec{AP} = \vec{c}$, and $\vec{CD} = \vec{d}$, where $P$ is the foot of the perpendicular from $A$ lying inside the plane of $\triangle BCD$. Which of the following statements are always correct?
- (A) $\vec{d} \times \vec{b}$ is parallel to $\vec{c}$.
- (B) $\vec{d} \times \vec{b}$ is not parallel to $\vec{c}$.
- (C) $(\vec{a} \times \vec{c}) \cdot \vec{d} = 0$.
- (D) $(\vec{a} \times \vec{c}) \cdot \vec{d} \neq 0$.

**Idea / Strategy:** Use the fact that $AP \perp \text{plane } BCD$ to identify the normal to plane $BCD$, and check whether $\vec{a}, \vec{c}, \vec{d}$ can be coplanar.

**Solution:**
1. Both $\vec{CD} = \vec{d}$ and $\vec{PB} = \vec{b}$ lie in the plane of $\triangle BCD$ (and are non-collinear since $P$ lies inside $\triangle BCD$). Therefore, $\vec{d} \times \vec{b}$ is **normal to plane $BCD$**.
2. Since $P$ is the foot of the perpendicular from $A$ to plane $BCD$, $\vec{AP} = \vec{c}$ is also **normal to plane $BCD$**. Hence $\vec{d} \times \vec{b} \parallel \vec{c}$, so **(A) is always correct** (and (B) is false).
3. Next, consider $(\vec{a} \times \vec{c}) \cdot \vec{d} = [\vec{a}\ \vec{c}\ \vec{d}]$. Notice that $\vec{a} = \vec{AB}$ and $\vec{c} = \vec{AP}$ determine the plane $ABP$ (which intersects plane $BCD$ along line $PB$). The vector $\vec{d} = \vec{CD}$ is a side of $\triangle BCD$ that is not parallel to $PB$ in general, so $\vec{a} \times \vec{c}$ is not perpendicular to $\vec{d}$, meaning $(\vec{a} \times \vec{c}) \cdot \vec{d} \neq 0$ (they are non-coplanar). Thus **(D) is correct** (and (C) is false).

**Answer:** (A, D)

### Example 9: Vertex Position Vector and Median Length of a Tetrahedron

Let $\vec{AB} = \hat{i} + \hat{j} - 3\hat{k}$, $\vec{AC} = 3\hat{i} + \hat{j} + 4\hat{k}$, and $\vec{AD} = 2\hat{j} - \hat{k}$ be three coterminous edges of a tetrahedron $ABCD$. If the position vector of the center of the tetrahedron is $\hat{i} + 2\hat{j} + 3\hat{k}$, find:
1. The position vector of point $A$.
2. The length of the median drawn through vertex $A$ in $\triangle ABC$.

**Idea / Strategy:** Write $\vec{b} - \vec{a} = \vec{AB}$, $\vec{c} - \vec{a} = \vec{AC}$, $\vec{d} - \vec{a} = \vec{AD}$, add them to express $\vec{b} + \vec{c} + \vec{d}$ in terms of $\vec{a}$, and substitute into $\frac{\vec{a} + \vec{b} + \vec{c} + \vec{d}}{4} = \vec{g}$.

**Solution:**
1. Let the position vectors of $A, B, C, D$ be $\vec{a}, \vec{b}, \vec{c}, \vec{d}$ and the center be $\vec{g} = \hat{i} + 2\hat{j} + 3\hat{k}$.
   Adding the three edge vectors:

$$(\vec{b} - \vec{a}) + (\vec{c} - \vec{a}) + (\vec{d} - \vec{a}) = (\hat{i} + \hat{j} - 3\hat{k}) + (3\hat{i} + \hat{j} + 4\hat{k}) + (2\hat{j} - \hat{k})$$

$$\vec{b} + \vec{c} + \vec{d} - 3\vec{a} = 4\hat{i} + 4\hat{j}$$

Substitute $\vec{b} + \vec{c} + \vec{d} = 3\vec{a} + 4\hat{i} + 4\hat{j}$ into $\frac{\vec{a} + \vec{b} + \vec{c} + \vec{d}}{4} = \vec{g}$:

$$\frac{4\vec{a} + 4\hat{i} + 4\hat{j}}{4} = \hat{i} + 2\hat{j} + 3\hat{k}$$

$$\vec{a} + \hat{i} + \hat{j} = \hat{i} + 2\hat{j} + 3\hat{k} \implies \vec{a} = \hat{j} + 3\hat{k}$$

2. In $\triangle ABC$, the median through vertex $A$ joins $A$ to the midpoint of $BC$, so the median vector is $\frac{\vec{AB} + \vec{AC}}{2}$:

$$\frac{\vec{AB} + \vec{AC}}{2} = \frac{(\hat{i} + \hat{j} - 3\hat{k}) + (3\hat{i} + \hat{j} + 4\hat{k})}{2} = \frac{4\hat{i} + 2\hat{j} + \hat{k}}{2} = 2\hat{i} + \hat{j} + \frac{1}{2}\hat{k}$$

Its length is:

$$\left|\frac{\vec{AB} + \vec{AC}}{2}\right| = \sqrt{2^2 + 1^2 + \left(\frac{1}{2}\right)^2} = \sqrt{4 + 1 + \frac{1}{4}} = \sqrt{\frac{21}{4}} = \frac{\sqrt{21}}{2}$$

### Example 10: Volume of a Tetrahedron with Edge Combinations

The volume of a parallelepiped with coterminous edges $\vec{a}, \vec{b}, \vec{c}$ is $12$ cubic units. Find the volume of a tetrahedron with coterminous edges $\vec{a} - \vec{b}$, $\vec{b} - \vec{c}$, and $\vec{a} + \vec{b} - \vec{c}$.

**Idea / Strategy:** Use $V_{\text{tetrahedron}} = \frac{1}{6}|[\vec{a} - \vec{b}\ \ \vec{b} - \vec{c}\ \ \vec{a} + \vec{b} - \vec{c}]|$ and express the box product in terms of $[\vec{a}\ \vec{b}\ \vec{c}]$ using the coefficient determinant.

**Solution:**
Given $|[\vec{a}\ \vec{b}\ \vec{c}]| = 12$. For the new edges, the coefficient matrix in the basis $\{\vec{a}, \vec{b}, \vec{c}\}$ is:

$$[\vec{a} - \vec{b}\ \ \vec{b} - \vec{c}\ \ \vec{a} + \vec{b} - \vec{c}] = \begin{vmatrix} 1 & -1 & 0 \\ 0 & 1 & -1 \\ 1 & 1 & -1 \end{vmatrix} [\vec{a}\ \vec{b}\ \vec{c}]$$

Evaluating the determinant:

$$\begin{vmatrix} 1 & -1 & 0 \\ 0 & 1 & -1 \\ 1 & 1 & -1 \end{vmatrix} = 1(-1 + 1) - (-1)(0 + 1) + 0 = 1$$

Therefore, the volume of the tetrahedron is:

$$V = \frac{1}{6}\big|[\vec{a} - \vec{b}\ \ \vec{b} - \vec{c}\ \ \vec{a} + \vec{b} - \vec{c}]\big| = \frac{1}{6}|[\vec{a}\ \vec{b}\ \vec{c}]| = \frac{1}{6}(12) = 2 \text{ cubic units}$$

---

## Gram Determinant and Vector Expressions in Terms of Box Product

### The Gram Determinant Identity

For any three vectors $\vec{a}, \vec{b}, \vec{c}$, the $3 \times 3$ determinant formed by all pairwise dot products called the **Gram determinant** equals the square of the scalar triple product:

$$\begin{vmatrix} \vec{a}\cdot\vec{a} & \vec{a}\cdot\vec{b} & \vec{a}\cdot\vec{c} \\ \vec{b}\cdot\vec{a} & \vec{b}\cdot\vec{b} & \vec{b}\cdot\vec{c} \\ \vec{c}\cdot\vec{a} & \vec{c}\cdot\vec{b} & \vec{c}\cdot\vec{c} \end{vmatrix} = [\vec{a}\ \vec{b}\ \vec{c}]^2$$

**Why it holds:** Write $\vec{a}, \vec{b}, \vec{c}$ in component form as rows of a $3 \times 3$ matrix $A$. Then $\det(A) = [\vec{a}\ \vec{b}\ \vec{c}]$, and the matrix product $A A^T$ has $(i, j)$-entry equal to the dot product of the $i$-th and $j$-th vectors. Taking determinants gives $\det(AA^T) = (\det A)^2 = [\vec{a}\ \vec{b}\ \vec{c}]^2$.

### Expressing Vectors in the Cross-Product Basis

If $\vec{a}, \vec{b}, \vec{c}$ are non-coplanar ($[\vec{a}\ \vec{b}\ \vec{c}] \neq 0$), then $\vec{b} \times \vec{c}$, $\vec{c} \times \vec{a}$, and $\vec{a} \times \vec{b}$ are also non-coplanar (since their box product is $[\vec{a}\ \vec{b}\ \vec{c}]^2 \neq 0$). Any vector $\vec{r}$ can be written as:

$$\vec{r} = \lambda(\vec{b} \times \vec{c}) + \mu(\vec{c} \times \vec{a}) + \nu(\vec{a} \times \vec{b})$$

To isolate $\lambda$, dot both sides with $\vec{a}$ (the other two terms vanish because $(\vec{c} \times \vec{a}) \cdot \vec{a} = 0$ and $(\vec{a} \times \vec{b}) \cdot \vec{a} = 0$):

$$\vec{r} \cdot \vec{a} = \lambda[\vec{a}\ \vec{b}\ \vec{c}] \implies \lambda = \frac{\vec{r} \cdot \vec{a}}{[\vec{a}\ \vec{b}\ \vec{c}]}$$

Similarly, $\mu = \frac{\vec{r} \cdot \vec{b}}{[\vec{a}\ \vec{b}\ \vec{c}]}$ and $\nu = \frac{\vec{r} \cdot \vec{c}}{[\vec{a}\ \vec{b}\ \vec{c}]}$.

### Example 11: Evaluating the Gram Determinant

If $[\vec{a} + 2\vec{b} + 3\vec{c}\ \ 2\vec{a} + 3\vec{b} + \vec{c}\ \ 3\vec{a} + \vec{b} + 2\vec{c}] = -18$, where $\vec{a}, \vec{b}, \vec{c}$ are three non-coplanar vectors, find the value of:

$$\begin{vmatrix} \vec{a}\cdot\vec{a} & \vec{a}\cdot\vec{b} & \vec{a}\cdot\vec{c} \\ \vec{b}\cdot\vec{a} & \vec{b}\cdot\vec{b} & \vec{b}\cdot\vec{c} \\ \vec{c}\cdot\vec{a} & \vec{c}\cdot\vec{b} & \vec{c}\cdot\vec{c} \end{vmatrix}$$

**Idea / Strategy:** First find $[\vec{a}\ \vec{b}\ \vec{c}]$ using the non-coplanar basis determinant, then apply the Gram determinant identity $= [\vec{a}\ \vec{b}\ \vec{c}]^2$.

**Solution:**

$$\begin{vmatrix} 1 & 2 & 3 \\ 2 & 3 & 1 \\ 3 & 1 & 2 \end{vmatrix} [\vec{a}\ \vec{b}\ \vec{c}] = -18$$

Evaluating the $3 \times 3$ determinant:

$$1(6 - 1) - 2(4 - 3) + 3(2 - 9) = 5 - 2 - 21 = -18$$

Thus:

$$-18[\vec{a}\ \vec{b}\ \vec{c}] = -18 \implies [\vec{a}\ \vec{b}\ \vec{c}] = 1$$

Therefore, the Gram determinant is:

$$\begin{vmatrix} \vec{a}\cdot\vec{a} & \vec{a}\cdot\vec{b} & \vec{a}\cdot\vec{c} \\ \vec{b}\cdot\vec{a} & \vec{b}\cdot\vec{b} & \vec{b}\cdot\vec{c} \\ \vec{c}\cdot\vec{a} & \vec{c}\cdot\vec{b} & \vec{c}\cdot\vec{c} \end{vmatrix} = [\vec{a}\ \vec{b}\ \vec{c}]^2 = 1^2 = 1$$

### Example 12: Finding Coefficient Sums Using Box Product

If $\vec{w} = \alpha(\vec{a} \times \vec{b}) + \beta(\vec{b} \times \vec{c}) + \gamma(\vec{c} \times \vec{a})$, $[\vec{a}\ \vec{b}\ \vec{c}] = 2$, and $\vec{w} \cdot (\vec{a} + \vec{b} + \vec{c}) = 8$, find $\alpha + \beta + \gamma$.

**Idea / Strategy:** Dot $\vec{w}$ with $\vec{c}$, $\vec{a}$, and $\vec{b}$ separately to solve for $\alpha, \beta, \gamma$ in terms of $[\vec{a}\ \vec{b}\ \vec{c}]$, then add them.

**Solution:**
Dotting $\vec{w}$ with $\vec{c}$:

$$\vec{w} \cdot \vec{c} = \alpha(\vec{a} \times \vec{b}) \cdot \vec{c} + 0 + 0 = \alpha[\vec{a}\ \vec{b}\ \vec{c}] = 2\alpha \implies \alpha = \frac{1}{2}(\vec{w} \cdot \vec{c})$$

Similarly, dotting $\vec{w}$ with $\vec{a}$ and $\vec{b}$:

$$\beta = \frac{1}{2}(\vec{w} \cdot \vec{a}), \qquad \gamma = \frac{1}{2}(\vec{w} \cdot \vec{b})$$

Adding the three equations:

$$\alpha + \beta + \gamma = \frac{1}{2}(\vec{w} \cdot \vec{a} + \vec{w} \cdot \vec{b} + \vec{w} \cdot \vec{c}) = \frac{1}{2}\big(\vec{w} \cdot (\vec{a} + \vec{b} + \vec{c})\big) = \frac{1}{2}(8) = 4$$

### Example 13: Expressing $\lambda + \mu + \nu$ in Terms of $\vec{r}$

If $\vec{r} = \lambda(\vec{b} \times \vec{c}) + \mu(\vec{c} \times \vec{a}) + \nu(\vec{a} \times \vec{b})$ and $[\vec{a}\ \vec{b}\ \vec{c}] = 1$, express $\lambda + \mu + \nu$ in terms of $\vec{r}, \vec{a}, \vec{b}, \vec{c}$.

**Idea / Strategy:** Dot $\vec{r}$ with $\vec{a}$, $\vec{b}$, and $\vec{c}$ individually to isolate $\lambda$, $\mu$, and $\nu$.

**Solution:**
- $\vec{r} \cdot \vec{a} = \lambda[\vec{a}\ \vec{b}\ \vec{c}] = \lambda(1) = \lambda$
- $\vec{r} \cdot \vec{b} = \mu[\vec{b}\ \vec{c}\ \vec{a}] = \mu(1) = \mu$
- $\vec{r} \cdot \vec{c} = \nu[\vec{c}\ \vec{a}\ \vec{b}] = \nu(1) = \nu$

Adding all three:

$$\lambda + \mu + \nu = \vec{r} \cdot \vec{a} + \vec{r} \cdot \vec{b} + \vec{r} \cdot \vec{c} = \vec{r} \cdot (\vec{a} + \vec{b} + \vec{c})$$

---

## Quick Formula Summary

| Concept | Formula | Condition / Domain |
| :--- | :--- | :--- |
| Scalar Triple Product | $[\vec{a}\ \vec{b}\ \vec{c}] = (\vec{a} \times \vec{b}) \cdot \vec{c} = \vec{a} \cdot (\vec{b} \times \vec{c})$ | Any three 3D vectors |
| Cyclic & Swap Rules | $[\vec{a}\ \vec{b}\ \vec{c}] = [\vec{b}\ \vec{c}\ \vec{a}] = [\vec{c}\ \vec{a}\ \vec{b}] = -[\vec{a}\ \vec{c}\ \vec{b}]$ | Always true |
| Coplanarity Condition | $[\vec{a}\ \vec{b}\ \vec{c}] = 0$ | Necessary and sufficient for linear dependence / coplanarity |
| Non-Coplanar Basis | $[\vec{a}\ \vec{b}\ \vec{c}] = \det(M)[\vec{l}\ \vec{m}\ \vec{n}]$ | $M$ is the $3\times 3$ row-coefficient matrix; $\vec{l},\vec{m},\vec{n}$ non-coplanar |
| Volume of Parallelepiped | $V = \|[\vec{a}\ \vec{b}\ \vec{c}]\|$ | $\vec{a}, \vec{b}, \vec{c}$ are coterminous edges |
| Center of Parallelepiped | $\vec{P} = \frac{\vec{a} + \vec{b} + \vec{c}}{2}$ | Origin at one vertex; coterminous edges $\vec{a}, \vec{b}, \vec{c}$ |
| Volume of Tetrahedron | $V = \frac{1}{6}\|[\vec{a}\ \vec{b}\ \vec{c}]\|$ | $\vec{a}, \vec{b}, \vec{c}$ are coterminous edges from one vertex |
| Centroid of Tetrahedron | $\vec{g} = \frac{\vec{a} + \vec{b} + \vec{c} + \vec{d}}{4}$ | Position vectors of the 4 vertices are $\vec{a}, \vec{b}, \vec{c}, \vec{d}$ |
| Box of Cross Products | $[\vec{a} \times \vec{b}\ \ \vec{b} \times \vec{c}\ \ \vec{c} \times \vec{a}] = [\vec{a}\ \vec{b}\ \vec{c}]^2$ | Always true |
| Gram Determinant | $\det([\vec{v}_i \cdot \vec{v}_j]) = [\vec{a}\ \vec{b}\ \vec{c}]^2$ | $\vec{v}_1 = \vec{a}, \vec{v}_2 = \vec{b}, \vec{v}_3 = \vec{c}$ |

---

## Common Mistakes and JEE Traps

1. **Forgetting the Absolute Value for Volume:**
   - **Wrong:** Reporting $V = [\vec{a}\ \vec{b}\ \vec{c}] = -7$ cubic units for a parallelepiped.
   - **Right:** Volume is always non-negative, so $V = |[\vec{a}\ \vec{b}\ \vec{c}]| = |-7| = 7$ cubic units. A negative box product only means $(\vec{a}, \vec{b}, \vec{c})$ form a left-handed system.

2. **Confusing the $\frac{1}{6}$ Factor for a Tetrahedron with $\frac{1}{2}$ or $1$:**
   - **Wrong:** Using $\frac{1}{2}|[\vec{a}\ \vec{b}\ \vec{c}]|$ for the volume of a tetrahedron (by analogy with $\frac{1}{2}|\vec{a} \times \vec{b}|$ for a triangle).
   - **Right:** A tetrahedron's volume is $\frac{1}{3} \times (\text{base triangle area}) \times (\text{height}) = \frac{1}{3} \times \frac{1}{2}|[\vec{a}\ \vec{b}\ \vec{c}]| = \frac{1}{6}|[\vec{a}\ \vec{b}\ \vec{c}]|$.

3. **Mixing Up Position Vectors of Vertices vs. Coterminous Edge Vectors:**
   - **Wrong:** Computing the volume of tetrahedron $ABCD$ as $\frac{1}{6}|[\vec{a}\ \vec{b}\ \vec{c}]|$ when $\vec{a}, \vec{b}, \vec{c}, \vec{d}$ are position vectors of $A, B, C, D$ and $D$ is *not* at the origin.
   - **Right:** Always form three coterminous edge vectors from one vertex for example, $\vec{DA} = \vec{a} - \vec{d}$, $\vec{DB} = \vec{b} - \vec{d}$, $\vec{DC} = \vec{c} - \vec{d}$ and compute $\frac{1}{6}|[\vec{a} - \vec{d}\ \ \vec{b} - \vec{d}\ \ \vec{c} - \vec{d}]|$.

4. **Dropping $[\vec{l}\ \vec{m}\ \vec{n}]$ in a General Non-Coplanar Basis:**
   - **Wrong:** Writing $[\vec{a}\ \vec{b}\ \vec{c}] = \det(M)$ when $\vec{a}, \vec{b}, \vec{c}$ are expanded in a non-coplanar basis $\{\vec{l}, \vec{m}, \vec{n}\}$ instead of $\{\hat{i}, \hat{j}, \hat{k}\}$.
   - **Right:** Multiply by $[\vec{l}\ \vec{m}\ \vec{n}]$: $[\vec{a}\ \vec{b}\ \vec{c}] = \det(M)[\vec{l}\ \vec{m}\ \vec{n}]$. (You can only drop $[\vec{l}\ \vec{m}\ \vec{n}]$ when testing for $= 0$, since $[\vec{l}\ \vec{m}\ \vec{n}] \neq 0$.)

---

## Quick Check (Try It Yourself)

### Question 1
If $\vec{a}, \vec{b}, \vec{c}$ are non-coplanar vectors with $[\vec{a}\ \vec{b}\ \vec{c}] = 5$, what is the value of $[\vec{a} + \vec{b}\ \ \vec{b} + \vec{c}\ \ \vec{c} + \vec{a}]$?

<details>
<summary>Show Answer & Explanation</summary>

Using the identity $[\vec{a} + \vec{b}\ \ \vec{b} + \vec{c}\ \ \vec{c} + \vec{a}] = 2[\vec{a}\ \vec{b}\ \vec{c}]$:

$$[\vec{a} + \vec{b}\ \ \vec{b} + \vec{c}\ \ \vec{c} + \vec{a}] = 2(5) = 10$$

</details>

### Question 2
Find the value of $\lambda$ for which the vectors $\vec{a} = \hat{i} + 2\hat{j} + 3\hat{k}$, $\vec{b} = 2\hat{i} - \hat{j} + \hat{k}$, and $\vec{c} = 3\hat{i} + \hat{j} + \lambda\hat{k}$ are coplanar.

<details>
<summary>Show Answer & Explanation</summary>

For coplanarity, set $[\vec{a}\ \vec{b}\ \vec{c}] = 0$:

$$\begin{vmatrix} 1 & 2 & 3 \\ 2 & -1 & 1 \\ 3 & 1 & \lambda \end{vmatrix} = 0$$

Expanding along the first row:

$$1(-\lambda - 1) - 2(2\lambda - 3) + 3(2 + 3) = 0$$

$$-\lambda - 1 - 4\lambda + 6 + 15 = 0 \implies -5\lambda + 20 = 0 \implies \lambda = 4$$

</details>

### Question 3
If the volume of a parallelepiped with coterminous edges $\vec{a}, \vec{b}, \vec{c}$ is $18$ cubic units, what is the volume of the tetrahedron with coterminous edges $\vec{a} + \vec{b}$, $\vec{b} + \vec{c}$, and $\vec{c} + \vec{a}$?

<details>
<summary>Show Answer & Explanation</summary>

We are given $|[\vec{a}\ \vec{b}\ \vec{c}]| = 18$. The volume of the tetrahedron is:

$$V = \frac{1}{6}\big|[\vec{a} + \vec{b}\ \ \vec{b} + \vec{c}\ \ \vec{c} + \vec{a}]\big| = \frac{1}{6}\big|2[\vec{a}\ \vec{b}\ \vec{c}]\big| = \frac{1}{3}|[\vec{a}\ \vec{b}\ \vec{c}]| = \frac{18}{3} = 6 \text{ cubic units}$$

</details>

