## Introduction

Imagine you are trying to reach a treasure chest on a flat field. If someone gives you two directions that do not point along the same line say, "walk Northeast" and "walk North" you can reach **any** point on that entire field just by walking the right number of steps along each direction. What if you want to reach a drone hovering in 3D space? Then two flat directions are not enough; you need a third direction that lifts you off the ground.

This simple geometric idea is the heart of **linear combinations**, **linear independence**, and the **Fundamental Theorems of Vector Algebra**. In JEE Mathematics, these concepts are the backbone of vector equations, proving collinearity of three points, testing coplanarity of four points, and solving unknown vectors without ever needing to convert everything into $x, y, z$ coordinates.

**Prerequisites:** Before starting this lesson, make sure you are comfortable with:
- Vector addition (Triangle Law and Parallelogram Law) and scalar multiplication
- Position vectors of points ($\vec{AB} = \vec{b} - \vec{a}$)
- Dot product ($\vec{a} \cdot \vec{b}$), cross product ($\vec{a} \times \vec{b}$), and scalar triple product ($[\vec{a} \;\; \vec{b} \;\; \vec{c}]$)

---

## Linear Combination of Vectors

A vector $\vec{r}$ is said to be a **linear combination** of the vectors $\vec{a}, \vec{b}, \vec{c}, \dots$ if there exist real scalars $x, y, z, \dots$ such that:

![A vector v shown as a linear combination of two vectors u1 and u2](assets/linear-combination-2d.webp)
*Figure: Geometric representation of a linear combination in a plane: scaling two non-collinear vectors and adding them head-to-tail.*

$$
\vec{r} = x\vec{a} + y\vec{b} + z\vec{c} + \dots
$$

In plain English, you are taking a set of "building-block" vectors, stretching or flipping each one by a scalar factor ($x, y, z, \dots$), and adding them together. For example, $\vec{r} = 2\vec{a} + \vec{b} - 4\vec{c}$ and $\vec{r} = \vec{a} + 2\vec{b} - 3\vec{c}$ are both linear combinations of the vectors $\vec{a}, \vec{b}, \vec{c}$.

Two non-zero vectors $\vec{a}$ and $\vec{b}$ are **collinear** (parallel) if and only if one is a scalar multiple of the other, that is, $\vec{b} = K\vec{a}$ for some $K \in \mathbb{R}$ ($K > 0$ for like parallel vectors, $K < 0$ for unlike parallel vectors).

### Example 1: Finding a Parameter for Collinearity of Two Linear Combinations

If $\vec{a}$ and $\vec{b}$ are non-collinear vectors, find the value of $x$ for which the vectors $\vec{v}_1 = (x - 2)\vec{a} + \vec{b}$ and $\vec{v}_2 = (3 + 2x)\vec{a} - 2\vec{b}$ are collinear.

**Idea / Strategy:** Two non-zero vectors are collinear if and only if one can be written as a scalar multiple of the other: $\vec{v}_1 = \lambda \vec{v}_2$. Since $\vec{a}$ and $\vec{b}$ are non-collinear, we can group their coefficients and set each to zero.

**Step 1: Set up the collinearity relation.**
Since $\vec{v}_1$ and $\vec{v}_2$ are collinear, there exists a scalar $\lambda \in \mathbb{R}$ such that:

$$
(x - 2)\vec{a} + \vec{b} = \lambda \left[ (3 + 2x)\vec{a} - 2\vec{b} \right]
$$

**Step 2: Group the coefficients of $\vec{a}$ and $\vec{b}$.**

$$
\left[ x - 2 - \lambda(3 + 2x) \right]\vec{a} + (1 + 2\lambda)\vec{b} = \vec{0}
$$

**Step 3: Equate individual coefficients to zero.**
Because $\vec{a}$ and $\vec{b}$ are non-collinear, a linear combination of them can equal $\vec{0}$ only when both scalar coefficients are zero:

$$
1 + 2\lambda = 0 \implies \lambda = -\frac{1}{2}
$$

Substitute $\lambda = -\frac{1}{2}$ into the coefficient of $\vec{a}$:

$$
x - 2 - \left(-\frac{1}{2}\right)(3 + 2x) = 0
$$

$$
x - 2 + \frac{3}{2} + x = 0 \implies 2x - \frac{1}{2} = 0 \implies x = \frac{1}{4}
$$

**Check:** At $x = \frac{1}{4}$, $\vec{v}_1 = -\frac{7}{4}\vec{a} + \vec{b}$ and $\vec{v}_2 = \frac{7}{2}\vec{a} - 2\vec{b} = -2\vec{v}_1$, which confirms they are collinear.

---

## Fundamental Theorem in a Plane

**Statement:** Let $\vec{a}$ and $\vec{b}$ be two **non-zero, non-collinear** vectors. Then any vector $\vec{r}$ coplanar with $\vec{a}$ and $\vec{b}$ can be expressed **uniquely** as a linear combination of $\vec{a}$ and $\vec{b}$; that is, there exist **unique** real numbers $x, y \in \mathbb{R}$ such that:

$$
\vec{r} = x\vec{a} + y\vec{b}
$$

**Intuition:** Think of $\vec{a}$ and $\vec{b}$ as a custom pair of skewed axes in a flat plane. Because they are not parallel, you can draw a parallelogram whose diagonal is $\vec{r}$ and whose sides are parallel to $\vec{a}$ and $\vec{b}$. The lengths of those sides give the unique scalars $x$ and $y$.

**Step-by-Step Proof:**

1. **Existence:** Draw $\vec{OA} = \vec{a}$, $\vec{OB} = \vec{b}$, and $\vec{OP} = \vec{r}$ from a common origin $O$ in their plane. Through $P$, draw lines parallel to $OB$ and $OA$, meeting line $OA$ at $M$ and line $OB$ at $N$. Since $\vec{OM}$ is collinear with $\vec{a}$, we have $\vec{OM} = x\vec{a}$ for some $x \in \mathbb{R}$. Similarly, $\vec{ON} = y\vec{b}$ for some $y \in \mathbb{R}$. By the Parallelogram Law of Vector Addition:

$$
\vec{r} = \vec{OP} = \vec{OM} + \vec{ON} = x\vec{a} + y\vec{b}
$$

2. **Uniqueness:** Suppose $\vec{r}$ has two representations: $\vec{r} = x_1\vec{a} + y_1\vec{b}$ and $\vec{r} = x_2\vec{a} + y_2\vec{b}$. Subtracting the two equations gives:

$$
(x_1 - x_2)\vec{a} + (y_1 - y_2)\vec{b} = \vec{0}
$$

If $x_1 - x_2 \neq 0$, we could divide by $x_1 - x_2$ to write $\vec{a} = -\frac{y_1 - y_2}{x_1 - x_2}\vec{b}$, which would mean $\vec{a}$ and $\vec{b}$ are collinear contradicting our assumption. Therefore, $x_1 - x_2 = 0 \implies x_1 = x_2$, and similarly $y_1 = y_2$. Thus, the representation is unique.

### Example 2: Equating Coefficients of Non-Collinear Vectors (Easy)

Let $\vec{a}$ and $\vec{b}$ be non-collinear vectors such that:

$$
\left(\sin\theta - \frac{1}{2}\right)\vec{a} + \left(\cos\theta - \frac{\sqrt{3}}{2}\right)\vec{b} = \vec{0}
$$

Find the general solution of $\theta$.

**Idea / Strategy:** By the Fundamental Theorem in a Plane, $\vec{0} = 0\vec{a} + 0\vec{b}$ is the unique representation of the zero vector. Therefore, both scalar coefficients must vanish simultaneously.

**Step 1: Set each coefficient to zero.**

$$
\sin\theta - \frac{1}{2} = 0 \quad \text{and} \quad \cos\theta - \frac{\sqrt{3}}{2} = 0
$$

$$
\sin\theta = \frac{1}{2} \quad \text{and} \quad \cos\theta = \frac{\sqrt{3}}{2}
$$

**Step 2: Find the common principal angle.**
Both $\sin\theta > 0$ and $\cos\theta > 0$ hold simultaneously only in the first quadrant. The principal value in $[0, 2\pi)$ satisfying both equations is $\theta = \frac{\pi}{6}$.

**Step 3: Write the general solution.**

$$
\theta = 2n\pi + \frac{\pi}{6}, \quad n \in \mathbb{Z}
$$

### Example 3: Finding an Unknown Vector in the Plane of Two Given Vectors (Medium)

Find a vector $\vec{c}$ in the plane of $\vec{a} = 2\hat{i} + \hat{j} - \hat{k}$ and $\vec{b} = -\hat{i} + \hat{j} + \hat{k}$ such that $\vec{c}$ is perpendicular to $\vec{b}$ and $\vec{c} \cdot (-2\hat{i} + 3\hat{j} - \hat{k}) = -1$.

**Idea / Strategy:** First check that $\vec{a}$ and $\vec{b}$ are non-collinear. Then, by the Fundamental Theorem in a Plane, write $\vec{c} = x\vec{a} + y\vec{b}$ and use the two given dot-product conditions to form two linear equations in $x$ and $y$.

**Step 1: Verify non-collinearity and express $\vec{c}$.**
The component ratios of $\vec{a}$ and $\vec{b}$ are $\frac{2}{-1} \neq \frac{1}{1}$, so $\vec{a}$ and $\vec{b}$ are non-collinear. By the Fundamental Theorem in a Plane:

$$
\vec{c} = x\vec{a} + y\vec{b}
$$

**Step 2: Apply the perpendicularity condition $\vec{c} \cdot \vec{b} = 0$.**

$$
(x\vec{a} + y\vec{b}) \cdot \vec{b} = 0 \implies x(\vec{a} \cdot \vec{b}) + y|\vec{b}|^2 = 0
$$

Compute the dot products:

$$
\vec{a} \cdot \vec{b} = (2)(-1) + (1)(1) + (-1)(1) = -2 + 1 - 1 = -2
$$

$$
|\vec{b}|^2 = (-1)^2 + 1^2 + 1^2 = 3
$$

Substituting these values:

$$
-2x + 3y = 0 \implies x = \frac{3}{2}y \quad \text{--- (i)}
$$

**Step 3: Apply the second dot-product condition.**

$$
(x\vec{a} + y\vec{b}) \cdot (-2\hat{i} + 3\hat{j} - \hat{k}) = -1
$$

$$
x\left[\vec{a} \cdot (-2\hat{i} + 3\hat{j} - \hat{k})\right] + y\left[\vec{b} \cdot (-2\hat{i} + 3\hat{j} - \hat{k})\right] = -1
$$

Compute each dot product:

$$
\vec{a} \cdot (-2\hat{i} + 3\hat{j} - \hat{k}) = (2)(-2) + (1)(3) + (-1)(-1) = -4 + 3 + 1 = 0
$$

$$
\vec{b} \cdot (-2\hat{i} + 3\hat{j} - \hat{k}) = (-1)(-2) + (1)(3) + (1)(-1) = 2 + 3 - 1 = 4
$$

So the equation simplifies to:

$$
x(0) + y(4) = -1 \implies y = -\frac{1}{4}
$$

**Step 4: Solve for $x$ and construct $\vec{c}$.**
From (i):

$$
x = \frac{3}{2}\left(-\frac{1}{4}\right) = -\frac{3}{8}
$$

Therefore:

$$
\vec{c} = -\frac{3}{8}(2\hat{i} + \hat{j} - \hat{k}) - \frac{1}{4}(-\hat{i} + \hat{j} + \hat{k})
$$

