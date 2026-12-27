## Introduction

When you push a heavy box across a floor, only the part of your push directed along the floor actually moves the box forward. When you push a door open, the door rotates most easily when you push perpendicular to the door, far from the hinges. Both situations involve multiplying two vector quantities force and displacement in the first case, position and force in the second yet one produces a **scalar** (work) and the other produces a **vector** (torque).

Unlike ordinary numbers, vectors have both magnitude and direction, so there is no single way to multiply them. Instead, physics defines two distinct multiplication operations: the **scalar (dot) product**, which measures how much two vectors align with each other, and the **vector (cross) product**, which measures how much two vectors act perpendicular to each other and gives a new vector perpendicular to both.

Before diving in, make sure you are comfortable with:
- Representing vectors in component form using the mutually perpendicular unit base vectors $\hat{i}$, $\hat{j}$, and $\hat{k}$ along the $X$, $Y$, and $Z$ axes.
- Finding the magnitude of a vector $\vec{A} = A_x\hat{i} + A_y\hat{j} + A_z\hat{k}$ as $A = \sqrt{A_x^2 + A_y^2 + A_z^2}$.
- Basic trigonometry ($\sin\theta$, $\cos\theta$, and $\tan\theta$).

---

## Choosing the Right Vector Product

Before learning the formulas, here is a quick map to see which product applies in a given situation.

```mermaid
flowchart TD
    A["Multiplying two vectors A and B"] --> B{"Is the result a scalar or a vector?"}
    B -->|"Scalar (magnitude and sign only)"| C["Scalar (Dot) Product: A · B = AB cos θ"]
    B -->|"Vector (magnitude + perpendicular direction)"| D["Vector (Cross) Product: A × B = AB sin θ n̂"]
    C --> E["Used for: angle between vectors, projection/component, work"]
    D --> F["Used for: torque, angular momentum, area, coplanarity"]
```

---

## Scalar (Dot) Product

![Diagram showing two vectors separated by an angle with a perpendicular dropped to illustrate the scalar product projection](content/jee/mathematics/vector-algebra/assets/dot-product.webp)
*Figure: Geometric representation of the scalar product of two vectors, showing the angle between them and the right-angled projection along the reference vector.*

### Intuition and Definition

Suppose two vectors $\vec{A}$ and $\vec{B}$ are inclined at an angle $\theta$ to each other. How much of $\vec{B}$ points in the direction of $\vec{A}$? Dropping a perpendicular from the tip of $\vec{B}$ onto $\vec{A}$ gives a length $B\cos\theta$ along $\vec{A}$. Multiplying the magnitude of $\vec{A}$ by this aligned part gives $A(B\cos\theta)$. Similarly, the component of $\vec{A}$ along $\vec{B}$ is $A\cos\theta$, and multiplying by $B$ gives $B(A\cos\theta)$.

The **scalar product** (or **dot product**) of two vectors $\vec{A}$ and $\vec{B}$, denoted $\vec{A} \cdot \vec{B}$ (read "$\vec{A}$ dot $\vec{B}$"), is defined as the product of their magnitudes and the cosine of the angle $\theta$ between them:

$$
\vec{A} \cdot \vec{B} = AB\cos\theta
$$

Here, $\theta$ is the angle between $\vec{A}$ and $\vec{B}$ when their tails are placed together ($0^\circ \le \theta \le 180^\circ$).

### Properties of the Scalar Product

Because $\cos\theta$ changes sign and size as $\theta$ varies from $0^\circ$ to $180^\circ$, the dot product obeys several key rules:

| Property | Mathematical Statement | Physical / Geometric Meaning |
| :--- | :--- | :--- |
| **Always a scalar** | $\vec{A} \cdot \vec{B} = \text{scalar}$ | Result has magnitude and sign, no direction |
| **Sign by angle** | $\vec{A} \cdot \vec{B} > 0$ for $0^\circ \le \theta < 90^\circ$; $\vec{A} \cdot \vec{B} < 0$ for $90^\circ < \theta \le 180^\circ$ | Positive for acute angles, negative for obtuse angles |
| **Commutative** | $\vec{A} \cdot \vec{B} = \vec{B} \cdot \vec{A}$ | Order of multiplication does not matter |
| **Distributive** | $\vec{A} \cdot (\vec{B} + \vec{C}) = \vec{A} \cdot \vec{B} + \vec{A} \cdot \vec{C}$ | Distributes over vector addition |
| **Maximum value** | $(\vec{A} \cdot \vec{B})_{\max} = AB$ at $\theta = 0^\circ$ | Parallel vectors give maximum positive dot product ($\cos 0^\circ = 1$) |
| **Perpendicular vectors** | $\vec{A} \cdot \vec{B} = 0$ at $\theta = 90^\circ$ | Non-zero vectors are perpendicular if and only if their dot product is zero |
| **Self dot product** | $\vec{A} \cdot \vec{A} = A^2$, so $A = \sqrt{\vec{A} \cdot \vec{A}}$ | Angle with itself is $0^\circ$ ($\cos 0^\circ = 1$) |

