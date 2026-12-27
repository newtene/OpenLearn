# Vector Cross Product, Area, and Shortest Distance Between Lines

## Introduction

In physics and three-dimensional geometry, we constantly encounter quantities that are perpendicular to a plane such as torque, angular momentum, the normal vector to a surface, or the shortest bridge connecting two non-intersecting lines in space. While the **dot product** (scalar product) measures how much two vectors point in the same direction and returns a scalar, the **cross product** (vector product) measures how much two vectors are perpendicular to each other and returns a **new vector** perpendicular to both.

Think of tightening a screw or turning a wrench: you apply a force along one direction at a position along another direction, and the screw moves **perpendicular** to the plane of your turn. That perpendicular axis and the area swept out by the two vectors is what the cross product captures.

**Prerequisites:**
- Position vectors, unit vectors ($\hat{i}, \hat{j}, \hat{k}$), and vector addition/subtraction.
- Dot product ($\vec{a} \cdot \vec{b} = |\vec{a}||\vec{b}|\cos\theta$) and projection of one vector onto another.
- Expansion of $2 \times 2$ and $3 \times 3$ determinants.

---

## Definition, Direction, and Angle Formulas

### Vector (Cross) Product and the Right-Handed Screw System

If $\vec{a}$ and $\vec{b}$ are two non-zero vectors and $\theta$ ($0 \le \theta \le \pi$) is the angle between them, their **vector product** (or **cross product**) is denoted by $\vec{a} \times \vec{b}$ and defined as:

![Diagram showing the right-hand rule for the direction of the vector cross product perpendicular to two vectors.](assets/cross-product-right-hand-rule.webp)
*Figure: The right-hand rule determines the orientation of the cross product vector perpendicular to the plane of the two input vectors.*

$$
\vec{a} \times \vec{b} = |\vec{a}||\vec{b}|\sin\theta \, \hat{n}
$$

where $\hat{n}$ is a unit vector perpendicular to both $\vec{a}$ and $\vec{b}$ such that $\vec{a}, \vec{b}, \hat{n}$ form a **right-handed screw system**.

**Sign Convention (Right-Handed Screw System):**
Imagine placing a right-handed screw perpendicular to the plane containing $\vec{a}$ and $\vec{b}$. If you rotate vector $\vec{a}$ toward the direction of vector $\vec{b}$ through the smaller angle $\theta$, the direction in which the screw advances gives the direction of $\hat{n}$ (and hence $\vec{a} \times \vec{b}$).
- Rotating from $\vec{a}$ to $\vec{b}$ gives $\hat{n}$ (say, upward).
- Rotating from $\vec{b}$ to $\vec{a}$ reverses the screw rotation, giving $-\hat{n}$ (downward). Therefore, $\vec{b} \times \vec{a} = -(\vec{a} \times \vec{b})$.

### Unit Vector Perpendicular to a Plane and Angle Formula

1. **Unit vectors perpendicular to the plane of $\vec{a}$ and $\vec{b}$:**
   Since there are two opposite directions perpendicular to any plane (upward and downward), the unit vectors perpendicular to the plane of $\vec{a}$ and $\vec{b}$ are:

   

$$
\hat{n} = \pm \frac{\vec{a} \times \vec{b}}{|\vec{a} \times \vec{b}|}
$$

   A vector of magnitude $r$ perpendicular to the plane of $\vec{a}$ and $\vec{b}$ is:

   

$$
\pm r \frac{\vec{a} \times \vec{b}}{|\vec{a} \times \vec{b}|}
$$

2. **Sine of the angle between two vectors:**
   Taking the magnitude of $\vec{a} \times \vec{b} = |\vec{a}||\vec{b}|\sin\theta\,\hat{n}$ (where $|\hat{n}| = 1$ and $\sin\theta \ge 0$ for $0 \le \theta \le \pi$):

   

$$
|\vec{a} \times \vec{b}| = |\vec{a}||\vec{b}|\sin\theta \implies \sin\theta = \frac{|\vec{a} \times \vec{b}|}{|\vec{a}||\vec{b}|}
$$

### Lagrange's Identity

When we need $|\vec{a} \times \vec{b}|^2$ in terms of dot products and magnitudes, we use **Lagrange's Identity**:

$$
|\vec{a} \times \vec{b}|^2 = a^2 b^2 - (\vec{a} \cdot \vec{b})^2 = \begin{vmatrix} \vec{a} \cdot \vec{a} & \vec{a} \cdot \vec{b} \\ \vec{b} \cdot \vec{a} & \vec{b} \cdot \vec{b} \end{vmatrix}
$$

**Step-by-step Proof:**
Start from the magnitude of the cross product:

$$
|\vec{a} \times \vec{b}|^2 = (|\vec{a}||\vec{b}|\sin\theta)^2 = a^2 b^2 \sin^2\theta
$$

Using $\sin^2\theta = 1 - \cos^2\theta$:

$$
|\vec{a} \times \vec{b}|^2 = a^2 b^2 (1 - \cos^2\theta) = a^2 b^2 - a^2 b^2 \cos^2\theta
$$

Since $\vec{a} \cdot \vec{b} = ab\cos\theta$, we substitute $a^2 b^2 \cos^2\theta = (\vec{a} \cdot \vec{b})^2$:

$$
|\vec{a} \times \vec{b}|^2 = a^2 b^2 - (\vec{a} \cdot \vec{b})^2
$$

Writing $a^2 = \vec{a} \cdot \vec{a}$, $b^2 = \vec{b} \cdot \vec{b}$, and $\vec{b} \cdot \vec{a} = \vec{a} \cdot \vec{b}$:

$$
|\vec{a} \times \vec{b}|^2 = (\vec{a} \cdot \vec{a})(\vec{b} \cdot \vec{b}) - (\vec{a} \cdot \vec{b})(\vec{b} \cdot \vec{a}) = \begin{vmatrix} \vec{a} \cdot \vec{a} & \vec{a} \cdot \vec{b} \\ \vec{b} \cdot \vec{a} & \vec{b} \cdot \vec{b} \end{vmatrix}
$$

### Example 1: Finding the Angle Between Two Vectors from Dot and Cross Products (Easy)

If $|\vec{a} \cdot \vec{b}| = 3$ and $|\vec{a} \times \vec{b}| = 4$, find the acute angle $\theta$ between $\vec{a}$ and $\vec{b}$.

**Idea / Strategy:** Use the definitions $|\vec{a} \cdot \vec{b}| = |\vec{a}||\vec{b}||\cos\theta|$ and $|\vec{a} \times \vec{b}| = |\vec{a}||\vec{b}|\sin\theta$, and divide the two equations to eliminate the unknown magnitudes $|\vec{a}|$ and $|\vec{b}|$.

**Step 1:** Write the given magnitudes in terms of $a = |\vec{a}|$, $b = |\vec{b}|$, and $\theta$:

$$
ab|\cos\theta| = 3 \quad \text{and} \quad ab\sin\theta = 4
$$

**Step 2:** Divide the second equation by the first (valid since $ab|\cos\theta| = 3 \neq 0$):

$$
\frac{ab\sin\theta}{ab|\cos\theta|} = \frac{4}{3} \implies |\tan\theta| = \frac{4}{3}
$$

**Step 3:** For the acute angle ($\cos\theta > 0$), $\tan\theta = \frac{4}{3}$. Using a $3$-$4$-$5$ right triangle:

$$
\cos\theta = \frac{3}{5} \implies \theta = \cos^{-1}\left(\frac{3}{5}\right)
$$

*(Edge-case note: Because the problem specifies $|\vec{a} \cdot \vec{b}| = 3$ with absolute value, an obtuse angle $\theta = \pi - \cos^{-1}(3/5)$ also satisfies the equations if $\vec{a} \cdot \vec{b} = -3$. For standard JEE single-choice options, $\cos^{-1}(3/5)$ is the acute angle.)*

---

## Properties and Determinant Expression of Cross Product

### Key Properties of the Cross Product

1. **Collinearity Condition:**
   For non-zero vectors $\vec{a}$ and $\vec{b}$:

   

$$
\vec{a} \times \vec{b} = \vec{0} \iff \vec{a} = \lambda \vec{b} \quad (\lambda \in \mathbb{R})
$$

   That is, $\vec{a}$ and $\vec{b}$ are **collinear** (parallel / linearly dependent).
   However, if **both** $\vec{a} \times \vec{b} = \vec{0}$ and $\vec{a} \cdot \vec{b} = 0$, then either $\vec{a} = \vec{0}$ or $\vec{b} = \vec{0}$ (since two non-zero vectors cannot be simultaneously parallel and perpendicular).

2. **Non-Commutativity:**
   $\vec{a} \times \vec{b} \neq \vec{b} \times \vec{a}$ in general; specifically, $\vec{a} \times \vec{b} = -(\vec{b} \times \vec{a})$.

3. **Distributivity over Vector Addition:**
   $\vec{a} \times (\vec{b} + \vec{c}) = \vec{a} \times \vec{b} + \vec{a} \times \vec{c}$.

4. **Non-Associativity:**
   $(\vec{a} \times \vec{b}) \times \vec{c} \neq \vec{a} \times (\vec{b} \times \vec{c})$ in general.

5. **Cyclic Products of $\hat{i}, \hat{j}, \hat{k}$:**
   - Self-products vanish: $\hat{i} \times \hat{i} = \hat{j} \times \hat{j} = \hat{k} \times \hat{k} = \vec{0}$.
   - Cyclic order ($\hat{i} \to \hat{j} \to \hat{k} \to \hat{i}$):

     

$$
\hat{i} \times \hat{j} = \hat{k}, \quad \hat{j} \times \hat{k} = \hat{i}, \quad \hat{k} \times \hat{i} = \hat{j}
$$

   - Anti-cyclic order reverses the sign: $\hat{j} \times \hat{i} = -\hat{k}$, $\hat{k} \times \hat{j} = -\hat{i}$, $\hat{i} \times \hat{k} = -\hat{j}$.

6. **Orthogonality:**
   Since $\vec{a} \times \vec{b}$ is perpendicular to both $\vec{a}$ and $\vec{b}$:

   

$$
(\vec{a} \times \vec{b}) \cdot \vec{a} = 0 \quad \text{and} \quad (\vec{a} \times \vec{b}) \cdot \vec{b} = 0
$$

### Determinant Expression for $\vec{a} \times \vec{b}$

Let $\vec{a} = a_1\hat{i} + a_2\hat{j} + a_3\hat{k}$ and $\vec{b} = b_1\hat{i} + b_2\hat{j} + b_3\hat{k}$. Using distributivity and the cyclic products of $\hat{i}, \hat{j}, \hat{k}$, we can write $\vec{a} \times \vec{b}$ compactly as a $3 \times 3$ determinant:

$$
\vec{a} \times \vec{b} = \begin{vmatrix} \hat{i} & \hat{j} & \hat{k} \\ a_1 & a_2 & a_3 \\ b_1 & b_2 & b_3 \end{vmatrix} = (a_2 b_3 - a_3 b_2)\hat{i} - (a_1 b_3 - a_3 b_1)\hat{j} + (a_1 b_2 - a_2 b_1)\hat{k}
$$

### Example 2: Unit Vector Perpendicular to the Plane of Three Points (Easy)

Find a unit vector perpendicular to the plane determined by the points $A(1, -1, 2)$, $B(2, 0, -1)$, and $C(0, 2, 1)$.