$$
\vec{c} = \frac{1}{8}\left[ (-6\hat{i} - 3\hat{j} + 3\hat{k}) + (2\hat{i} - 2\hat{j} - 2\hat{k}) \right] = \frac{1}{8}(-4\hat{i} - 5\hat{j} + \hat{k})
$$

---

## Linear Independence and Linear Dependence of Vectors

Let $\vec{x}_1, \vec{x}_2, \dots, \vec{x}_n$ be $n$ non-zero vectors, and let $k_1, k_2, \dots, k_n$ be $n$ real scalars. Consider the homogeneous linear combination equation:

![Three linearly dependent vectors lying in the same plane in 3D space](assets/linearly-dependent-r3.webp)
*Figure: Three linearly dependent vectors in space are coplanar, so one can be written as a linear combination of the other two.*

$$
k_1\vec{x}_1 + k_2\vec{x}_2 + \dots + k_n\vec{x}_n = \vec{0}
$$

1. **Linearly Independent (LI) Vectors:** If the equation above implies that **all** scalars must be zero ($k_1 = 0, k_2 = 0, \dots, k_n = 0$), then the vectors $\vec{x}_1, \vec{x}_2, \dots, \vec{x}_n$ are called **linearly independent**. No vector in the set can be written as a linear combination of the others.
2. **Linearly Dependent (LD) Vectors:** If the vectors are not linearly independent that is, if there exists **at least one non-zero scalar** $k_r \neq 0$ such that $k_1\vec{x}_1 + k_2\vec{x}_2 + \dots + k_n\vec{x}_n = \vec{0}$ then $\vec{x}_1, \vec{x}_2, \dots, \vec{x}_n$ are called **linearly dependent**. In this case, at least one vector can be expressed as a linear combination of the remaining vectors.

**Geometric & Determinant Criteria:**

| Number of Vectors | Linearly Independent (LI) | Linearly Dependent (LD) |
| :--- | :--- | :--- |
| **2 non-zero vectors** $\vec{a}, \vec{b}$ | Non-collinear ($\vec{a} \times \vec{b} \neq \vec{0}$) | Collinear ($\vec{a} = k\vec{b}$, or $\vec{a} \times \vec{b} = \vec{0}$) |
| **3 non-zero vectors** $\vec{a}, \vec{b}, \vec{c}$ | Non-coplanar ($[\vec{a} \;\; \vec{b} \;\; \vec{c}] \neq 0$) | Coplanar ($[\vec{a} \;\; \vec{b} \;\; \vec{c}] = 0$) |
| **4 or more vectors** in 3D space | Impossible (at most 3 can be LI in 3D) | Always linearly dependent |

**Crucial Formula for Basis-Expressed Vectors:** If $\vec{a} = a_1\vec{l} + a_2\vec{m} + a_3\vec{n}$, $\vec{b} = b_1\vec{l} + b_2\vec{m} + b_3\vec{n}$, and $\vec{c} = c_1\vec{l} + c_2\vec{m} + c_3\vec{n}$, where $\vec{l}, \vec{m}, \vec{n}$ are non-coplanar ($[\vec{l} \;\; \vec{m} \;\; \vec{n}] \neq 0$), then:

$$
[\vec{a} \;\; \vec{b} \;\; \vec{c}] = \begin{vmatrix} a_1 & a_2 & a_3 \\ b_1 & b_2 & b_3 \\ c_1 & c_2 & c_3 \end{vmatrix} [\vec{l} \;\; \vec{m} \;\; \vec{n}]
$$

Thus, $\vec{a}, \vec{b}, \vec{c}$ are linearly dependent if and only if the $3 \times 3$ coefficient determinant is zero.

### Example 4: Finding a Parameter for Linear Dependence in Component Form (Easy)

Find the value of $x \in \mathbb{R}$ for which the vectors $\vec{a} = (1, -2, 3)$, $\vec{b} = (-2, 3, -4)$, and $\vec{c} = (1, -1, x)$ form a linearly dependent system.

**Idea / Strategy:** For three vectors in 3D space to be linearly dependent, the homogeneous system $\ell\vec{a} + m\vec{b} + n\vec{c} = \vec{0}$ must have a non-trivial solution, which happens if and only if the determinant of their components is zero.

**Step 1: Set up the homogeneous system.**

$$
\ell(\hat{i} - 2\hat{j} + 3\hat{k}) + m(-2\hat{i} + 3\hat{j} - 4\hat{k}) + n(\hat{i} - \hat{j} + x\hat{k}) = \vec{0}
$$

Equating $\hat{i}, \hat{j}, \hat{k}$ components to zero gives:

$$
\ell - 2m + n = 0, \quad -2\ell + 3m - n = 0, \quad 3\ell - 4m + nx = 0
$$

**Step 2: Set the coefficient determinant to zero.**

$$
\begin{vmatrix} 1 & -2 & 1 \\ -2 & 3 & -1 \\ 3 & -4 & x \end{vmatrix} = 0
$$

**Step 3: Expand the determinant and solve for $x$.**

$$
1(3x - 4) - (-2)(-2x + 3) + 1(8 - 9) = 0
$$

$$
(3x - 4) + 2(-2x + 3) - 1 = 0
$$

$$
3x - 4 - 4x + 6 - 1 = 0 \implies -x + 1 = 0 \implies x = 1
$$

### Example 5: Linear Dependence with Symbolic Non-Coplanar Basis Vectors (Medium)

If $\vec{a}, \vec{b}, \vec{c}$ are non-coplanar vectors such that $\vec{P} = \vec{a} + \vec{b} + \vec{c}$, $\vec{Q} = 4\vec{a} + 3\vec{b} + 4\vec{c}$, and $\vec{R} = \vec{a} + \alpha\vec{b} + \beta\vec{c}$ are linearly dependent vectors, then the number of possible values of $\alpha$ is:
(A) $0$  (B) $1$  (C) $2$  (D) infinite