### Finding the Angle Between Two Vectors

Rearranging the definition $\vec{A} \cdot \vec{B} = AB\cos\theta$ gives a direct formula for the angle $\theta$ between any two non-zero vectors:

$$
\cos\theta = \frac{\vec{A} \cdot \vec{B}}{AB} \implies \theta = \cos^{-1}\left(\frac{\vec{A} \cdot \vec{B}}{AB}\right)
$$

### Unit Vectors and Component Form

The base unit vectors $\hat{i}$, $\hat{j}$, and $\hat{k}$ each have magnitude $1$ and are mutually perpendicular ($90^\circ$ apart). Applying the dot product definition to any unit vector $\hat{n}$ with itself gives:

$$
\hat{n} \cdot \hat{n} = (1)(1)\cos 0^\circ = 1
$$

Therefore, for the base vectors:

$$
\hat{i} \cdot \hat{i} = \hat{j} \cdot \hat{j} = \hat{k} \cdot \hat{k} = 1
$$

For any pair of orthogonal unit vectors, the angle is $90^\circ$ ($\cos 90^\circ = 0$), so:

$$
\hat{i} \cdot \hat{j} = \hat{j} \cdot \hat{k} = \hat{k} \cdot \hat{i} = 0
$$

Now, let $\vec{A} = A_x\hat{i} + A_y\hat{j} + A_z\hat{k}$ and $\vec{B} = B_x\hat{i} + B_y\hat{j} + B_z\hat{k}$. Using the distributive property, all cross terms ($\hat{i} \cdot \hat{j}$, etc.) vanish, leaving only the matching-axis terms:

$$
\vec{A} \cdot \vec{B} = (A_x\hat{i} + A_y\hat{j} + A_z\hat{k}) \cdot (B_x\hat{i} + B_y\hat{j} + B_z\hat{k}) = A_x B_x + A_y B_y + A_z B_z
$$

---

## Projection of One Vector on Another

### Intuition

Imagine shining a light straight down onto $\vec{B}$. The "shadow" cast by $\vec{A}$ along the line of $\vec{B}$ has length $A\cos\theta$. Sometimes we only want this scalar length (the **scalar projection**), and sometimes we want the shadow expressed as a vector pointing along $\vec{B}$ (the **vector projection**).

### Scalar Form of Projection

Since $\vec{A} \cdot \vec{B} = AB\cos\theta$, we can isolate $A\cos\theta$ by dividing both sides by $B$:

$$
\text{Projection of } \vec{A} \text{ on } \vec{B} \text{ (scalar form)} = A\cos\theta = A\left(\frac{\vec{A} \cdot \vec{B}}{AB}\right) = \frac{\vec{A} \cdot \vec{B}}{B} = \vec{A} \cdot \hat{B}
$$

Here $\hat{B} = \frac{\vec{B}}{B}$ is the unit vector in the direction of $\vec{B}$.

### Vector Form of Projection

To turn this scalar length into a vector along $\vec{B}$, multiply it by the unit vector $\hat{B}$:

$$
\text{Projection of } \vec{A} \text{ on } \vec{B} \text{ (vector form)} = (A\cos\theta)\hat{B} = \left(\frac{\vec{A} \cdot \vec{B}}{B}\right)\hat{B} = (\vec{A} \cdot \hat{B})\hat{B}
$$

---

## Worked Examples: Scalar Product

### Example 1: Finding an Unknown Component for Perpendicular Vectors

If the vectors $\vec{P} = a\hat{i} + a\hat{j} + 3\hat{k}$ and $\vec{Q} = a\hat{i} - 2\hat{j} - \hat{k}$ are perpendicular to each other, find the value(s) of $a$.