**Idea / Strategy:** Form two non-collinear vectors lying in the plane (such as $\vec{AB}$ and $\vec{BC}$), compute their cross product using the determinant formula, and divide by its magnitude with a $\pm$ sign to account for both normal directions.

**Step 1:** Construct two vectors in the plane:

$$
\vec{a} = \vec{AB} = (2 - 1)\hat{i} + (0 - (-1))\hat{j} + (-1 - 2)\hat{k} = \hat{i} + \hat{j} - 3\hat{k}
$$

$$
\vec{b} = \vec{BC} = (0 - 2)\hat{i} + (2 - 0)\hat{j} + (1 - (-1))\hat{k} = -2\hat{i} + 2\hat{j} + 2\hat{k}
$$

**Step 2:** Compute $\vec{a} \times \vec{b}$:

$$
\vec{a} \times \vec{b} = \begin{vmatrix} \hat{i} & \hat{j} & \hat{k} \\ 1 & 1 & -3 \\ -2 & 2 & 2 \end{vmatrix} = \hat{i}(2 - (-6)) - \hat{j}(2 - 6) + \hat{k}(2 - (-2)) = 8\hat{i} + 4\hat{j} + 4\hat{k}
$$

**Step 3:** Find the magnitude $|\vec{a} \times \vec{b}|$:

$$
|\vec{a} \times \vec{b}| = \sqrt{8^2 + 4^2 + 4^2} = \sqrt{64 + 16 + 16} = \sqrt{96} = 4\sqrt{6}
$$

**Step 4:** Divide by the magnitude and include $\pm$ for both orientations:

$$
\hat{n} = \pm \frac{8\hat{i} + 4\hat{j} + 4\hat{k}}{4\sqrt{6}} = \pm \frac{1}{\sqrt{6}}(2\hat{i} + \hat{j} + \hat{k})
$$

### Example 3: Finding Unknowns Using the Collinearity Condition (Easy)

If $\vec{a} = 2\hat{i} + 3\hat{j} - 5\hat{k}$, $\vec{b} = m\hat{i} + n\hat{j} + 12\hat{k}$, and $\vec{a} \times \vec{b} = \vec{0}$, find $(m, n)$.

**Idea / Strategy:** Compute $\vec{a} \times \vec{b}$ via the determinant and equate each component of $\hat{i}, \hat{j}, \hat{k}$ to $0$.

**Step 1:** Expand $\vec{a} \times \vec{b}$:

$$
\vec{a} \times \vec{b} = \begin{vmatrix} \hat{i} & \hat{j} & \hat{k} \\ 2 & 3 & -5 \\ m & n & 12 \end{vmatrix} = (36 + 5n)\hat{i} - (24 + 5m)\hat{j} + (2n - 3m)\hat{k}
$$

**Step 2:** Set $\vec{a} \times \vec{b} = \vec{0}$ by equating each component to zero:

$$
36 + 5n = 0 \implies n = -\frac{36}{5}
$$

$$
24 + 5m = 0 \implies m = -\frac{24}{5}
$$

**Step 3:** Verify consistency with the $\hat{k}$-component:

$$
2n - 3m = 2\left(-\frac{36}{5}\right) - 3\left(-\frac{24}{5}\right) = \frac{-72 + 72}{5} = 0
$$

Thus, $(m, n) = \left(-\frac{24}{5}, -\frac{36}{5}\right)$.

### Example 4: Sine of the Angle Between Two Component Vectors (Medium)

Find the sine of the angle between the two vectors $\vec{a} = 3\hat{i} + 2\hat{j} - \hat{k}$ and $\vec{b} = 12\hat{i} + 5\hat{j} - 5\hat{k}$.

**Idea / Strategy:** Compute $\vec{a} \times \vec{b}$ using the determinant, find $|\vec{a} \times \vec{b}|$, $|\vec{a}|$, and $|\vec{b}|$, and substitute into $\sin\theta = \frac{|\vec{a} \times \vec{b}|}{|\vec{a}||\vec{b}|}$.

**Step 1:** Compute the cross product:

$$
\vec{a} \times \vec{b} = \begin{vmatrix} \hat{i} & \hat{j} & \hat{k} \\ 3 & 2 & -1 \\ 12 & 5 & -5 \end{vmatrix} = \hat{i}(-10 - (-5)) - \hat{j}(-15 - (-12)) + \hat{k}(15 - 24) = -5\hat{i} + 3\hat{j} - 9\hat{k}
$$

**Step 2:** Compute the three magnitudes:

$$
|\vec{a} \times \vec{b}| = \sqrt{(-5)^2 + 3^2 + (-9)^2} = \sqrt{25 + 9 + 81} = \sqrt{115}
$$

$$
|\vec{a}| = \sqrt{3^2 + 2^2 + (-1)^2} = \sqrt{9 + 4 + 1} = \sqrt{14}
$$

$$
|\vec{b}| = \sqrt{12^2 + 5^2 + (-5)^2} = \sqrt{144 + 25 + 25} = \sqrt{194}
$$

**Step 3:** Substitute into the sine formula:

$$
\sin\theta = \frac{\sqrt{115}}{\sqrt{14} \cdot \sqrt{194}}
$$

---

## Geometrical Interpretation: Area of a Parallelogram and Triangle

### Area of a Parallelogram

1. **From two adjacent sides:**
   Consider a parallelogram $OACB$ with adjacent sides $\vec{OA} = \vec{a}$ and $\vec{OB} = \vec{b}$ inclined at angle $\theta$. Its base is $|\vec{a}|$ and its perpendicular height is $p = |\vec{b}|\sin\theta$. Therefore:

![Diagram illustrating that the magnitude of the cross product equals the area of the parallelogram formed by the two vectors.](assets/cross-product-parallelogram-area.webp)
*Figure: Geometrical interpretation: the magnitude of the cross product equals the area of the parallelogram spanned by the two vectors.*

   

$$
\text{Area of parallelogram} = \text{base} \times \text{height} = |\vec{a}||\vec{b}|\sin\theta = |\vec{a} \times \vec{b}|
$$

2. **From two diagonals:**
   If $\vec{d}_1$ and $\vec{d}_2$ are the two diagonal vectors of a parallelogram (or any plane quadrilateral), then $\vec{d}_1 = \vec{a} + \vec{b}$ and $\vec{d}_2 = \vec{b} - \vec{a}$ (or $\vec{a} - \vec{b}$). Notice that:

   

$$
\vec{d}_1 \times \vec{d}_2 = (\vec{a} + \vec{b}) \times (\vec{b} - \vec{a}) = -\vec{a} \times \vec{a} + \vec{b} \times \vec{b} - \vec{a} \times \vec{b} + \vec{b} \times \vec{a} = -2(\vec{a} \times \vec{b})
$$

   Taking magnitudes gives:

   

$$
\text{Area of parallelogram} = \frac{1}{2}|\vec{d}_1 \times \vec{d}_2|
$$

### Vector Area of a Plane Triangle and Collinearity of Three Points

1. **Area of a triangle in terms of sides:**
   A triangle with adjacent sides $\vec{a}$ and $\vec{b}$ is half of the corresponding parallelogram:

   

$$
\text{Area of } \triangle ABC = \frac{1}{2}|\vec{a} \times \vec{b}| = \frac{1}{2}|\vec{BA} \times \vec{BC}| = \frac{1}{2}|\vec{AB} \times \vec{AC}|
$$

2. **Vector area in terms of position vectors:**
   If $\vec{a}, \vec{b}, \vec{c}$ are the position vectors of vertices $A, B, C$, then $\vec{BC} = \vec{c} - \vec{b}$ and $\vec{BA} = \vec{a} - \vec{b}$. The **vector area** of $\triangle ABC$ is:

   

$$
\vec{\Delta} = \frac{1}{2}[(\vec{c} - \vec{b}) \times (\vec{a} - \vec{b})]
$$

   Expanding this expression using $\vec{b} \times \vec{b} = \vec{0}$ and $\vec{c} \times \vec{a} = -\vec{a} \times \vec{c}$:

   

$$
\vec{\Delta} = \frac{1}{2}[\vec{c} \times \vec{a} - \vec{c} \times \vec{b} - \vec{b} \times \vec{a} + \vec{b} \times \vec{b}] = \frac{1}{2}[(\vec{a} \times \vec{b}) + (\vec{b} \times \vec{c}) + (\vec{c} \times \vec{a})]
$$

3. **Collinearity condition for three points:**
   Three points $A(\vec{a}), B(\vec{b}), C(\vec{c})$ are collinear if and only if the area of $\triangle ABC$ is zero, i.e.:

   

$$
\vec{a} \times \vec{b} + \vec{b} \times \vec{c} + \vec{c} \times \vec{a} = \vec{0}
$$

### Example 5: Area of a Parallelogram from Adjacent Sides (Easy)

Find the area of a parallelogram whose two adjacent sides are represented by the vectors $\vec{AB} = 3\hat{i} - \hat{k}$ and $\vec{AD} = \hat{i} + 2\hat{j}$.

**Idea / Strategy:** Use $\text{Area} = |\vec{AB} \times \vec{AD}|$ directly since adjacent sides are given.

**Step 1:** Compute $\vec{AB} \times \vec{AD}$:

$$
\vec{AB} \times \vec{AD} = \begin{vmatrix} \hat{i} & \hat{j} & \hat{k} \\ 3 & 0 & -1 \\ 1 & 2 & 0 \end{vmatrix} = \hat{i}(0 - (-2)) - \hat{j}(0 - (-1)) + \hat{k}(6 - 0) = 2\hat{i} - \hat{j} + 6\hat{k}
$$

**Step 2:** Find the magnitude:

$$
\text{Area} = |2\hat{i} - \hat{j} + 6\hat{k}| = \sqrt{2^2 + (-1)^2 + 6^2} = \sqrt{4 + 1 + 36} = \sqrt{41}\text{ sq. units}
$$

### Example 6: Area of a Parallelogram from Diagonals (Easy)

Find the area of the parallelogram whose diagonals are $\vec{a} = 3\hat{i} + \hat{j} - 2\hat{k}$ and $\vec{b} = \hat{i} - 3\hat{j} + 4\hat{k}$.

**Idea / Strategy:** Since diagonals are given (not adjacent sides), remember the factor of $\frac{1}{2}$: $\Delta = \frac{1}{2}|\vec{a} \times \vec{b}|$.

**Step 1:** Compute $\vec{a} \times \vec{b}$:

$$
\vec{a} \times \vec{b} = \begin{vmatrix} \hat{i} & \hat{j} & \hat{k} \\ 3 & 1 & -2 \\ 1 & -3 & 4 \end{vmatrix} = \hat{i}(4 - 6) - \hat{j}(12 - (-2)) + \hat{k}(-9 - 1) = -2\hat{i} - 14\hat{j} - 10\hat{k}
$$

**Step 2:** Compute half of the magnitude:

$$
\Delta = \frac{1}{2}\sqrt{(-2)^2 + (-14)^2 + (-10)^2} = \frac{1}{2}\sqrt{4 + 196 + 100} = \frac{1}{2}\sqrt{300} = \frac{10\sqrt{3}}{2} = 5\sqrt{3}\text{ sq. units}
$$

### Example 7: Area of a Triangle from Its Vertices (Medium)