**Idea / Strategy:** Use the scalar triple product condition $[\vec{P} \;\; \vec{Q} \;\; \vec{R}] = 0$ in terms of the non-coplanar basis $\vec{a}, \vec{b}, \vec{c}$.

**Step 1: Write $[\vec{P} \;\; \vec{Q} \;\; \vec{R}] = 0$ using the coefficient determinant.**

$$
[\vec{P} \;\; \vec{Q} \;\; \vec{R}] = \begin{vmatrix} 1 & 1 & 1 \\ 4 & 3 & 4 \\ 1 & \alpha & \beta \end{vmatrix} [\vec{a} \;\; \vec{b} \;\; \vec{c}] = 0
$$

Since $\vec{a}, \vec{b}, \vec{c}$ are non-coplanar, $[\vec{a} \;\; \vec{b} \;\; \vec{c}] \neq 0$. Therefore, the determinant must be zero:

$$
\begin{vmatrix} 1 & 1 & 1 \\ 4 & 3 & 4 \\ 1 & \alpha & \beta \end{vmatrix} = 0
$$

**Step 2: Expand the determinant.**

$$
1(3\beta - 4\alpha) - 1(4\beta - 4) + 1(4\alpha - 3) = 0
$$

$$
3\beta - 4\alpha - 4\beta + 4 + 4\alpha - 3 = 0
$$

$$
-\beta + 1 = 0 \implies \beta = 1
$$

**Step 3: Interpret the result.**
Notice that $\alpha$ cancels out identically! As long as $\beta = 1$, the determinant is $0$ for **any** real value of $\alpha \in \mathbb{R}$. Hence, there are infinitely many possible values of $\alpha$.

**Answer:** (D) infinite

### Example 6: Identifying Linearly Dependent Sets Among Vector Combinations (JEE Level)

If $\vec{a}, \vec{b}, \vec{c}$ are linearly independent vectors, then which one of the following sets of vectors is linearly dependent?
(A) $\vec{a} + \vec{b}, \;\; \vec{b} + \vec{c}, \;\; \vec{c} + \vec{a}$
(B) $\vec{a} - \vec{b}, \;\; \vec{b} - \vec{c}, \;\; \vec{c} - \vec{a}$
(C) $\vec{a} \times \vec{b}, \;\; \vec{b} \times \vec{c}, \;\; \vec{c} \times \vec{a}$
(D) $\vec{a} + 2\vec{b} + 3\vec{c}, \;\; \vec{b} - \vec{c} + \vec{a}, \;\; \vec{a} + \vec{c}$

**Idea / Strategy:** Since $\vec{a}, \vec{b}, \vec{c}$ are linearly independent (non-coplanar), $[\vec{a} \;\; \vec{b} \;\; \vec{c}] \neq 0$. Test the scalar triple product of each option; the set with box product equal to $0$ is linearly dependent.

**Step 1: Check option (A).**

$$
[\vec{a} + \vec{b} \;\;\; \vec{b} + \vec{c} \;\;\; \vec{c} + \vec{a}] = \begin{vmatrix} 1 & 1 & 0 \\ 0 & 1 & 1 \\ 1 & 0 & 1 \end{vmatrix} [\vec{a} \;\; \vec{b} \;\; \vec{c}] = 2[\vec{a} \;\; \vec{b} \;\; \vec{c}] \neq 0
$$

So (A) is linearly independent.

**Step 2: Check option (B).**

$$
[\vec{a} - \vec{b} \;\;\; \vec{b} - \vec{c} \;\;\; \vec{c} - \vec{a}] = \begin{vmatrix} 1 & -1 & 0 \\ 0 & 1 & -1 \\ -1 & 0 & 1 \end{vmatrix} [\vec{a} \;\; \vec{b} \;\; \vec{c}]
$$

Expanding the determinant:

$$
1(1 - 0) - (-1)(0 - 1) + 0 = 1 - 1 = 0
$$

Thus $[\vec{a} - \vec{b} \;\;\; \vec{b} - \vec{c} \;\;\; \vec{c} - \vec{a}] = 0 \cdot [\vec{a} \;\; \vec{b} \;\; \vec{c}] = 0$. (You can also see this directly: $1(\vec{a} - \vec{b}) + 1(\vec{b} - \vec{c}) + 1(\vec{c} - \vec{a}) = \vec{0}$ with non-zero scalars $1, 1, 1$.) So (B) is linearly dependent.

**Step 3: Verify options (C) and (D) for completeness.**
For (C), using the standard box-product identity:

$$
[\vec{a} \times \vec{b} \;\;\; \vec{b} \times \vec{c} \;\;\; \vec{c} \times \vec{a}] = [\vec{a} \;\; \vec{b} \;\; \vec{c}]^2 \neq 0
$$

For (D), note the order of coefficients of $(\vec{a}, \vec{b}, \vec{c})$ in the second vector is $(1, 1, -1)$:

$$
[\vec{a} + 2\vec{b} + 3\vec{c} \;\;\; \vec{a} + \vec{b} - \vec{c} \;\;\; \vec{a} + \vec{c}] = \begin{vmatrix} 1 & 2 & 3 \\ 1 & 1 & -1 \\ 1 & 0 & 1 \end{vmatrix} [\vec{a} \;\; \vec{b} \;\; \vec{c}] = -6[\vec{a} \;\; \vec{b} \;\; \vec{c}] \neq 0
$$

Both (C) and (D) are linearly independent.

**Answer:** (B)

---

## Necessary and Sufficient Condition for Coplanarity of Four Points

**Theorem:** Four points $A, B, C, D$ with position vectors $\vec{a}, \vec{b}, \vec{c}, \vec{d}$ are **coplanar** if and only if there exist scalars $x, y, z, t$ **not all simultaneously zero** satisfying both:

$$
x\vec{a} + y\vec{b} + z\vec{c} + t\vec{d} = \vec{0} \quad \text{and} \quad x + y + z + t = 0
$$

**Intuition:** Notice the extra condition $x + y + z + t = 0$. Why is it there? Because in 3D space, *any* four vectors satisfy some linear relation $x\vec{a} + y\vec{b} + z\vec{c} + t\vec{d} = \vec{0}$ (since at most 3 vectors can be linearly independent). Requiring the coefficients to sum to zero ensures the relation is **independent of the choice of origin** $O$ it forces the *differences* $\vec{b} - \vec{a}, \vec{c} - \vec{a}, \vec{d} - \vec{a}$ (which are the actual vectors $\vec{AB}, \vec{AC}, \vec{AD}$ connecting the points) to be linearly dependent!

**Step-by-Step Proof:**

1. **($\Rightarrow$) Necessity:** Suppose $A, B, C, D$ are coplanar. Then the three vectors $\vec{AB} = \vec{b} - \vec{a}$, $\vec{AC} = \vec{c} - \vec{a}$, and $\vec{AD} = \vec{d} - \vec{a}$ lie in the same plane and are therefore linearly dependent. Hence there exist scalars $y, z, t$, not all zero, such that:

$$
y(\vec{b} - \vec{a}) + z(\vec{c} - \vec{a}) + t(\vec{d} - \vec{a}) = \vec{0}
$$

Rearranging gives:

$$
-(y + z + t)\vec{a} + y\vec{b} + z\vec{c} + t\vec{d} = \vec{0}
$$

Setting $x = -(y + z + t)$, we get $x\vec{a} + y\vec{b} + z\vec{c} + t\vec{d} = \vec{0}$ with $x + y + z + t = 0$, and $x, y, z, t$ are not all zero.

2. **($\Leftarrow$) Sufficiency:** Conversely, suppose $x\vec{a} + y\vec{b} + z\vec{c} + t\vec{d} = \vec{0}$ with $x + y + z + t = 0$ and not all scalars zero (say $x \neq 0$, without loss of generality). Substituting $x = -(y + z + t)$ gives:

$$
-(y + z + t)\vec{a} + y\vec{b} + z\vec{c} + t\vec{d} = \vec{0} \implies y(\vec{b} - \vec{a}) + z(\vec{c} - \vec{a}) + t(\vec{d} - \vec{a}) = \vec{0}
$$

Since at least one of $y, z, t$ is non-zero (otherwise $x = -(0) = 0$ too), the vectors $\vec{AB}, \vec{AC}, \vec{AD}$ are linearly dependent, hence coplanar. Thus $A, B, C, D$ are coplanar.

**Collinearity of Three Points (Analogue in 1D):** By the exact same logic, three points with position vectors $\vec{a}, \vec{b}, \vec{c}$ are **collinear** if and only if there exist scalars $\lambda_1, \lambda_2, \lambda_3$, not all zero, such that:

$$
\lambda_1\vec{a} + \lambda_2\vec{b} + \lambda_3\vec{c} = \vec{0} \quad \text{and} \quad \lambda_1 + \lambda_2 + \lambda_3 = 0
$$

### Example 7: Showing Three Points Are Collinear Using Scalar Multipliers (Medium)

Show that the points with position vectors $\vec{a} - 2\vec{b} + 3\vec{c}$, $-2\vec{a} + 3\vec{b} - \vec{c}$, and $4\vec{a} - 7\vec{b} + 7\vec{c}$ are collinear, given that $\vec{a}, \vec{b}, \vec{c}$ are non-coplanar.

**Idea / Strategy:** Find scalars $\lambda_1, \lambda_2, \lambda_3$ (not all zero) such that the linear combination of the three position vectors is $\vec{0}$ and $\lambda_1 + \lambda_2 + \lambda_3 = 0$.

**Step 1: Set up the linear relation.**

$$
\lambda_1(\vec{a} - 2\vec{b} + 3\vec{c}) + \lambda_2(-2\vec{a} + 3\vec{b} - \vec{c}) + \lambda_3(4\vec{a} - 7\vec{b} + 7\vec{c}) = \vec{0}
$$

**Step 2: Equate coefficients of $\vec{a}, \vec{b}, \vec{c}$ separately to zero.**
Since $\vec{a}, \vec{b}, \vec{c}$ are non-coplanar (linearly independent), their coefficients must each be zero:

$$
\lambda_1 - 2\lambda_2 + 4\lambda_3 = 0 \quad \text{--- (i)}
$$

$$
-2\lambda_1 + 3\lambda_2 - 7\lambda_3 = 0 \quad \text{--- (ii)}
$$

$$
3\lambda_1 - \lambda_2 + 7\lambda_3 = 0 \quad \text{--- (iii)}
$$

**Step 3: Solve the system for $\lambda_1, \lambda_2, \lambda_3$.**
Multiply (i) by $2$ and add to (ii):

$$
(2\lambda_1 - 4\lambda_2 + 8\lambda_3) + (-2\lambda_1 + 3\lambda_2 - 7\lambda_3) = 0 \implies -\lambda_2 + \lambda_3 = 0 \implies \lambda_2 = \lambda_3
$$

Substitute $\lambda_2 = \lambda_3$ into (i):

$$
\lambda_1 - 2\lambda_3 + 4\lambda_3 = 0 \implies \lambda_1 = -2\lambda_3
$$

Check in (iii): $3(-2\lambda_3) - \lambda_3 + 7\lambda_3 = 0$, which is satisfied identically. Choosing $\lambda_3 = 1$, we obtain:

$$
\lambda_1 = -2, \quad \lambda_2 = 1, \quad \lambda_3 = 1
$$

**Step 4: Verify the sum of scalars.**

$$
\lambda_1 + \lambda_2 + \lambda_3 = -2 + 1 + 1 = 0
$$