**Idea / Strategy:** Two non-zero vectors are perpendicular if and only if their dot product is zero ($\vec{P} \cdot \vec{Q} = 0$). Set up the component-form dot product and solve the resulting quadratic equation for $a$.

**Step 1:** Set $\vec{P} \cdot \vec{Q} = 0$:

$$
(a\hat{i} + a\hat{j} + 3\hat{k}) \cdot (a\hat{i} - 2\hat{j} - \hat{k}) = 0
$$

**Step 2:** Multiply corresponding components and add:

$$
(a)(a) + (a)(-2) + (3)(-1) = 0
$$

$$
a^2 - 2a - 3 = 0
$$

**Step 3:** Factor the quadratic equation:

$$
a^2 - 3a + a - 3 = 0 \implies a(a - 3) + 1(a - 3) = 0 \implies (a + 1)(a - 3) = 0
$$

Therefore, $a = -1$ or $a = 3$.

---

### Example 2: Finding the Angle Between Two Vectors

Find the angle between $\vec{A} = 3\hat{i} + 4\hat{j}$ and $\vec{B} = 12\hat{i} + 5\hat{j}$.

**Idea / Strategy:** Use $\cos\theta = \frac{\vec{A} \cdot \vec{B}}{AB}$ by computing the dot product in component form and dividing by the product of the two magnitudes.

**Step 1:** Compute the dot product $\vec{A} \cdot \vec{B}$:

$$
\vec{A} \cdot \vec{B} = (3\hat{i} + 4\hat{j}) \cdot (12\hat{i} + 5\hat{j}) = (3)(12) + (4)(5) = 36 + 20 = 56
$$

**Step 2:** Compute the magnitudes $A$ and $B$:

$$
A = \sqrt{3^2 + 4^2} = \sqrt{9 + 16} = \sqrt{25} = 5
$$

$$
B = \sqrt{12^2 + 5^2} = \sqrt{144 + 25} = \sqrt{169} = 13
$$

**Step 3:** Substitute into the cosine formula:

$$
\cos\theta = \frac{56}{5 \times 13} = \frac{56}{65}
$$

Thus, the angle between $\vec{A}$ and $\vec{B}$ is:

$$
\theta = \cos^{-1}\left(\frac{56}{65}\right)
$$

---

### Example 3: Finding the Component (Projection) of One Vector Along Another

Find the component of $\vec{A} = 3\hat{i} + 4\hat{j}$ along $\vec{B} = \hat{i} + \hat{j}$ (in both scalar and vector forms).

**Idea / Strategy:** The scalar component of $\vec{A}$ along $\vec{B}$ is $\frac{\vec{A} \cdot \vec{B}}{B}$, and the vector component is obtained by multiplying that scalar by the unit vector $\hat{B} = \frac{\vec{B}}{B}$.

**Step 1:** Find the magnitude of $\vec{B}$:

$$
B = \sqrt{1^2 + 1^2} = \sqrt{2}
$$

**Step 2:** Compute the scalar projection of $\vec{A}$ along $\vec{B}$:

$$
\frac{\vec{A} \cdot \vec{B}}{B} = \frac{(3\hat{i} + 4\hat{j}) \cdot (\hat{i} + \hat{j})}{\sqrt{2}} = \frac{3(1) + 4(1)}{\sqrt{2}} = \frac{7}{\sqrt{2}}
$$

**Step 3:** Multiply by $\hat{B} = \frac{\hat{i} + \hat{j}}{\sqrt{2}}$ to get the vector form:

$$
(\vec{A} \cdot \hat{B})\hat{B} = \frac{7}{\sqrt{2}} \left(\frac{\hat{i} + \hat{j}}{\sqrt{2}}\right) = \frac{7}{2}(\hat{i} + \hat{j})
$$

---

## Vector (Cross) Product

### Intuition and Definition

While the dot product captures how much two vectors point in the *same* direction, the **vector product** (or **cross product**) captures how much they are *perpendicular* to each other and produces a **new vector** perpendicular to the plane containing both.

The cross product of two vectors $\vec{A}$ and $\vec{B}$, denoted $\vec{A} \times \vec{B}$ (read "$\vec{A}$ cross $\vec{B}$"), is defined as:

$$
\vec{A} \times \vec{B} = AB\sin\theta \, \hat{n}
$$

Here, $\theta$ is the angle between $\vec{A}$ and $\vec{B}$ ($0^\circ \le \theta \le 180^\circ$), and $\hat{n}$ is a unit vector perpendicular to the plane of $\vec{A}$ and $\vec{B}$, whose direction is given by the **right-hand-thumb rule**.

### Right-Hand-Thumb Rule

To find the direction of $\hat{n}$ for $\vec{A} \times \vec{B}$:
1. Draw $\vec{A}$ and $\vec{B}$ with both tails coinciding at a common point.
2. Place your stretched right palm perpendicular to the plane containing $\vec{A}$ and $\vec{B}$ so that your fingers point along the first vector $\vec{A}$.
3. Curl (close) your fingers toward the second vector $\vec{B}$ through the smaller angle $\theta$.
4. Your extended thumb points in the direction of $\hat{n}$ (the direction of $\vec{A} \times \vec{B}$).

![Illustration of the right-hand rule for the vector cross product showing curled fingers and extended thumb](assets/cross-product-right-hand-rule.webp)
*Figure: Right-hand rule for the cross product, where curling the fingers from the first vector toward the second vector points the thumb along the perpendicular product vector.*

Notice that if you reverse the order to $\vec{B} \times \vec{A}$, your fingers curl from $\vec{B}$ to $\vec{A}$, flipping your thumb in the exact opposite direction!

### Properties of the Vector Product

| Property | Mathematical Statement | Key Takeaway |
| :--- | :--- | :--- |
| **Orthogonal output** | $\vec{A} \times \vec{B} \perp \vec{A}$ and $\vec{A} \times \vec{B} \perp \vec{B}$ | Always perpendicular to the plane of $\vec{A}$ and $\vec{B}$, even if $\vec{A}$ and $\vec{B}$ are not perpendicular |
| **Non-commutative** | $\vec{A} \times \vec{B} = -\vec{B} \times \vec{A}$, so $\vec{A} \times \vec{B} \ne \vec{B} \times \vec{A}$ | Reversing order reverses direction, though magnitudes are equal: $\lvert\vec{A} \times \vec{B}\rvert = \lvert\vec{B} \times \vec{A}\rvert = AB\sin\theta$ |
| **Distributive (order matters)** | $\vec{A} \times (\vec{B} + \vec{C}) = \vec{A} \times \vec{B} + \vec{A} \times \vec{C}$ | Order of vectors in each term must be strictly maintained |
| **Maximum magnitude** | $\lvert\vec{A} \times \vec{B}\rvert_{\max} = AB$ at $\theta = 90^\circ$ | Magnitude is maximum when vectors are orthogonal ($\sin 90^\circ = 1$) |
| **Collinear vectors** | $\lvert\vec{A} \times \vec{B}\rvert_{\min} = 0$ at $\theta = 0^\circ$ or $180^\circ$ | If the cross product of two non-zero vectors vanishes, the vectors are collinear |
| **Self cross product** | $\vec{A} \times \vec{A} = AA\sin 0^\circ \, \hat{n} = \vec{0}$ | Cross product of a vector with itself is always the null vector |

### Unit Vector Cross Products

For any unit vector $\hat{n}$, $\hat{n} \times \hat{n} = \vec{0}$, so:

$$
\hat{i} \times \hat{i} = \hat{j} \times \hat{j} = \hat{k} \times \hat{k} = \vec{0}
$$

Applying the right-hand-thumb rule to the mutually perpendicular unit vectors $\hat{i}$, $\hat{j}$, and $\hat{k}$ gives the **cyclic** relations:

$$
\hat{i} \times \hat{j} = \hat{k}, \qquad \hat{j} \times \hat{k} = \hat{i}, \qquad \hat{k} \times \hat{i} = \hat{j}
$$

Reversing any pair introduces a minus sign ($\hat{j} \times \hat{i} = -\hat{k}$, $\hat{k} \times \hat{j} = -\hat{i}$, $\hat{i} \times \hat{k} = -\hat{j}$).

### Determinant Component Form

For $\vec{A} = A_x\hat{i} + A_y\hat{j} + A_z\hat{k}$ and $\vec{B} = B_x\hat{i} + B_y\hat{j} + B_z\hat{k}$, expanding $\vec{A} \times \vec{B}$ using the unit-vector rules is neatly organized as a $3 \times 3$ determinant:

$$
\vec{A} \times \vec{B} = \begin{vmatrix} \hat{i} & \hat{j} & \hat{k} \\ A_x & A_y & A_z \\ B_x & B_y & B_z \end{vmatrix} = \hat{i}\begin{vmatrix} A_y & A_z \\ B_y & B_z \end{vmatrix} - \hat{j}\begin{vmatrix} A_x & A_z \\ B_x & B_z \end{vmatrix} + \hat{k}\begin{vmatrix} A_x & A_y \\ B_x & B_y \end{vmatrix}
$$

Evaluating each $2 \times 2$ determinant (note the minus sign in front of $\hat{j}$, which flips $A_x B_z - A_z B_x$ to $A_z B_x - A_x B_z$):

$$
\vec{A} \times \vec{B} = \hat{i}(A_y B_z - A_z B_y) + \hat{j}(A_z B_x - A_x B_z) + \hat{k}(A_x B_y - A_y B_x)
$$

### Physics Examples of the Vector Product

Many rotational and circular-motion quantities in physics are defined as cross products:

| Physical Quantity | Formula | Vectors Involved |
| :--- | :--- | :--- |
| **Torque** | $\vec{\tau} = \vec{r} \times \vec{F}$ | Position vector $\vec{r}$ and force $\vec{F}$ |
| **Angular momentum** | $\vec{J} = \vec{r} \times \vec{p}$ | Position vector $\vec{r}$ and linear momentum $\vec{p}$ |
| **Linear velocity** | $\vec{v} = \vec{\omega} \times \vec{r}$ | Angular velocity $\vec{\omega}$ and position vector $\vec{r}$ |
| **Tangential acceleration** | $\vec{a} = \vec{\alpha} \times \vec{r}$ | Angular acceleration $\vec{\alpha}$ and position vector $\vec{r}$ |

---

## Geometrical Meaning, Area Formulae, and Coplanarity

### Geometrical Meaning of $|\vec{A} \times \vec{B}|$

Consider two vectors $\vec{A} = \overrightarrow{OP}$ and $\vec{B} = \overrightarrow{OQ}$ with $\angle POQ = \theta$. Complete the parallelogram $OPRQ$ and drop a perpendicular $QN$ from $Q$ onto $OP$.

![Parallelogram formed by two vectors illustrating the geometric area interpretation of the cross product magnitude](content/jee/mathematics/vector-algebra/assets/cross-product-parallelogram-area.webp)
*Figure: Parallelogram formed by two adjacent vectors whose area equals the magnitude of their cross product.*

In right triangle $ONQ$, the height is $NQ = OQ\sin\theta = B\sin\theta$, while the base is $OP = A$. Therefore:

$$
\lvert\vec{A} \times \vec{B}\rvert = AB\sin\theta = (OP)(OQ\sin\theta) = (OP)(NQ) = \text{Base} \times \text{Height} = \text{Area of parallelogram } OPRQ
$$

Since diagonal $PQ$ divides parallelogram $OPRQ$ into two equal triangles, the area of $\triangle POQ$ is half of this:

$$
\text{Area of } \triangle POQ = \frac{1}{2}\text{Base} \times \text{Height} = \frac{1}{2}(OP)(NQ) = \frac{1}{2}\lvert\vec{A} \times \vec{B}\rvert
$$

### Summary of Area Formulae

| Geometric Figure | Vectors $\vec{A}$ and $\vec{B}$ Represent | Area Formula |
| :--- | :--- | :--- |
| **Triangle** | Two adjacent sides | $\frac{1}{2}\lvert\vec{A} \times \vec{B}\rvert$ |
| **Parallelogram** | Two adjacent sides | $\lvert\vec{A} \times \vec{B}\rvert$ |
| **Parallelogram** | Two diagonals | $\frac{1}{2}\lvert\vec{A} \times \vec{B}\rvert$ |

### Coplanarity Condition for Three Vectors

Three vectors $\vec{A}$, $\vec{B}$, and $\vec{C}$ are **coplanar** (lie in the same plane) if $\vec{A}$ is perpendicular to $\vec{B} \times \vec{C}$ because $\vec{B} \times \vec{C}$ is already perpendicular to the plane of $\vec{B}$ and $\vec{C}$. Using the dot product test for perpendicularity:

$$
\vec{A} \cdot (\vec{B} \times \vec{C}) = \vec{B} \cdot (\vec{A} \times \vec{C}) = \vec{C} \cdot (\vec{A} \times \vec{B}) = 0
$$

---

## Worked Examples: Vector Product and Coplanarity

### Example 4: Direction of a Cross Product Using the Right-Hand-Thumb Rule

Vector $\vec{A}$ points Eastwards and vector $\vec{B}$ points downwards. Find the direction of $\vec{A} \times \vec{B}$.

**Idea / Strategy:** Use the right-hand-thumb rule by pointing the fingers of your right hand along $\vec{A}$ (East) and curling them toward $\vec{B}$ (downwards).

**Step 1:** Place your right hand with fingers pointing Eastwards (along $\vec{A}$) and palm facing downwards (toward $\vec{B}$).

**Step 2:** Curl your fingers downwards toward $\vec{B}$. Your extended thumb points **North**.

Therefore, $\vec{A} \times \vec{B}$ is directed along **North**.

---

### Example 5: Angle When Dot Product Equals Cross Product Magnitude

If $\vec{A} \cdot \vec{B} = \lvert\vec{A} \times \vec{B}\rvert$, find the angle between $\vec{A}$ and $\vec{B}$.

**Idea / Strategy:** Substitute the definitions $\vec{A} \cdot \vec{B} = AB\cos\theta$ and $\lvert\vec{A} \times \vec{B}\rvert = AB\sin\theta$ into the given equation and solve for $\theta$.

**Step 1:** Write both sides using magnitudes and the angle $\theta$:

$$
AB\cos\theta = AB\sin\theta
$$

**Step 2:** Divide both sides by $AB\cos\theta$ (assuming $A, B \ne 0$ and $\cos\theta \ne 0$):

$$
\tan\theta = 1 \implies \theta = 45^\circ
$$

---

### Example 6: Unit Vector Perpendicular to Two Given Vectors

Two vectors $\vec{A}$ and $\vec{B}$ are inclined to each other at an angle $\theta$. Find a unit vector that is perpendicular to both $\vec{A}$ and $\vec{B}$.

**Idea / Strategy:** By definition, $\vec{A} \times \vec{B} = AB\sin\theta\,\hat{n}$ is perpendicular to both $\vec{A}$ and $\vec{B}$. Dividing $\vec{A} \times \vec{B}$ by its magnitude $AB\sin\theta$ gives the unit vector $\hat{n}$ (and its opposite $-\hat{n}$ is also perpendicular to both).

**Step 1:** From the definition of the cross product:

$$
\vec{A} \times \vec{B} = AB\sin\theta \, \hat{n}
$$

**Step 2:** Solve for $\hat{n}$:

$$
\hat{n} = \frac{\vec{A} \times \vec{B}}{AB\sin\theta}
$$

The opposite unit vector is also perpendicular to both $\vec{A}$ and $\vec{B}$:

$$
-\hat{n} = -\frac{\vec{A} \times \vec{B}}{AB\sin\theta} = \frac{\vec{B} \times \vec{A}}{AB\sin\theta}
$$

---

### Example 7: Computing a Cross Product Using the Determinant Method

Find $\vec{A} \times \vec{B}$ if $\vec{A} = \hat{i} - 2\hat{j} + 4\hat{k}$ and $\vec{B} = 2\hat{i} - \hat{j} + 2\hat{k}$.

**Idea / Strategy:** Place the components of $\vec{A}$ and $\vec{B}$ into the $3 \times 3$ cross-product determinant and expand along the first row.

**Step 1:** Set up the determinant:

$$
\vec{A} \times \vec{B} = \begin{vmatrix} \hat{i} & \hat{j} & \hat{k} \\ 1 & -2 & 4 \\ 2 & -1 & 2 \end{vmatrix}
$$

**Step 2:** Expand along the first row, remembering the minus sign on the $\hat{j}$ term:

$$
\vec{A} \times \vec{B} = \hat{i}\big((-2)(2) - (4)(-1)\big) - \hat{j}\big((1)(2) - (4)(2)\big) + \hat{k}\big((1)(-1) - (-2)(2)\big)
$$

**Step 3:** Simplify each component:

$$
\vec{A} \times \vec{B} = \hat{i}(-4 - (-4)) - \hat{j}(2 - 8) + \hat{k}(-1 - (-4)) = 0\hat{i} - (-6)\hat{j} + 3\hat{k} = 6\hat{j} + 3\hat{k}
$$

---

### Example 8: Checking Coplanarity of Three Vectors

Prove that the vectors $\vec{A} = 2\hat{i} - \hat{j} + \hat{k}$, $\vec{B} = \hat{i} - 3\hat{j} - 5\hat{k}$, and $\vec{C} = 3\hat{i} - 4\hat{j} - 4\hat{k}$ are coplanar.

**Idea / Strategy:** Three vectors are coplanar if $\vec{A} \cdot (\vec{B} \times \vec{C}) = 0$. First compute $\vec{B} \times \vec{C}$ using the determinant, then take the dot product with $\vec{A}$.

**Step 1:** Compute $\vec{B} \times \vec{C}$:

$$
\vec{B} \times \vec{C} = \begin{vmatrix} \hat{i} & \hat{j} & \hat{k} \\ 1 & -3 & -5 \\ 3 & -4 & -4 \end{vmatrix} = \hat{i}\big((-3)(-4) - (-5)(-4)\big) - \hat{j}\big((1)(-4) - (-5)(3)\big) + \hat{k}\big((1)(-4) - (-3)(3)\big)
$$

$$
\vec{B} \times \vec{C} = \hat{i}(12 - 20) - \hat{j}(-4 + 15) + \hat{k}(-4 + 9) = -8\hat{i} - 11\hat{j} + 5\hat{k}
$$

**Step 2:** Take the dot product $\vec{A} \cdot (\vec{B} \times \vec{C})$:

$$
\vec{A} \cdot (\vec{B} \times \vec{C}) = (2\hat{i} - \hat{j} + \hat{k}) \cdot (-8\hat{i} - 11\hat{j} + 5\hat{k}) = (2)(-8) + (-1)(-11) + (1)(5) = -16 + 11 + 5 = 0
$$

Since $\vec{A} \cdot (\vec{B} \times \vec{C}) = 0$, the vectors $\vec{A}$, $\vec{B}$, and $\vec{C}$ are coplanar.

---

## Quick Formula Summary

| Quantity | Formula | Meaning / Notes |
| :--- | :--- | :--- |
| **Scalar (dot) product** | $\vec{A} \cdot \vec{B} = AB\cos\theta = A_x B_x + A_y B_y + A_z B_z$ | Scalar; positive if $\theta < 90^\circ$, negative if $90^\circ < \theta \le 180^\circ$, $0$ if $\theta = 90^\circ$ |
| **Angle between vectors** | $\theta = \cos^{-1}\left(\frac{\vec{A} \cdot \vec{B}}{AB}\right)$ | Uses dot product and magnitudes of $\vec{A}$ and $\vec{B}$ |
| **Projection of $\vec{A}$ on $\vec{B}$** | Scalar: $\frac{\vec{A} \cdot \vec{B}}{B} = \vec{A} \cdot \hat{B}$; Vector: $(\vec{A} \cdot \hat{B})\hat{B}$ | Component of $\vec{A}$ along the direction of $\vec{B}$ |
| **Vector (cross) product** | $\vec{A} \times \vec{B} = AB\sin\theta \, \hat{n}$ | Vector perpendicular to $\vec{A}$ and $\vec{B}$ (right-hand-thumb rule); $\vec{A} \times \vec{B} = -\vec{B} \times \vec{A}$ |
| **Cross product (determinant)** | $\hat{i}(A_y B_z - A_z B_y) + \hat{j}(A_z B_x - A_x B_z) + \hat{k}(A_x B_y - A_y B_x)$ | Component expansion of $\vec{A} \times \vec{B}$ |
| **Area of triangle / parallelogram** | Triangle: $\frac{1}{2}\lvert\vec{A} \times \vec{B}\rvert$; Parallelogram (sides): $\lvert\vec{A} \times \vec{B}\rvert$; Parallelogram (diagonals): $\frac{1}{2}\lvert\vec{A} \times \vec{B}\rvert$ | Geometrical meaning of cross product magnitude |
| **Coplanarity condition** | $\vec{A} \cdot (\vec{B} \times \vec{C}) = 0$ | Three vectors lie in the same plane |

---