If the vertices of a triangle are $A(1, -1, 2)$, $B(2, 0, -1)$, and $C(0, 2, 1)$, find the area of $\triangle ABC$.

**Idea / Strategy:** Form two co-initial edge vectors $\vec{AB}$ and $\vec{AC}$ from vertex $A$, and compute $\Delta = \frac{1}{2}|\vec{AB} \times \vec{AC}|$.

**Step 1:** Find $\vec{AB}$ and $\vec{AC}$:

$$
\vec{AB} = (2 - 1)\hat{i} + (0 - (-1))\hat{j} + (-1 - 2)\hat{k} = \hat{i} + \hat{j} - 3\hat{k}
$$

$$
\vec{AC} = (0 - 1)\hat{i} + (2 - (-1))\hat{j} + (1 - 2)\hat{k} = -\hat{i} + 3\hat{j} - \hat{k}
$$

**Step 2:** Compute $\vec{AB} \times \vec{AC}$:

$$
\vec{AB} \times \vec{AC} = \begin{vmatrix} \hat{i} & \hat{j} & \hat{k} \\ 1 & 1 & -3 \\ -1 & 3 & -1 \end{vmatrix} = \hat{i}(-1 - (-9)) - \hat{j}(-1 - 3) + \hat{k}(3 - (-1)) = 8\hat{i} + 4\hat{j} + 4\hat{k}
$$

**Step 3:** Calculate the area:

$$
\Delta = \frac{1}{2}|8\hat{i} + 4\hat{j} + 4\hat{k}| = \frac{1}{2}\sqrt{64 + 16 + 16} = \frac{\sqrt{96}}{2} = \frac{4\sqrt{6}}{2} = 2\sqrt{6}\text{ sq. units}
$$

### Example 8: Parallelogram Area from a Vector Equation (Medium)

Let $ABCD$ be a parallelogram where $\vec{AB} = \vec{a}$, $\vec{AD} = \vec{b}$, $|\vec{a}| = |\vec{b}| = 2$, and $|\vec{a} \times \vec{b}| + \vec{a} \cdot \vec{b} = \sqrt{2}|\vec{a}||\vec{b}|$ (with $\vec{a} \cdot \vec{b} > 0$). Find the area of parallelogram $ABCD$.

**Idea / Strategy:** Express both $|\vec{a} \times \vec{b}|$ and $\vec{a} \cdot \vec{b}$ in terms of the angle $\theta$ between $\vec{a}$ and $\vec{b}$ to solve for $\theta$, then compute $|\vec{a} \times \vec{b}|$.

**Step 1:** Substitute $|\vec{a} \times \vec{b}| = ab\sin\theta$ and $\vec{a} \cdot \vec{b} = ab\cos\theta$:

$$
ab\sin\theta + ab\cos\theta = \sqrt{2}\,ab
$$

**Step 2:** Since $a = |\vec{a}| = 2 \neq 0$ and $b = |\vec{b}| = 2 \neq 0$, divide through by $ab$:

$$
\sin\theta + \cos\theta = \sqrt{2}
$$

**Step 3:** Divide by $\sqrt{2}$ to rewrite as a single sine:

$$
\frac{1}{\sqrt{2}}\sin\theta + \frac{1}{\sqrt{2}}\cos\theta = 1 \implies \sin\left(\theta + \frac{\pi}{4}\right) = 1
$$

Since $\vec{a} \cdot \vec{b} > 0$, $\theta \in \left(0, \frac{\pi}{2}\right)$, which gives:

$$
\theta + \frac{\pi}{4} = \frac{\pi}{2} \implies \theta = \frac{\pi}{4}
$$

**Step 4:** Compute the area of parallelogram $ABCD$:

$$
\text{Area} = |\vec{a} \times \vec{b}| = ab\sin\theta = (2)(2)\sin\left(\frac{\pi}{4}\right) = 4 \cdot \frac{1}{\sqrt{2}} = 2\sqrt{2}\text{ sq. units}
$$

### Example 9: Four-Point Vector Identity (JEE Level)

If $A, B, C, D$ are any four points in space, prove that $|\vec{AB} \times \vec{CD} + \vec{BC} \times \vec{AD} + \vec{CA} \times \vec{BD}| = 4\Delta$, where $\Delta$ denotes the area of $\triangle ABC$.

**Idea / Strategy:** Choose vertex $A$ as the origin ($\vec{0}$) to simplify all six edge vectors in terms of just three position vectors $\vec{b}, \vec{c}, \vec{d}$, then expand and watch the $\vec{d}$ terms cancel!

**Step 1:** Let $A$ be the origin ($\vec{a} = \vec{0}$), and let the position vectors of $B, C, D$ be $\vec{b}, \vec{c}, \vec{d}$ respectively. Then:

$$
\vec{AB} = \vec{b}, \quad \vec{CD} = \vec{d} - \vec{c}, \quad \vec{BC} = \vec{c} - \vec{b}, \quad \vec{AD} = \vec{d}, \quad \vec{CA} = -\vec{c}, \quad \vec{BD} = \vec{d} - \vec{b}
$$

**Step 2:** Substitute into the given expression:

$$
|\vec{AB} \times \vec{CD} + \vec{BC} \times \vec{AD} + \vec{CA} \times \vec{BD}| = |\vec{b} \times (\vec{d} - \vec{c}) + (\vec{c} - \vec{b}) \times \vec{d} - \vec{c} \times (\vec{d} - \vec{b})|
$$

**Step 3:** Distribute each cross product carefully:

$$
= |\vec{b} \times \vec{d} - \vec{b} \times \vec{c} + \vec{c} \times \vec{d} - \vec{b} \times \vec{d} - \vec{c} \times \vec{d} + \vec{c} \times \vec{b}|
$$