Since $\lambda_1, \lambda_2, \lambda_3$ are not all zero and their sum is $0$, the three given points are **collinear**.

### Example 8: Examining Coplanarity of Four Points in Numeric and Symbolic Forms (Medium–JEE Level)

Examine for coplanarity of the following sets of four points:
(A) $4\hat{i} + 8\hat{j} + 12\hat{k}$, $2\hat{i} + 4\hat{j} + 6\hat{k}$, $3\hat{i} + 5\hat{j} + 4\hat{k}$, $5\hat{i} + 8\hat{j} + 5\hat{k}$
(B) $3\vec{a} + 2\vec{b} - 5\vec{c}$, $3\vec{a} + 8\vec{b} + 5\vec{c}$, $-3\vec{a} + 2\vec{b} + \vec{c}$, $\vec{a} + 4\vec{b} - 3\vec{c}$, where $\vec{a}, \vec{b}, \vec{c}$ are non-coplanar.

**Idea / Strategy:** Form three displacement vectors connecting the four points (such as $\vec{AB}, \vec{BC}, \vec{CD}$ or $\vec{AB}, \vec{AC}, \vec{AD}$) and test whether their scalar triple product is zero.

**Part (A):**
Let the four points be $A \equiv 4\hat{i} + 8\hat{j} + 12\hat{k}$, $B \equiv 2\hat{i} + 4\hat{j} + 6\hat{k}$, $C \equiv 3\hat{i} + 5\hat{j} + 4\hat{k}$, and $D \equiv 5\hat{i} + 8\hat{j} + 5\hat{k}$.

Compute three connecting vectors:

$$
\vec{AB} = (2 - 4)\hat{i} + (4 - 8)\hat{j} + (6 - 12)\hat{k} = -2\hat{i} - 4\hat{j} - 6\hat{k}
$$

$$
\vec{BC} = (3 - 2)\hat{i} + (5 - 4)\hat{j} + (4 - 6)\hat{k} = \hat{i} + \hat{j} - 2\hat{k}
$$

$$
\vec{CD} = (5 - 3)\hat{i} + (8 - 5)\hat{j} + (5 - 4)\hat{k} = 2\hat{i} + 3\hat{j} + \hat{k}
$$

Evaluate the scalar triple product $[\vec{AB} \;\; \vec{BC} \;\; \vec{CD}]$:

$$
[\vec{AB} \;\; \vec{BC} \;\; \vec{CD}] = \begin{vmatrix} -2 & -4 & -6 \\ 1 & 1 & -2 \\ 2 & 3 & 1 \end{vmatrix}
$$

$$
= -2(1 + 6) - (-4)(1 + 4) - 6(3 - 2) = -14 + 20 - 6 = 0
$$

Since the scalar triple product is $0$, the four points in (A) are **coplanar**.

**Part (B):**
Let the four points be $A(3\vec{a} + 2\vec{b} - 5\vec{c})$, $B(3\vec{a} + 8\vec{b} + 5\vec{c})$, $C(-3\vec{a} + 2\vec{b} + \vec{c})$, and $D(\vec{a} + 4\vec{b} - 3\vec{c})$.

Form three co-initial vectors from $A$:

$$
\vec{v}_1 = \vec{AB} = (3\vec{a} + 8\vec{b} + 5\vec{c}) - (3\vec{a} + 2\vec{b} - 5\vec{c}) = 6\vec{b} + 10\vec{c}
$$

$$
\vec{v}_2 = \vec{AC} = (-3\vec{a} + 2\vec{b} + \vec{c}) - (3\vec{a} + 2\vec{b} - 5\vec{c}) = -6\vec{a} + 6\vec{c}
$$

$$
\vec{v}_3 = \vec{AD} = (\vec{a} + 4\vec{b} - 3\vec{c}) - (3\vec{a} + 2\vec{b} - 5\vec{c}) = -2\vec{a} + 2\vec{b} + 2\vec{c}
$$

Evaluate $[\vec{v}_1 \;\; \vec{v}_2 \;\; \vec{v}_3]$:

$$
[\vec{v}_1 \;\; \vec{v}_2 \;\; \vec{v}_3] = \begin{vmatrix} 0 & 6 & 10 \\ -6 & 0 & 6 \\ -2 & 2 & 2 \end{vmatrix} [\vec{a} \;\; \vec{b} \;\; \vec{c}]
$$

Expand the determinant along the first row:

$$
0 - 6(-12 + 12) + 10(-12 - 0) = -120
$$

Thus:

$$
[\vec{v}_1 \;\; \vec{v}_2 \;\; \vec{v}_3] = -120[\vec{a} \;\; \vec{b} \;\; \vec{c}] \neq 0 \quad (\text{since } \vec{a}, \vec{b}, \vec{c} \text{ are non-coplanar})
$$

Therefore, the four points in (B) are **non-coplanar**.

---

## Fundamental Theorem in Space

**Statement:** If $\vec{a}, \vec{b}, \vec{c}$ are three **non-zero, non-coplanar** vectors, then any vector $\vec{r}$ in space can be expressed **uniquely** as a linear combination of these three vectors:

![Three linearly independent non-coplanar vectors in R3](assets/linearly-independent-r3.webp)
*Figure: Three non-coplanar vectors in three-dimensional space are linearly independent and span the entire space.*

$$
\vec{r} = x\vec{a} + y\vec{b} + z\vec{c}, \quad x, y, z \in \mathbb{R}
$$

**Intuition:** Just as two non-collinear vectors form a skewed coordinate grid for a 2D plane, three non-coplanar vectors form the three edges of a skewed 3D box (a parallelepiped) whose main diagonal is $\vec{r}$.

**Step-by-Step Proof:**