## Common Mistakes and JEE Traps

| Trap | Wrong Approach | Right Approach |
| :--- | :--- | :--- |
| **Assuming cross product is commutative** | Writing $\vec{A} \times \vec{B} = \vec{B} \times \vec{A}$ or swapping order when distributing | Remember $\vec{A} \times \vec{B} = -\vec{B} \times \vec{A}$; strictly preserve order when distributing $\vec{A} \times (\vec{B} + \vec{C})$ |
| **Forgetting the minus sign on $\hat{j}$ in determinants** | Writing $+\hat{j}(A_x B_z - A_z B_x)$ during $3 \times 3$ determinant expansion | The middle term is $-\hat{j}(A_x B_z - A_z B_x) = +\hat{j}(A_z B_x - A_x B_z)$ |
| **Confusing parallelogram sides vs. diagonals** | Using $\lvert\vec{A} \times \vec{B}\rvert$ when $\vec{A}$ and $\vec{B}$ are the *diagonals* of a parallelogram | Adjacent sides give area $\lvert\vec{A} \times \vec{B}\rvert$; diagonals give area $\frac{1}{2}\lvert\vec{A} \times \vec{B}\rvert$ |
| **Mixing up dot and cross conditions for $0^\circ$ and $90^\circ$** | Thinking $\vec{A} \cdot \vec{B} = 0$ means parallel, or $\vec{A} \times \vec{B} = \vec{0}$ means perpendicular | $\vec{A} \cdot \vec{B} = 0$ means **perpendicular** ($\theta = 90^\circ$); $\vec{A} \times \vec{B} = \vec{0}$ means **collinear** ($\theta = 0^\circ$ or $180^\circ$) |

---

## Quick Check (Try It Yourself)

1. Find the value of $m$ if the vectors $\vec{A} = 2\hat{i} + m\hat{j} + \hat{k}$ and $\vec{B} = 4\hat{i} - 2\hat{j} - 2\hat{k}$ are perpendicular to each other.

<details>
<summary>Show Answer & Explanation</summary>

Since $\vec{A}$ and $\vec{B}$ are perpendicular, their dot product is zero:

$$
\vec{A} \cdot \vec{B} = (2)(4) + (m)(-2) + (1)(-2) = 0
$$

$$
8 - 2m - 2 = 0 \implies 6 - 2m = 0 \implies m = 3
$$

</details>

2. Find the scalar projection of $\vec{A} = 4\hat{i} - 3\hat{j} + \hat{k}$ on $\vec{B} = \hat{i} + 2\hat{j} + 2\hat{k}$.

<details>
<summary>Show Answer & Explanation</summary>

First, find the magnitude of $\vec{B}$:

$$
B = \sqrt{1^2 + 2^2 + 2^2} = \sqrt{1 + 4 + 4} = \sqrt{9} = 3
$$

Next, compute the dot product $\vec{A} \cdot \vec{B}$:

$$
\vec{A} \cdot \vec{B} = (4)(1) + (-3)(2) + (1)(2) = 4 - 6 + 2 = 0
$$

Therefore, the scalar projection is:

$$
\frac{\vec{A} \cdot \vec{B}}{B} = \frac{0}{3} = 0
$$

(This also tells us $\vec{A}$ and $\vec{B}$ are perpendicular.)

</details>

3. Two adjacent sides of a triangle are represented by $\vec{A} = 3\hat{i} + 4\hat{j}$ and $\vec{B} = -5\hat{i} + 7\hat{j}$. Find the area of the triangle.

<details>
<summary>Show Answer & Explanation</summary>

The area of a triangle with adjacent sides $\vec{A}$ and $\vec{B}$ is $\frac{1}{2}\lvert\vec{A} \times \vec{B}\rvert$. Compute the cross product:

$$
\vec{A} \times \vec{B} = \begin{vmatrix} \hat{i} & \hat{j} & \hat{k} \\ 3 & 4 & 0 \\ -5 & 7 & 0 \end{vmatrix} = \hat{k}\big((3)(7) - (4)(-5)\big) = \hat{k}(21 + 20) = 41\hat{k}
$$

The magnitude is $\lvert\vec{A} \times \vec{B}\rvert = 41$, so the area of the triangle is:

$$
\text{Area} = \frac{1}{2}(41) = 20.5 \text{ square units}
$$

</details>