Notice that $\vec{b} \times \vec{d} - \vec{b} \times \vec{d} = \vec{0}$ and $\vec{c} \times \vec{d} - \vec{c} \times \vec{d} = \vec{0}$. Using $\vec{c} \times \vec{b} = -(\vec{b} \times \vec{c})$:

$$
= |-\vec{b} \times \vec{c} - \vec{b} \times \vec{c}| = |-2(\vec{b} \times \vec{c})| = 2|\vec{b} \times \vec{c}|
$$

**Step 4:** Since $\Delta = \text{area of } \triangle ABC = \frac{1}{2}|\vec{AB} \times \vec{AC}| = \frac{1}{2}|\vec{b} \times \vec{c}|$, we have $|\vec{b} \times \vec{c}| = 2\Delta$. Therefore:

$$
2|\vec{b} \times \vec{c}| = 2(2\Delta) = 4\Delta
$$

---

## Shortest Distance Between Two Lines

In three-dimensional space, two lines can relate in three ways:
- **Intersecting:** They meet at a point (shortest distance is $0$).
- **Parallel:** They lie in the same plane and never meet.
- **Skew:** They are neither parallel nor intersecting meaning they are **non-coplanar** lines.

### Shortest Distance Between Two Skew Lines

Consider two skew lines:

![Diagram showing two skew lines in 3D space and the common perpendicular segment representing their shortest distance.](content/jee/mathematics/three-dimensional-geometry/assets/skew-lines-shortest-distance.webp)
*Figure: The shortest distance between two skew lines lies along their common perpendicular, parallel to the cross product of their direction vectors.*

$$L_1: \vec{r} = \vec{a} + \lambda\vec{p} \quad \text{and} \quad L_2: \vec{r} = \vec{b} + \mu\vec{q}$$

where $A(\vec{a})$ lies on $L_1$, $B(\vec{b})$ lies on $L_2$, and $\vec{p}, \vec{q}$ are their direction vectors (not parallel, so $\vec{p} \times \vec{q} \neq \vec{0}$).

The shortest distance segment $LM$ between $L_1$ and $L_2$ is perpendicular to **both** lines, so the direction of $LM$ is parallel to $\vec{p} \times \vec{q}$. Therefore, the shortest distance $d = LM$ is simply the magnitude of the projection of $\vec{AB} = \vec{b} - \vec{a}$ onto $\vec{p} \times \vec{q}$:

$$d = \left| \text{Projection of } \vec{AB} \text{ on } (\vec{p} \times \vec{q}) \right| = \left| \frac{(\vec{b} - \vec{a}) \cdot (\vec{p} \times \vec{q})}{|\vec{p} \times \vec{q}|} \right|$$

**Coplanarity check:** If $d = 0$ (with $\vec{p} \times \vec{q} \neq \vec{0}$), then $(\vec{b} - \vec{a}) \cdot (\vec{p} \times \vec{q}) = 0$, which means the two lines are **intersecting** and hence **coplanar**.

### Shortest Distance Between Two Parallel Lines

Consider two parallel lines sharing the same direction vector $\vec{b}$:

$$L_1: \vec{r}_1 = \vec{a}_1 + K_1\vec{b} \quad \text{and} \quad L_2: \vec{r}_2 = \vec{a}_2 + K_2\vec{b}$$

Here $\vec{b} \times \vec{b} = \vec{0}$, so the skew-line formula cannot be used directly (it would give $0/0$). Instead, the vector $\vec{a}_2 - \vec{a}_1$ connects point $A_1(\vec{a}_1)$ on $L_1$ to point $A_2(\vec{a}_2)$ on $L_2$. The perpendicular distance $d$ between the two parallel lines is the component of $\vec{a}_2 - \vec{a}_1$ perpendicular to $\vec{b}$, which is $|\vec{a}_2 - \vec{a}_1|\sin\theta$:

$$d = \frac{|\vec{b} \times (\vec{a}_2 - \vec{a}_1)|}{|\vec{b}|}$$

### Example 10: Shortest Distance Between Two Skew Lines (Medium)

Find the shortest distance between the lines $\vec{r} = (4\hat{i} - \hat{j}) + \lambda(\hat{i} + 2\hat{j} - 3\hat{k})$ and $\vec{r} = (\hat{i} - \hat{j} + 2\hat{k}) + \mu(2\hat{i} + 4\hat{j} - 5\hat{k})$.

**Idea / Strategy:** Identify $\vec{a}_1, \vec{a}_2, \vec{b}_1, \vec{b}_2$, verify $\vec{b}_1 \times \vec{b}_2 \neq \vec{0}$ (confirming the lines are not parallel), and apply $d = \left|\frac{(\vec{a}_2 - \vec{a}_1) \cdot (\vec{b}_1 \times \vec{b}_2)}{|\vec{b}_1 \times \vec{b}_2|}\right|$.

**Step 1:** Extract the point and direction vectors:

$$\vec{a}_1 = 4\hat{i} - \hat{j}, \quad \vec{a}_2 = \hat{i} - \hat{j} + 2\hat{k}$$

$$\vec{b}_1 = \hat{i} + 2\hat{j} - 3\hat{k}, \quad \vec{b}_2 = 2\hat{i} + 4\hat{j} - 5\hat{k}$$

**Step 2:** Compute $\vec{a}_2 - \vec{a}_1$ and $\vec{b}_1 \times \vec{b}_2$:

$$\vec{a}_2 - \vec{a}_1 = (1 - 4)\hat{i} + (-1 - (-1))\hat{j} + (2 - 0)\hat{k} = -3\hat{i} + 0\hat{j} + 2\hat{k}$$

$$\vec{b}_1 \times \vec{b}_2 = \begin{vmatrix} \hat{i} & \hat{j} & \hat{k} \\ 1 & 2 & -3 \\ 2 & 4 & -5 \end{vmatrix} = \hat{i}(-10 - (-12)) - \hat{j}(-5 - (-6)) + \hat{k}(4 - 4) = 2\hat{i} - \hat{j} + 0\hat{k}$$