1. **Existence:** Draw $\vec{OA} = \vec{a}$, $\vec{OB} = \vec{b}$, $\vec{OC} = \vec{c}$, and $\vec{OP} = \vec{r}$ from a common origin $O$. Construct a parallelepiped with $OP$ as its diagonal and edges parallel to $\vec{a}, \vec{b}, \vec{c}$. The edges along $OA, OB, OC$ are scalar multiples $x\vec{a}, y\vec{b}, z\vec{c}$ for some $x, y, z \in \mathbb{R}$, so by vector addition:

$$
\vec{r} = \vec{OP} = x\vec{a} + y\vec{b} + z\vec{c}
$$

2. **Uniqueness:** Suppose $\vec{r} = x_1\vec{a} + y_1\vec{b} + z_1\vec{c} = x_2\vec{a} + y_2\vec{b} + z_2\vec{c}$. Subtracting gives:

$$
(x_1 - x_2)\vec{a} + (y_1 - y_2)\vec{b} + (z_1 - z_2)\vec{c} = \vec{0}
$$

Since $\vec{a}, \vec{b}, \vec{c}$ are non-coplanar, they are linearly independent, so $x_1 - x_2 = 0$, $y_1 - y_2 = 0$, and $z_1 - z_2 = 0$. Hence $x_1 = x_2$, $y_1 = y_2$, and $z_1 = z_2$.

### Example 9: Solving a Vector Equation Using a Non-Coplanar Basis (JEE Level)

Let $\vec{a}$ and $\vec{b}$ be two non-zero perpendicular vectors. A vector $\vec{r}$ satisfying the equation $\vec{r} \times \vec{b} = \vec{a}$ can be:
(A) $\vec{b} - \frac{\vec{a} \times \vec{b}}{|\vec{b}|^2}$
(B) $2\vec{b} - \frac{\vec{a} \times \vec{b}}{|\vec{b}|^2}$
(C) $|\vec{a}|\vec{b} - \frac{\vec{a} \times \vec{b}}{|\vec{b}|^2}$
(D) $|\vec{b}|\vec{b} - \frac{\vec{a} \times \vec{b}}{|\vec{b}|^2}$

**Idea / Strategy:** Because $\vec{a}$ and $\vec{b}$ are non-zero and perpendicular, the vector $\vec{a} \times \vec{b}$ is perpendicular to both $\vec{a}$ and $\vec{b}$. Thus $\vec{a}, \vec{b}, \vec{a} \times \vec{b}$ form three non-coplanar vectors! Express $\vec{r}$ as a linear combination of this basis and substitute into $\vec{r} \times \vec{b} = \vec{a}$.

**Step 1: Express $\vec{r}$ in the non-coplanar basis $\vec{a}, \vec{b}, \vec{a} \times \vec{b}$.**
By the Fundamental Theorem in Space:

$$
\vec{r} = x\vec{a} + y\vec{b} + z(\vec{a} \times \vec{b}), \quad x, y, z \in \mathbb{R}
$$

**Step 2: Substitute into $\vec{r} \times \vec{b} = \vec{a}$.**

$$
\left[ x\vec{a} + y\vec{b} + z(\vec{a} \times \vec{b}) \right] \times \vec{b} = \vec{a}
$$

$$
x(\vec{a} \times \vec{b}) + y(\vec{b} \times \vec{b}) + z\left[(\vec{a} \times \vec{b}) \times \vec{b}\right] = \vec{a}
$$

Since $\vec{b} \times \vec{b} = \vec{0}$, and using the vector triple product $(\vec{a} \times \vec{b}) \times \vec{b} = (\vec{a} \cdot \vec{b})\vec{b} - (\vec{b} \cdot \vec{b})\vec{a}$:

$$
x(\vec{a} \times \vec{b}) + z\left[ (\vec{a} \cdot \vec{b})\vec{b} - |\vec{b}|^2\vec{a} \right] = \vec{a}
$$

**Step 3: Use $\vec{a} \perp \vec{b}$ ($\vec{a} \cdot \vec{b} = 0$) and equate coefficients.**

$$
x(\vec{a} \times \vec{b}) - z|\vec{b}|^2\vec{a} = \vec{a}
$$

$$
\left(-1 - z|\vec{b}|^2\right)\vec{a} + x(\vec{a} \times \vec{b}) = \vec{0}
$$

Since $\vec{a}$ and $\vec{a} \times \vec{b}$ are non-zero and perpendicular (hence non-collinear), both coefficients must be zero:

$$
x = 0 \quad \text{and} \quad -1 - z|\vec{b}|^2 = 0 \implies z = -\frac{1}{|\vec{b}|^2}
$$

Notice that $y$ disappeared completely from the equation, so $y \in \mathbb{R}$ can be **any** real number!

**Step 4: Write the general solution for $\vec{r}$ and check the options.**

$$
\vec{r} = y\vec{b} - \frac{\vec{a} \times \vec{b}}{|\vec{b}|^2}, \quad y \in \mathbb{R}
$$

- Taking $y = 1$ gives option (A).
- Taking $y = 2$ gives option (B).
- Taking $y = |\vec{a}|$ gives option (C).
- Taking $y = |\vec{b}|$ gives option (D).

**Answer:** (A), (B), (C), (D) (multiple-correct)

---

## Quick Formula Summary