**Step 3:** Compute the dot product and magnitude:

$$(\vec{a}_2 - \vec{a}_1) \cdot (\vec{b}_1 \times \vec{b}_2) = (-3)(2) + (0)(-1) + (2)(0) = -6$$

$$|\vec{b}_1 \times \vec{b}_2| = \sqrt{2^2 + (-1)^2 + 0^2} = \sqrt{5}$$

**Step 4:** Compute the shortest distance:

$$d = \left| \frac{-6}{\sqrt{5}} \right| = \frac{6}{\sqrt{5}}\text{ units}$$

### Example 11: Shortest Distance Between Two Parallel Lines (Medium)

Find the shortest distance between the lines $\vec{r} = (\hat{i} + 2\hat{j} + \hat{k}) + \lambda(2\hat{i} + \hat{j} + 2\hat{k})$ and $\vec{r} = (2\hat{i} - \hat{j} - \hat{k}) + \mu(2\hat{i} + \hat{j} + 2\hat{k})$.

**Idea / Strategy:** Both lines have the same direction vector $\vec{b} = 2\hat{i} + \hat{j} + 2\hat{k}$, so they are parallel. Use $d = \frac{|\vec{b} \times (\vec{a}_2 - \vec{a}_1)|}{|\vec{b}|}$.

**Step 1:** Identify $\vec{a}_1, \vec{a}_2$, and $\vec{b}$:

$$\vec{a}_1 = \hat{i} + 2\hat{j} + \hat{k}, \quad \vec{a}_2 = 2\hat{i} - \hat{j} - \hat{k}, \quad \vec{b} = 2\hat{i} + \hat{j} + 2\hat{k}$$

**Step 2:** Compute $\vec{a}_2 - \vec{a}_1$:

$$\vec{a}_2 - \vec{a}_1 = (2 - 1)\hat{i} + (-1 - 2)\hat{j} + (-1 - 1)\hat{k} = \hat{i} - 3\hat{j} - 2\hat{k}$$

**Step 3:** Compute $\vec{b} \times (\vec{a}_2 - \vec{a}_1)$:

$$\vec{b} \times (\vec{a}_2 - \vec{a}_1) = \begin{vmatrix} \hat{i} & \hat{j} & \hat{k} \\ 2 & 1 & 2 \\ 1 & -3 & -2 \end{vmatrix} = \hat{i}(-2 - (-6)) - \hat{j}(-4 - 2) + \hat{k}(-6 - 1) = 4\hat{i} + 6\hat{j} - 7\hat{k}$$

**Step 4:** Compute the magnitudes and divide:

$$|\vec{b} \times (\vec{a}_2 - \vec{a}_1)| = \sqrt{4^2 + 6^2 + (-7)^2} = \sqrt{16 + 36 + 49} = \sqrt{101}$$

$$|\vec{b}| = \sqrt{2^2 + 1^2 + 2^2} = \sqrt{9} = 3$$

$$d = \frac{\sqrt{101}}{3}\text{ units}$$

---

## Quick Formula Summary

| Concept | Formula | Condition / Domain |
| :--- | :--- | :--- |
| Cross product definition | $\vec{a} \times \vec{b} = \|\vec{a}\|\|\vec{b}\|\sin\theta\,\hat{n}$ | $0 \le \theta \le \pi$; $\vec{a}, \vec{b}, \hat{n}$ right-handed |
| Unit normal to plane of $\vec{a}, \vec{b}$ | $\hat{n} = \pm \frac{\vec{a} \times \vec{b}}{\|\vec{a} \times \vec{b}\|}$ | $\vec{a}, \vec{b}$ non-collinear ($\vec{a} \times \vec{b} \neq \vec{0}$) |
| Sine of angle | $\sin\theta = \frac{\|\vec{a} \times \vec{b}\|}{\|\vec{a}\|\|\vec{b}\|}$ | $\vec{a} \neq \vec{0}, \vec{b} \neq \vec{0}$ |
| Lagrange's identity | $\|\vec{a} \times \vec{b}\|^2 = a^2 b^2 - (\vec{a} \cdot \vec{b})^2$ | Any vectors $\vec{a}, \vec{b}$ |
| Collinearity of two vectors | $\vec{a} \times \vec{b} = \vec{0} \iff \vec{a} = \lambda\vec{b}$ | $\vec{a} \neq \vec{0}, \vec{b} \neq \vec{0}$ |
| Area of parallelogram (sides) | $\text{Area} = \|\vec{a} \times \vec{b}\|$ | $\vec{a}, \vec{b}$ are adjacent sides |
| Area of parallelogram (diagonals) | $\text{Area} = \frac{1}{2}\|\vec{d}_1 \times \vec{d}_2\|$ | $\vec{d}_1, \vec{d}_2$ are diagonals |
| Vector area of $\triangle ABC$ | $\vec{\Delta} = \frac{1}{2}[(\vec{a} \times \vec{b}) + (\vec{b} \times \vec{c}) + (\vec{c} \times \vec{a})]$ | $\vec{a}, \vec{b}, \vec{c}$ are position vectors of $A, B, C$ |
| Collinearity of three points | $\vec{a} \times \vec{b} + \vec{b} \times \vec{c} + \vec{c} \times \vec{a} = \vec{0}$ | $A(\vec{a}), B(\vec{b}), C(\vec{c})$ |
| Shortest distance (skew lines) | $d = \left\|\frac{(\vec{b} - \vec{a}) \cdot (\vec{p} \times \vec{q})}{\|\vec{p} \times \vec{q}\|}\right\|$ | $\vec{p} \times \vec{q} \neq \vec{0}$ |
| Shortest distance (parallel lines) | $d = \frac{\|\vec{b} \times (\vec{a}_2 - \vec{a}_1)\|}{\|\vec{b}\|}$ | $\vec{b} \neq \vec{0}$; lines share direction $\vec{b}$ |

---

## Common Mistakes and JEE Traps

1. **Forgetting the $\pm$ sign for unit normal vectors:**
   - **Wrong:** Saying "the unit vector perpendicular to $\vec{a}$ and $\vec{b}$ is $\frac{\vec{a} \times \vec{b}}{|\vec{a} \times \vec{b}|}$."
   - **Right:** There are **two** distinct unit vectors perpendicular to a plane (one upward, one downward), so always include $\pm \frac{\vec{a} \times \vec{b}}{|\vec{a} \times \vec{b}|}$ unless a specific orientation is given.

2. **Confusing the area formulas for adjacent sides vs. diagonals:**
   - **Wrong:** Using $|\vec{d}_1 \times \vec{d}_2|$ when $\vec{d}_1, \vec{d}_2$ are the diagonals of a parallelogram.
   - **Right:** Use $|\vec{a} \times \vec{b}|$ for **adjacent sides**, and $\frac{1}{2}|\vec{d}_1 \times \vec{d}_2|$ for **diagonals**.

3. **Using the skew-line formula for parallel lines:**
   - **Wrong:** Computing $\vec{b}_1 \times \vec{b}_2$ when $\vec{b}_1 \parallel \vec{b}_2$, which produces $\frac{0}{0}$ indeterminate form.
   - **Right:** Always check whether $\vec{b}_1$ and $\vec{b}_2$ are scalar multiples of each other first. If they are parallel, switch immediately to $d = \frac{|\vec{b} \times (\vec{a}_2 - \vec{a}_1)|}{|\vec{b}|}$.

4. **Assuming cross product is commutative or associative:**
   - **Wrong:** Writing $\vec{a} \times \vec{b} = \vec{b} \times \vec{a}$ or $(\vec{a} \times \vec{b}) \times \vec{c} = \vec{a} \times (\vec{b} \times \vec{c})$.
   - **Right:** Cross product is **anti-commutative** ($\vec{a} \times \vec{b} = -\vec{b} \times \vec{a}$) and **non-associative** in general.

---

## Quick Check (Try It Yourself)

1. If $|\vec{a}| = 5$, $|\vec{b}| = 4$, and $\vec{a} \cdot \vec{b} = 12$, find $|\vec{a} \times \vec{b}|$ using Lagrange's identity.

<details>
<summary>Show Answer & Explanation</summary>

Using Lagrange's identity:

$$|\vec{a} \times \vec{b}|^2 = a^2 b^2 - (\vec{a} \cdot \vec{b})^2 = (5^2)(4^2) - 12^2 = 25 \times 16 - 144 = 400 - 144 = 256$$

Taking the positive square root:

$$|\vec{a} \times \vec{b}| = \sqrt{256} = 16$$

</details>

2. Find the area of the triangle with vertices $P(1, 0, 0)$, $Q(0, 1, 0)$, and $R(0, 0, 1)$.

<details>
<summary>Show Answer & Explanation</summary>

Form two edge vectors from $P$:

$$\vec{PQ} = -\hat{i} + \hat{j}, \quad \vec{PR} = -\hat{i} + \hat{k}$$

Compute their cross product:

$$\vec{PQ} \times \vec{PR} = \begin{vmatrix} \hat{i} & \hat{j} & \hat{k} \\ -1 & 1 & 0 \\ -1 & 0 & 1 \end{vmatrix} = \hat{i}(1 - 0) - \hat{j}(-1 - 0) + \hat{k}(0 - (-1)) = \hat{i} + \hat{j} + \hat{k}$$

The area of $\triangle PQR$ is:

$$\Delta = \frac{1}{2}|\vec{PQ} \times \vec{PR}| = \frac{1}{2}\sqrt{1^2 + 1^2 + 1^2} = \frac{\sqrt{3}}{2}\text{ sq. units}$$

</details>

3. Determine whether the lines $\vec{r} = (\hat{i} + \hat{j}) + \lambda(2\hat{i} - \hat{j} + \hat{k})$ and $\vec{r} = (2\hat{i} + \hat{j} - \hat{k}) + \mu(3\hat{i} - 5\hat{j} + 2\hat{k})$ intersect or are skew, by finding the shortest distance between them.

<details>
<summary>Show Answer & Explanation</summary>

Here $\vec{a}_2 - \vec{a}_1 = (2 - 1)\hat{i} + (1 - 1)\hat{j} + (-1 - 0)\hat{k} = \hat{i} - \hat{k}$.

Compute $\vec{p} \times \vec{q}$:

$$\vec{p} \times \vec{q} = \begin{vmatrix} \hat{i} & \hat{j} & \hat{k} \\ 2 & -1 & 1 \\ 3 & -5 & 2 \end{vmatrix} = \hat{i}(-2 + 5) - \hat{j}(4 - 3) + \hat{k}(-10 + 3) = 3\hat{i} - \hat{j} - 7\hat{k}$$

Compute the dot product:

$$(\vec{a}_2 - \vec{a}_1) \cdot (\vec{p} \times \vec{q}) = (1)(3) + (0)(-1) + (-1)(-7) = 3 + 7 = 10$$

And $|\vec{p} \times \vec{q}| = \sqrt{3^2 + (-1)^2 + (-7)^2} = \sqrt{9 + 1 + 49} = \sqrt{59}$.

Therefore, the shortest distance is:

$$d = \frac{10}{\sqrt{59}}\text{ units}$$

Since $d \neq 0$, the lines are **skew** (non-coplanar and non-intersecting).

</details>