| Concept | Formula | Condition / Domain |
| :--- | :--- | :--- |
| Linear Combination | $\vec{r} = x\vec{a} + y\vec{b} + z\vec{c} + \dots$ | $x, y, z, \dots \in \mathbb{R}$ |
| Fundamental Theorem in a Plane | $\vec{r} = x\vec{a} + y\vec{b}$ (unique $x, y$) | $\vec{a}, \vec{b}$ non-zero, non-collinear; $\vec{r}$ coplanar with $\vec{a}, \vec{b}$ |
| Linear Independence (LI) | $k_1\vec{x}_1 + \dots + k_n\vec{x}_n = \vec{0} \implies k_1 = \dots = k_n = 0$ | Non-zero vectors $\vec{x}_1, \dots, \vec{x}_n$ |
| Linear Dependence (LD) of 3 Vectors | $[\vec{a} \;\; \vec{b} \;\; \vec{c}] = 0$ | Coplanar vectors; determinant of components $= 0$ |
| Collinearity of 3 Points | $\lambda_1\vec{a} + \lambda_2\vec{b} + \lambda_3\vec{c} = \vec{0}$ and $\lambda_1 + \lambda_2 + \lambda_3 = 0$ | $\lambda_1, \lambda_2, \lambda_3$ not all zero |
| Coplanarity of 4 Points | $x\vec{a} + y\vec{b} + z\vec{c} + t\vec{d} = \vec{0}$ and $x + y + z + t = 0$ | $x, y, z, t$ not all zero |
| Fundamental Theorem in Space | $\vec{r} = x\vec{a} + y\vec{b} + z\vec{c}$ (unique $x, y, z$) | $\vec{a}, \vec{b}, \vec{c}$ non-zero, non-coplanar |

---

## Common Mistakes and JEE Traps

1. **Equating coefficients without checking linear independence**
   - **Wrong:** Seeing $x\vec{a} + y\vec{b} = \vec{0}$ and immediately concluding $x = 0, y = 0$.
   - **Right:** You can equate $x = 0$ and $y = 0$ **only if** $\vec{a}$ and $\vec{b}$ are non-collinear (and non-zero). If $\vec{b} = 2\vec{a}$, then $2\vec{a} - \vec{b} = \vec{0}$ has non-zero coefficients!

2. **Forgetting $x + y + z + t = 0$ when testing coplanarity of 4 points**
   - **Wrong:** Claiming four points $A(\vec{a}), B(\vec{b}), C(\vec{c}), D(\vec{d})$ are coplanar simply because $x\vec{a} + y\vec{b} + z\vec{c} + t\vec{d} = \vec{0}$ has a non-trivial solution.
   - **Right:** Any four vectors in 3D space are linearly dependent! For the **points** to be coplanar, the scalars must **also** satisfy $x + y + z + t = 0$. (Alternatively, check $[\vec{AB} \;\; \vec{AC} \;\; \vec{AD}] = 0$.)

3. **Dropping the free scalar component when solving $\vec{r} \times \vec{b} = \vec{a}$**
   - **Wrong:** Solving $\vec{r} \times \vec{b} = \vec{a}$ and writing only the particular solution $\vec{r} = -\frac{\vec{a} \times \vec{b}}{|\vec{b}|^2}$.
   - **Right:** Because $\vec{b} \times \vec{b} = \vec{0}$, adding any scalar multiple $y\vec{b}$ to $\vec{r}$ leaves $\vec{r} \times \vec{b}$ unchanged. Always keep the $y\vec{b}$ term unless an extra condition (such as $\vec{r} \cdot \vec{b}$) fixes $y$.

---

## Quick Check (Try It Yourself)

**Question 1:** If $\vec{a}$ and $\vec{b}$ are non-collinear vectors and $(2x - 1)\vec{a} + (y + 3)\vec{b} = 3\vec{a} - 2\vec{b}$, find $x$ and $y$.

<details>
<summary>Show Answer & Explanation</summary>

Rearrange the equation so that one side is $\vec{0}$:

$$
(2x - 1 - 3)\vec{a} + (y + 3 + 2)\vec{b} = \vec{0} \implies (2x - 4)\vec{a} + (y + 5)\vec{b} = \vec{0}
$$

Since $\vec{a}$ and $\vec{b}$ are non-collinear, by the Fundamental Theorem in a Plane their coefficients must each be zero:

$$
2x - 4 = 0 \implies x = 2
$$

$$
y + 5 = 0 \implies y = -5
$$

</details>

**Question 2:** Find the value of $\lambda$ for which the vectors $\vec{u} = \hat{i} + 2\hat{j} + 3\hat{k}$, $\vec{v} = \lambda\hat{j} + 4\hat{k}$, and $\vec{w} = (2\lambda - 1)\hat{k}$ are linearly dependent.

<details>
<summary>Show Answer & Explanation</summary>

Three vectors are linearly dependent if and only if their scalar triple product (determinant of components) is zero:

$$
\begin{vmatrix} 1 & 2 & 3 \\ 0 & \lambda & 4 \\ 0 & 0 & 2\lambda - 1 \end{vmatrix} = 0
$$

Since this is an upper-triangular matrix, the determinant is simply the product of its diagonal entries:

$$
1 \cdot \lambda \cdot (2\lambda - 1) = 0 \implies \lambda = 0 \quad \text{or} \quad \lambda = \frac{1}{2}
$$

</details>

**Question 3:** If $\vec{a}, \vec{b}, \vec{c}$ are non-coplanar vectors, are the vectors $\vec{a} - 2\vec{b}$, $2\vec{b} - 3\vec{c}$, and $3\vec{c} - \vec{a}$ linearly independent or linearly dependent?

<details>
<summary>Show Answer & Explanation</summary>

Test the scalar triple product using the coefficient determinant:

$$
[\vec{a} - 2\vec{b} \;\;\; 2\vec{b} - 3\vec{c} \;\;\; 3\vec{c} - \vec{a}] = \begin{vmatrix} 1 & -2 & 0 \\ 0 & 2 & -3 \\ -1 & 0 & 3 \end{vmatrix} [\vec{a} \;\; \vec{b} \;\; \vec{c}]
$$

Expand the determinant:

$$
1(6 - 0) - (-2)(0 - 3) + 0 = 6 - 6 = 0
$$

Since the determinant is $0$, the box product is $0$, so the three vectors are **linearly dependent** (notice that $1(\vec{a} - 2\vec{b}) + 1(2\vec{b} - 3\vec{c}) + 1(3\vec{c} - \vec{a}) = \vec{0}$).

</details>

