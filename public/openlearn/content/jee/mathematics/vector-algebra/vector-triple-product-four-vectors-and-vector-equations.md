## Introduction

In physics and 3D geometry, you often need to take a cross product more than once for example, when finding the component of a force perpendicular to an axis, computing centripetal acceleration $\vec{\omega} \times (\vec{\omega} \times \vec{r})$, or finding the line of intersection of two planes. While the scalar triple product $[\vec{a}\ \vec{b}\ \vec{c}]$ gives a single number (the signed volume of a parallelepiped), the **vector triple product** $\vec{a} \times (\vec{b} \times \vec{c})$ produces a new vector with a very specific geometric home.

Even better, once you know how to expand nested cross products into dot products, you unlock a systematic toolkit for **four-vector products** and **solving vector equations** turning messy 3D vector equations into simple scalar algebra.

**Prerequisites:** You should already be comfortable with dot products ($\vec{a} \cdot \vec{b} = |\vec{a}||\vec{b}|\cos\theta$), cross products ($\vec{a} \times \vec{b}$), scalar triple products ($[\vec{a}\ \vec{b}\ \vec{c}] = (\vec{a} \times \vec{b}) \cdot \vec{c}$), and linear independence of non-collinear and non-coplanar vectors.

---

## Vector Triple Product

For any three vectors $\vec{a}$, $\vec{b}$, and $\vec{c}$, the expression $\vec{a} \times (\vec{b} \times \vec{c})$ is a vector called the **vector triple product**.

### Geometrical Interpretation

Think of $\vec{b}$ and $\vec{c}$ as spanning a flat tabletop (a plane):

![Diagram showing the vector triple product lying in the plane of the two inner vectors and perpendicular to the outer vector](assets/vector-triple-product.webp)
*Figure: Geometrical view of the vector triple product: the resulting vector lies in the plane of the two inner vectors and is orthogonal to the outer vector.*

1. The vector $\vec{b} \times \vec{c}$ points straight up (or down), perpendicular to the plane of $\vec{b}$ and $\vec{c}$.
2. Taking the cross product of $\vec{a}$ with $(\vec{b} \times \vec{c})$ produces a vector $\vec{a} \times (\vec{b} \times \vec{c})$ that is perpendicular to both $\vec{a}$ and $(\vec{b} \times \vec{c})$.
3. Since it is perpendicular to the normal $(\vec{b} \times \vec{c})$ of the $\vec{b}$-$\vec{c}$ plane, **$\vec{a} \times (\vec{b} \times \vec{c})$ must lie back inside the plane of $\vec{b}$ and $\vec{c}$**, while being **perpendicular to $\vec{a}$**.

Because any vector in the plane of two non-collinear vectors $\vec{b}$ and $\vec{c}$ can be written as a linear combination $x\vec{b} + y\vec{c}$, we can always express $\vec{a} \times (\vec{b} \times \vec{c})$ in terms of $\vec{b}$ and $\vec{c}$.

### Expansion Formulas and Proof

The two fundamental expansion formulas are:

$$
\vec{a} \times (\vec{b} \times \vec{c}) = (\vec{a} \cdot \vec{c})\vec{b} - (\vec{a} \cdot \vec{b})\vec{c}
$$

$$
(\vec{a} \times \vec{b}) \times \vec{c} = (\vec{a} \cdot \vec{c})\vec{b} - (\vec{b} \cdot \vec{c})\vec{a}
$$

**Memory aid ("BAC-CAB" / "1-3-2 minus 1-2-3"):** Notice that in $\vec{a} \times (\vec{b} \times \vec{c})$, the vector *outside* the parentheses ($\vec{a}$) dots with the *far* vector ($\vec{c}$) to multiply the *near* vector ($\vec{b}$), minus $\vec{a}$ dotting with the *near* vector ($\vec{b}$) to multiply the *far* vector ($\vec{c}$).

**Step-by-step derivation:**

1. Since $\vec{a} \times (\vec{b} \times \vec{c})$ lies in the plane of $\vec{b}$ and $\vec{c}$ (assuming $\vec{b}$ and $\vec{c}$ are non-collinear), we can write:

$$
\vec{a} \times (\vec{b} \times \vec{c}) = x\vec{b} + y\vec{c}
$$

2. Because $\vec{a} \times (\vec{b} \times \vec{c})$ is perpendicular to $\vec{a}$, taking the dot product with $\vec{a}$ gives $0$:

$$
\vec{a} \cdot (x\vec{b} + y\vec{c}) = 0 \implies x(\vec{a} \cdot \vec{b}) + y(\vec{a} \cdot \vec{c}) = 0
$$

3. Hence $\frac{x}{\vec{a} \cdot \vec{c}} = \frac{-y}{\vec{a} \cdot \vec{b}} = \lambda$, so $\vec{a} \times (\vec{b} \times \vec{c}) = \lambda\big((\vec{a} \cdot \vec{c})\vec{b} - (\vec{a} \cdot \vec{b})\vec{c}\big)$.
4. Testing with standard unit vectors $\vec{a} = \hat{i}$, $\vec{b} = \hat{i}$, $\vec{c} = \hat{j}$:
   - Left-hand side: $\hat{i} \times (\hat{i} \times \hat{j}) = \hat{i} \times \hat{k} = -\hat{j}$.
   - Right-hand side: $\lambda\big((\hat{i}\cdot\hat{j})\hat{i} - (\hat{i}\cdot\hat{i})\hat{j}\big) = \lambda(0 - \hat{j}) = -\lambda\hat{j}$.
   - Comparing gives $\lambda = 1$, proving $\vec{a} \times (\vec{b} \times \vec{c}) = (\vec{a} \cdot \vec{c})\vec{b} - (\vec{a} \cdot \vec{b})\vec{c}$.
5. For $(\vec{a} \times \vec{b}) \times \vec{c}$, use anti-commutativity of the cross product:

$$
(\vec{a} \times \vec{b}) \times \vec{c} = -\vec{c} \times (\vec{a} \times \vec{b}) = -\big((\vec{c} \cdot \vec{b})\vec{a} - (\vec{c} \cdot \vec{a})\vec{b}\big) = (\vec{a} \cdot \vec{c})\vec{b} - (\vec{b} \cdot \vec{c})\vec{a}
$$

### Non-Associativity of the Cross Product

Comparing the two formulas immediately shows that the vector triple product is **not associative** in general:

$$
(\vec{a} \times \vec{b}) \times \vec{c} \neq \vec{a} \times (\vec{b} \times \vec{c})
$$

Geometrically, $\vec{a} \times (\vec{b} \times \vec{c})$ lies in the plane of $\vec{b}$ and $\vec{c}$, whereas $(\vec{a} \times \vec{b}) \times \vec{c}$ lies in the plane of $\vec{a}$ and $\vec{b}$. They are equal only in special cases (for instance, when $\vec{a}$ and $\vec{c}$ are collinear, or when $\vec{b}$ is perpendicular to both $\vec{a}$ and $\vec{c}$).

### Example 1: Orthogonality of a Vector Triple Product

If $\vec{a} = \hat{i} + 2\hat{j} + 4\hat{k}$, $\vec{b} = 2\hat{i} - 3\hat{j} + \hat{k}$, and $\vec{c} = \hat{i} + 4\hat{j} - 4\hat{k}$, determine which of the vectors $\vec{a}$, $\vec{b}$, $\vec{c}$, and $\vec{a} + \vec{b} + \vec{c}$ are orthogonal to $\vec{a} \times (\vec{b} \times \vec{c})$.

**Idea / Strategy:** Expand $\vec{a} \times (\vec{b} \times \vec{c})$ using the vector triple product formula, simplify it to a single vector, and then test its dot product with each candidate vector.

1. Compute the dot products $\vec{a} \cdot \vec{c}$ and $\vec{a} \cdot \vec{b}$:

$$
\vec{a} \cdot \vec{c} = (1)(1) + (2)(4) + (4)(-4) = 1 + 8 - 16 = -7
$$

$$
\vec{a} \cdot \vec{b} = (1)(2) + (2)(-3) + (4)(1) = 2 - 6 + 4 = 0
$$

2. Substitute into $\vec{a} \times (\vec{b} \times \vec{c}) = (\vec{a} \cdot \vec{c})\vec{b} - (\vec{a} \cdot \vec{b})\vec{c}$:

$$
\vec{a} \times (\vec{b} \times \vec{c}) = -7\vec{b} - (0)\vec{c} = -7\vec{b}
$$

3. Check orthogonality (dot product $= 0$):
   - With $\vec{a}$: $(-7\vec{b}) \cdot \vec{a} = -7(\vec{a} \cdot \vec{b}) = 0$, so it is **orthogonal to $\vec{a}$**.
   - With $\vec{b}$: $(-7\vec{b}) \cdot \vec{b} = -7|\vec{b}|^2 \neq 0$, so not orthogonal to $\vec{b}$.
   - With $\vec{c}$: $\vec{b} \cdot \vec{c} = (2)(1) + (-3)(4) + (1)(-4) = -14 \neq 0$, so not orthogonal to $\vec{c}$.
   - With $\vec{a} + \vec{b} + \vec{c} = 4\hat{i} + 3\hat{j} + \hat{k}$:

$$
\vec{b} \cdot (\vec{a} + \vec{b} + \vec{c}) = (2)(4) + (-3)(3) + (1)(1) = 8 - 9 + 1 = 0
$$

Thus, $\vec{a} \times (\vec{b} \times \vec{c})$ is orthogonal to both **$\vec{a}$** and **$\vec{a} + \vec{b} + \vec{c}$**.

### Example 2: Finding a Unit Vector Using Coplanarity and Orthogonality

If $\vec{a} = \hat{i} + \hat{j} - \hat{k}$, $\vec{b} = \hat{i} - \hat{j} + \hat{k}$, and $\vec{c}$ is a unit vector such that $\vec{c} \cdot \vec{a} = 0$ and $[\vec{c}\ \vec{a}\ \vec{b}] = 0$, find a unit vector $\vec{d}$ perpendicular to both $\vec{a}$ and $\vec{c}$.

**Idea / Strategy:** The conditions $\vec{c} \cdot \vec{a} = 0$ and $[\vec{c}\ \vec{a}\ \vec{b}] = 0$ mean $\vec{c}$ lies in the plane of $\vec{a}$ and $\vec{b}$ and is perpendicular to $\vec{a}$ which is the exact geometric definition of $\vec{a} \times (\vec{a} \times \vec{b})$.

1. Since $\vec{c}$ is along $\vec{a} \times (\vec{a} \times \vec{b})$, compute:

$$
\vec{a} \times (\vec{a} \times \vec{b}) = (\vec{a} \cdot \vec{b})\vec{a} - (\vec{a} \cdot \vec{a})\vec{b}
$$

2. Evaluate the dot products:

$$
\vec{a} \cdot \vec{b} = (1)(1) + (1)(-1) + (-1)(1) = -1, \qquad \vec{a} \cdot \vec{a} = 1^2 + 1^2 + (-1)^2 = 3
$$

3. Substitute back:

$$
\vec{a} \times (\vec{a} \times \vec{b}) = (-1)(\hat{i} + \hat{j} - \hat{k}) - 3(\hat{i} - \hat{j} + \hat{k}) = -4\hat{i} + 2\hat{j} - 2\hat{k} = 2(-2\hat{i} + \hat{j} - \hat{k})
$$

4. Normalize to get the unit vector $\vec{c}$:

$$
\vec{c} = \frac{-2\hat{i} + \hat{j} - \hat{k}}{\sqrt{(-2)^2 + 1^2 + (-1)^2}} = \frac{-2\hat{i} + \hat{j} - \hat{k}}{\sqrt{6}}
$$

5. A unit vector $\vec{d}$ perpendicular to both $\vec{a}$ and $\vec{c}$ is $\pm\frac{\vec{a} \times \vec{c}}{|\vec{a} \times \vec{c}|}$. Compute $\vec{a} \times (-2\hat{i} + \hat{j} - \hat{k})$:

$$
\begin{vmatrix} \hat{i} & \hat{j} & \hat{k} \\ 1 & 1 & -1 \\ -2 & 1 & -1 \end{vmatrix} = \hat{i}(-1 + 1) - \hat{j}(-1 - 2) + \hat{k}(1 + 2) = 3(\hat{j} + \hat{k})
$$

6. Normalize $\vec{d}$:

$$
\vec{d} = \frac{\hat{j} + \hat{k}}{\sqrt{2}}
$$

### Example 3: Angles from a Vector Triple Product Equation

If $\vec{a}, \vec{b}, \vec{c}$ are unit vectors such that $\vec{b}$ is not parallel to $\vec{c}$ and $\vec{a} \times (2\vec{b} \times \vec{c}) = \vec{b}$, find the angles that $\vec{a}$ makes with $\vec{b}$ and $\vec{c}$ respectively.

**Idea / Strategy:** Expand the vector triple product and compare coefficients of the two non-parallel (linearly independent) vectors $\vec{b}$ and $\vec{c}$.

1. Expand the left-hand side:

$$
\vec{a} \times (2\vec{b} \times \vec{c}) = 2\big((\vec{a} \cdot \vec{c})\vec{b} - (\vec{a} \cdot \vec{b})\vec{c}\big) = \vec{b}
$$

2. Rearrange all terms to one side:

$$
\big(2(\vec{a} \cdot \vec{c}) - 1\big)\vec{b} - 2(\vec{a} \cdot \vec{b})\vec{c} = \vec{0}
$$

3. Since $\vec{b}$ and $\vec{c}$ are non-parallel (linearly independent), both scalar coefficients must be zero:

$$
2(\vec{a} \cdot \vec{c}) - 1 = 0 \implies \vec{a} \cdot \vec{c} = \frac{1}{2}, \qquad \vec{a} \cdot \vec{b} = 0
$$

4. Since $|\vec{a}| = |\vec{b}| = |\vec{c}| = 1$:
   - $\cos\theta_{ab} = \vec{a} \cdot \vec{b} = 0 \implies \theta_{ab} = \frac{\pi}{2}$
   - $\cos\theta_{ac} = \vec{a} \cdot \vec{c} = \frac{1}{2} \implies \theta_{ac} = \frac{\pi}{3}$

The angles that $\vec{a}$ makes with $\vec{b}$ and $\vec{c}$ are **$\frac{\pi}{2}$** and **$\frac{\pi}{3}$** respectively.

### Example 4: Nested Cross Product Repeated 2018 Times

If $\vec{a}$ and $\vec{b}$ are two non-collinear vectors with $\vec{a} \cdot \vec{b} \neq 0$, and

$$
\underbrace{\vec{a} \times (\vec{a} \times (\vec{a} \times \cdots \times (\vec{a} \times}_{2018\text{ times}} (\vec{a} \times \vec{b}))\cdots)) = \lambda(\vec{a} \times \vec{b})
$$

find $\lambda$.

**Idea / Strategy:** Compute the first few nested cross products to spot the repeating pattern every two cross products with $\vec{a}$.

1. Start from $\vec{a} \times \vec{b}$. Apply $\vec{a} \times (\cdot)$ once, then twice:

$$
\vec{a} \times (\vec{a} \times \vec{b}) = (\vec{a} \cdot \vec{b})\vec{a} - (\vec{a} \cdot \vec{a})\vec{b} = (\vec{a} \cdot \vec{b})\vec{a} - |\vec{a}|^2\vec{b}
$$

$$
\vec{a} \times \big(\vec{a} \times (\vec{a} \times \vec{b})\big) = (\vec{a} \cdot \vec{b})(\vec{a} \times \vec{a}) - |\vec{a}|^2(\vec{a} \times \vec{b}) = -|\vec{a}|^2(\vec{a} \times \vec{b})
$$

2. Notice that **every two** additional cross products with $\vec{a}$ multiply $(\vec{a} \times \vec{b})$ by $-|\vec{a}|^2$:
   - After 2 additional cross products: $-|\vec{a}|^2(\vec{a} \times \vec{b})$
   - After 4 additional cross products: $(-|\vec{a}|^2)^2(\vec{a} \times \vec{b}) = |\vec{a}|^4(\vec{a} \times \vec{b})$
3. Here, $2018$ additional cross products with $\vec{a}$ are applied, which is $\frac{2018}{2} = 1009$ pairs:

$$
\big(-|\vec{a}|^2\big)^{1009}(\vec{a} \times \vec{b}) = -|\vec{a}|^{2018}(\vec{a} \times \vec{b})
$$

Therefore, **$\lambda = -|\vec{a}|^{2018}$**.

---

## Product of Four Vectors

Just as three vectors can form a scalar or vector triple product, four vectors can be combined into a **scalar product of four vectors** or a **vector product of four vectors**.

### Scalar Product of Four Vectors

The scalar product of $(\vec{a} \times \vec{b})$ and $(\vec{c} \times \vec{d})$ is given by:

$$
(\vec{a} \times \vec{b}) \cdot (\vec{c} \times \vec{d}) = (\vec{a} \cdot \vec{c})(\vec{b} \cdot \vec{d}) - (\vec{a} \cdot \vec{d})(\vec{b} \cdot \vec{c}) = \begin{vmatrix} \vec{a} \cdot \vec{c} & \vec{a} \cdot \vec{d} \\ \vec{b} \cdot \vec{c} & \vec{b} \cdot \vec{d} \end{vmatrix}
$$

**Step-by-step derivation:**

1. Let $\vec{u} = \vec{c} \times \vec{d}$. Using the cyclic property of the scalar triple product $(\vec{a} \times \vec{b}) \cdot \vec{u} = \vec{a} \cdot (\vec{b} \times \vec{u})$:

$$
(\vec{a} \times \vec{b}) \cdot (\vec{c} \times \vec{d}) = \vec{a} \cdot \big(\vec{b} \times (\vec{c} \times \vec{d})\big)
$$

2. Expand $\vec{b} \times (\vec{c} \times \vec{d}) = (\vec{b} \cdot \vec{d})\vec{c} - (\vec{b} \cdot \vec{c})\vec{d}$:

$$
\vec{a} \cdot \big((\vec{b} \cdot \vec{d})\vec{c} - (\vec{b} \cdot \vec{c})\vec{d}\big) = (\vec{a} \cdot \vec{c})(\vec{b} \cdot \vec{d}) - (\vec{a} \cdot \vec{d})(\vec{b} \cdot \vec{c})
$$

3. This matches the $2 \times 2$ determinant $\begin{vmatrix} \vec{a} \cdot \vec{c} & \vec{a} \cdot \vec{d} \\ \vec{b} \cdot \vec{c} & \vec{b} \cdot \vec{d} \end{vmatrix}$. (Setting $\vec{c} = \vec{a}$ and $\vec{d} = \vec{b}$ recovers Lagrange's identity $|\vec{a} \times \vec{b}|^2 = |\vec{a}|^2|\vec{b}|^2 - (\vec{a} \cdot \vec{b})^2$.)

### Vector Product of Four Vectors

Consider the vector $\vec{V} = (\vec{a} \times \vec{b}) \times (\vec{c} \times \vec{d})$.

![Two intersecting planes in 3D space meeting along a straight line](content/jee/mathematics/determinants/assets/intersecting-planes.webp)
*Figure: The vector product of four vectors $(\vec{a} \times \vec{b}) \times (\vec{c} \times \vec{d})$ is parallel to the line of intersection of the two planes.*

**Geometrical interpretation:**

- Since $\vec{V}$ is perpendicular to $\vec{a} \times \vec{b}$ (the normal to the plane of $\vec{a}$ and $\vec{b}$), $\vec{V}$ is **coplanar with $\vec{a}$ and $\vec{b}$**.
- Since $\vec{V}$ is also perpendicular to $\vec{c} \times \vec{d}$ (the normal to the plane of $\vec{c}$ and $\vec{d}$), $\vec{V}$ is **coplanar with $\vec{c}$ and $\vec{d}$**.
- Being parallel to both planes simultaneously means $\vec{V}$ is **parallel to the line of intersection** of the plane containing $\vec{a}, \vec{b}$ and the plane containing $\vec{c}, \vec{d}$.

**Expressing a fourth vector as a linear combination of three non-coplanar vectors:**

1. Let $\vec{u} = \vec{a} \times \vec{b}$. Expanding $\vec{V} = \vec{u} \times (\vec{c} \times \vec{d})$ gives:

$$
\vec{V} = (\vec{u} \cdot \vec{d})\vec{c} - (\vec{u} \cdot \vec{c})\vec{d} = [\vec{a}\ \vec{b}\ \vec{d}]\vec{c} - [\vec{a}\ \vec{b}\ \vec{c}]\vec{d}
$$

2. Now let $\vec{v} = \vec{c} \times \vec{d}$. Expanding $\vec{V} = (\vec{a} \times \vec{b}) \times \vec{v}$ gives:

$$
\vec{V} = (\vec{a} \cdot \vec{v})\vec{b} - (\vec{b} \cdot \vec{v})\vec{a} = [\vec{a}\ \vec{c}\ \vec{d}]\vec{b} - [\vec{b}\ \vec{c}\ \vec{d}]\vec{a}
$$

3. Equating the two expressions for $\vec{V}$ yields:

$$
[\vec{a}\ \vec{b}\ \vec{d}]\vec{c} - [\vec{a}\ \vec{b}\ \vec{c}]\vec{d} = [\vec{a}\ \vec{c}\ \vec{d}]\vec{b} - [\vec{b}\ \vec{c}\ \vec{d}]\vec{a}
$$

This proves that if there are 4 vectors, no 3 of which are coplanar (so $[\vec{a}\ \vec{b}\ \vec{c}] \neq 0$), then **any one of them can be expressed as a linear combination of the other three**.

### Example 5: Solving a Cyclic Vector Triple Product Equation

If $\hat{i} \times [(\vec{a} - \hat{j}) \times \hat{i}] + \hat{j} \times [(\vec{a} - \hat{k}) \times \hat{j}] + \hat{k} \times [(\vec{a} - \hat{i}) \times \hat{k}] = \vec{0}$, find the vector $\vec{a}$.

**Idea / Strategy:** Expand each vector triple product using $\vec{p} \times (\vec{q} \times \vec{p}) = |\vec{p}|^2\vec{q} - (\vec{p}\cdot\vec{q})\vec{p}$, then sum the three terms and use $\vec{a} = (\vec{a}\cdot\hat{i})\hat{i} + (\vec{a}\cdot\hat{j})\hat{j} + (\vec{a}\cdot\hat{k})\hat{k}$.

1. Expand the first term:

$$
\hat{i} \times [(\vec{a} - \hat{j}) \times \hat{i}] = (\hat{i} \cdot \hat{i})(\vec{a} - \hat{j}) - \big(\hat{i} \cdot (\vec{a} - \hat{j})\big)\hat{i} = \vec{a} - \hat{j} - (\hat{i} \cdot \vec{a})\hat{i}
$$

2. By cyclic symmetry, the second and third terms are:

$$
\hat{j} \times [(\vec{a} - \hat{k}) \times \hat{j}] = \vec{a} - \hat{k} - (\hat{j} \cdot \vec{a})\hat{j}
$$

$$
\hat{k} \times [(\vec{a} - \hat{i}) \times \hat{k}] = \vec{a} - \hat{i} - (\hat{k} \cdot \vec{a})\hat{k}
$$

3. Add all three terms and set equal to $\vec{0}$:

$$
3\vec{a} - (\hat{i} + \hat{j} + \hat{k}) - \big((\hat{i} \cdot \vec{a})\hat{i} + (\hat{j} \cdot \vec{a})\hat{j} + (\hat{k} \cdot \vec{a})\hat{k}\big) = \vec{0}
$$

4. Since $(\hat{i} \cdot \vec{a})\hat{i} + (\hat{j} \cdot \vec{a})\hat{j} + (\hat{k} \cdot \vec{a})\hat{k} = \vec{a}$:

$$
3\vec{a} - (\hat{i} + \hat{j} + \hat{k}) - \vec{a} = \vec{0} \implies 2\vec{a} = \hat{i} + \hat{j} + \hat{k} \implies \vec{a} = \frac{1}{2}(\hat{i} + \hat{j} + \hat{k})
$$

### Example 6: Proving $(\vec{a} \times \vec{b}) \cdot (\vec{a} \times \vec{c}) = |\vec{a}|^2(\vec{b} \cdot \vec{c})$

If $\vec{b}$ and $\vec{c}$ are two non-collinear vectors such that $\vec{a} \parallel (\vec{b} \times \vec{c})$, prove that $(\vec{a} \times \vec{b}) \cdot (\vec{a} \times \vec{c}) = |\vec{a}|^2(\vec{b} \cdot \vec{c})$.

**Idea / Strategy:** Use the geometric meaning of $\vec{a} \parallel (\vec{b} \times \vec{c})$ to find $\vec{a} \cdot \vec{b}$ and $\vec{a} \cdot \vec{c}$, then apply the scalar product of four vectors determinant.

1. Since $\vec{a} \parallel (\vec{b} \times \vec{c})$, $\vec{a}$ is perpendicular to both $\vec{b}$ and $\vec{c}$:

$$
\vec{a} \cdot \vec{b} = 0 \qquad \text{and} \qquad \vec{a} \cdot \vec{c} = 0
$$

2. Apply the four-vector scalar product formula:

$$
(\vec{a} \times \vec{b}) \cdot (\vec{a} \times \vec{c}) = \begin{vmatrix} \vec{a} \cdot \vec{a} & \vec{a} \cdot \vec{c} \\ \vec{b} \cdot \vec{a} & \vec{b} \cdot \vec{c} \end{vmatrix} = \begin{vmatrix} |\vec{a}|^2 & 0 \\ 0 & \vec{b} \cdot \vec{c} \end{vmatrix}
$$

3. Evaluate the $2 \times 2$ determinant:

$$
(\vec{a} \times \vec{b}) \cdot (\vec{a} \times \vec{c}) = |\vec{a}|^2(\vec{b} \cdot \vec{c}) - 0 = |\vec{a}|^2(\vec{b} \cdot \vec{c})
$$

---

## General Strategies for Solving Vector Equations

There is no single mechanical formula for every vector equation, but three reliable strategies handle almost all JEE problems:

1. **Take a dot product** with a known vector (such as $\vec{a}$, $\vec{b}$, or $\vec{a} \times \vec{b}$) to eliminate cross-product terms (since $\vec{p} \cdot (\vec{p} \times \vec{q}) = 0$) and solve for unknown scalar parameters.
2. **Take a cross product** with a known vector most commonly $\vec{A} \times (\vec{A} \times \vec{x}) = (\vec{A} \cdot \vec{x})\vec{A} - |\vec{A}|^2\vec{x}$ to isolate the unknown vector $\vec{x}$.
3. **Express the unknown vector as a linear combination** of three non-coplanar vectors (for example $\vec{r} = x\vec{a} + y\vec{b} + z(\vec{a} \times \vec{b})$ when $\vec{a}$ and $\vec{b}$ are non-collinear), or use $(\vec{a} - \vec{d}) \times \vec{b} = \vec{0} \implies \vec{a} - \vec{d} = \lambda\vec{b}$.

### Example 7: Solving $\vec{x} \times \vec{a} = \vec{c} \times \vec{d}$ with a Secondary Condition

Let there exist a vector $\vec{x}$ satisfying the conditions $\vec{x} \times \vec{a} = \vec{c} \times \vec{d}$ and $\vec{x} + 2\vec{d} = \vec{v} \times \vec{d}$ (where $\vec{d} \cdot \vec{a} \neq 0$). Find $\vec{x}$ in terms of $\vec{a}, \vec{c}$, and $\vec{d}$.

**Idea / Strategy:** Cross the first equation with $\vec{d}$ to bring out $(\vec{d} \cdot \vec{a})\vec{x}$, and dot the second equation with $\vec{d}$ to eliminate $\vec{v} \times \vec{d}$ and find $\vec{d} \cdot \vec{x}$.

1. Take the cross product of $\vec{x} \times \vec{a} = \vec{c} \times \vec{d}$ with $\vec{d}$ on the left:

$$
\vec{d} \times (\vec{x} \times \vec{a}) = \vec{d} \times (\vec{c} \times \vec{d})
$$

$$
(\vec{d} \cdot \vec{a})\vec{x} - (\vec{d} \cdot \vec{x})\vec{a} = \vec{d} \times (\vec{c} \times \vec{d})
$$

2. Take the dot product of $\vec{x} + 2\vec{d} = \vec{v} \times \vec{d}$ with $\vec{d}$:

$$
\vec{d} \cdot \vec{x} + 2(\vec{d} \cdot \vec{d}) = \vec{d} \cdot (\vec{v} \times \vec{d}) = 0
$$

$$
\vec{d} \cdot \vec{x} = -2|\vec{d}|^2
$$

3. Substitute $\vec{d} \cdot \vec{x} = -2|\vec{d}|^2$ into step 1:

$$
(\vec{d} \cdot \vec{a})\vec{x} + 2|\vec{d}|^2\vec{a} = \vec{d} \times (\vec{c} \times \vec{d})
$$

4. Divide by $\vec{d} \cdot \vec{a}$ (valid since $\vec{d} \cdot \vec{a} \neq 0$):

$$
\vec{x} = \frac{\vec{d} \times (\vec{c} \times \vec{d}) - 2|\vec{d}|^2\vec{a}}{\vec{d} \cdot \vec{a}}
$$

### Example 8: Solving the Classic System $\vec{A} \cdot \vec{x} = c$ and $\vec{A} \times \vec{x} = \vec{B}$

Find the vector $\vec{x}$ satisfying the relations $\vec{A} \cdot \vec{x} = c$ and $\vec{A} \times \vec{x} = \vec{B}$ (where $\vec{A} \neq \vec{0}$ and $\vec{A} \cdot \vec{B} = 0$).

**Idea / Strategy:** Take the cross product of $\vec{A} \times \vec{x} = \vec{B}$ with $\vec{A}$ on the left so that the vector triple product exposes $\vec{A} \cdot \vec{x}$ and $|\vec{A}|^2\vec{x}$.

1. Take the cross product with $\vec{A}$:

$$
\vec{A} \times (\vec{A} \times \vec{x}) = \vec{A} \times \vec{B}
$$

2. Expand the left-hand side:

$$
(\vec{A} \cdot \vec{x})\vec{A} - (\vec{A} \cdot \vec{A})\vec{x} = \vec{A} \times \vec{B}
$$

3. Substitute $\vec{A} \cdot \vec{x} = c$ and $\vec{A} \cdot \vec{A} = |\vec{A}|^2$:

$$
c\vec{A} - |\vec{A}|^2\vec{x} = \vec{A} \times \vec{B} \implies \vec{x} = \frac{c\vec{A} - (\vec{A} \times \vec{B})}{|\vec{A}|^2}
$$

### Example 9: Solving $\vec{r} = \vec{a} + \lambda\vec{b}$ with $\vec{r} \times \vec{c} = \vec{d}$

Find the value of $\vec{r}$ (if it exists) where $\vec{r} = \vec{a} + \lambda\vec{b}$ and $\vec{r} \times \vec{c} = \vec{d}$ (given $\vec{b} \cdot \vec{d} \neq 0$).

**Idea / Strategy:** Since $\vec{r} \times \vec{c} = \vec{d}$, the vector $\vec{d}$ is perpendicular to $\vec{r}$, so $\vec{r} \cdot \vec{d} = 0$. Dot the line equation with $\vec{d}$ to solve for $\lambda$.

1. Take the dot product of $\vec{r} = \vec{a} + \lambda\vec{b}$ with $\vec{d}$:

$$
\vec{r} \cdot \vec{d} = \vec{a} \cdot \vec{d} + \lambda(\vec{b} \cdot \vec{d})
$$

2. Since $\vec{r} \times \vec{c} = \vec{d}$, we have $\vec{r} \perp \vec{d}$, which means $\vec{r} \cdot \vec{d} = 0$:

$$
0 = \vec{a} \cdot \vec{d} + \lambda(\vec{b} \cdot \vec{d}) \implies \lambda = -\frac{\vec{a} \cdot \vec{d}}{\vec{b} \cdot \vec{d}}
$$

3. Substitute $\lambda$ back into $\vec{r} = \vec{a} + \lambda\vec{b}$:

$$
\vec{r} = \vec{a} - \left(\frac{\vec{a} \cdot \vec{d}}{\vec{b} \cdot \vec{d}}\right)\vec{b}
$$

### Example 10: Solving $\vec{a} \times \vec{b} = \vec{d} \times \vec{b}$ with $\vec{d} \cdot \vec{c} = 8$

If $\vec{a} = 2\hat{i} + 3\hat{j} + \hat{k}$, $\vec{b} = \hat{i} - \hat{j} + \hat{k}$, $\vec{c} = \hat{i} + \hat{j} + \hat{k}$, and $\vec{d}$ satisfies $\vec{a} \times \vec{b} = \vec{d} \times \vec{b}$ and $\vec{d} \cdot \vec{c} = 8$, find the value of $\vec{d} \cdot \vec{b}$.

**Idea / Strategy:** Rewrite $\vec{a} \times \vec{b} = \vec{d} \times \vec{b}$ as $(\vec{a} - \vec{d}) \times \vec{b} = \vec{0}$ to express $\vec{d}$ in terms of $\vec{a}$ and a scalar multiple of $\vec{b}$, then use $\vec{d} \cdot \vec{c} = 8$ to find the scalar.

1. From $(\vec{a} - \vec{d}) \times \vec{b} = \vec{0}$ (and $\vec{b} \neq \vec{0}$), $\vec{a} - \vec{d}$ is collinear with $\vec{b}$:

$$
\vec{a} - \vec{d} = \lambda\vec{b} \implies \vec{a} = \vec{d} + \lambda\vec{b}
$$

2. Take the dot product with $\vec{c}$:

$$
\vec{a} \cdot \vec{c} = \vec{d} \cdot \vec{c} + \lambda(\vec{b} \cdot \vec{c})
$$

3. Compute the dot products: $\vec{a} \cdot \vec{c} = 2 + 3 + 1 = 6$, $\vec{b} \cdot \vec{c} = 1 - 1 + 1 = 1$, and $\vec{d} \cdot \vec{c} = 8$:

$$
6 = 8 + \lambda(1) \implies \lambda = -2
$$

4. Find $\vec{d}$ and then $\vec{d} \cdot \vec{b}$:

$$
\vec{d} = \vec{a} - \lambda\vec{b} = \vec{a} + 2\vec{b} = (2\hat{i} + 3\hat{j} + \hat{k}) + 2(\hat{i} - \hat{j} + \hat{k}) = 4\hat{i} + \hat{j} + 3\hat{k}
$$

$$
\vec{d} \cdot \vec{b} = (4)(1) + (1)(-1) + (3)(1) = 4 - 1 + 3 = 6
$$

### Example 11: Vector Triple Product Equation with Linear Independence

Let $\vec{b}$ and $\vec{c}$ be non-collinear vectors satisfying $\vec{a} \times (\vec{b} \times \vec{c}) + (\vec{a} \cdot \vec{b})\vec{b} = (4 - 2x - \sin y)\vec{b} + (x^2 - 1)\vec{c}$ and $(\vec{c} \cdot \vec{c})\vec{a} = \vec{c}$. Find $x$.

**Idea / Strategy:** Expand $\vec{a} \times (\vec{b} \times \vec{c})$, equate coefficients of the non-collinear vectors $\vec{b}$ and $\vec{c}$, and use $(\vec{c} \cdot \vec{c})\vec{a} = \vec{c}$ to find $\vec{a} \cdot \vec{c}$.

1. Expand the left-hand side:

$$
(\vec{a} \cdot \vec{c})\vec{b} - (\vec{a} \cdot \vec{b})\vec{c} + (\vec{a} \cdot \vec{b})\vec{b} = (4 - 2x - \sin y)\vec{b} + (x^2 - 1)\vec{c}
$$

2. Since $\vec{b}$ and $\vec{c}$ are non-collinear (linearly independent), equate their coefficients:

$$
\vec{a} \cdot \vec{c} + \vec{a} \cdot \vec{b} = 4 - 2x - \sin y \qquad \text{and} \qquad -\vec{a} \cdot \vec{b} = x^2 - 1 \implies \vec{a} \cdot \vec{b} = 1 - x^2
$$

3. From $(\vec{c} \cdot \vec{c})\vec{a} = \vec{c}$, dot both sides with $\vec{c}$ (noting $|\vec{c}|^2 \neq 0$):

$$
|\vec{c}|^2(\vec{a} \cdot \vec{c}) = \vec{c} \cdot \vec{c} = |\vec{c}|^2 \implies \vec{a} \cdot \vec{c} = 1
$$

4. Substitute $\vec{a} \cdot \vec{c} = 1$ and $\vec{a} \cdot \vec{b} = 1 - x^2$ into the first coefficient equation:

$$
1 + (1 - x^2) = 4 - 2x - \sin y \implies x^2 - 2x + 1 = \sin y - 1
$$

5. Notice that $(x - 1)^2 \geq 0$ while $\sin y - 1 \leq 0$ for all real $y$. The only way they can be equal is if both sides equal $0$:

$$
(x - 1)^2 = 0 \implies x = 1 \qquad (\text{with } \sin y = 1 \implies y = \frac{\pi}{2})
$$

### Example 12: JEE Advanced Style   Vector Equations and Triple Products

Solve each of the following three problems:

- **(P)** If $\vec{A} = \hat{i} - 3\hat{j} + 4\hat{k}$, $\vec{B} = 6\hat{i} + 4\hat{j} - 8\hat{k}$, $\vec{C} = 5\hat{i} + 2\hat{j} + 5\hat{k}$, and a vector $\vec{r}$ satisfies $\vec{r} \times \vec{B} = \vec{C} \times \vec{B}$ and $\vec{r} \cdot \vec{A} = 0$, find $\frac{|\vec{B}|}{|\vec{r} - \vec{C}|}$.
- **(Q)** If $\vec{a}$ and $\vec{b}$ are two orthogonal vectors of equal magnitude such that $|3\vec{a} + 4\vec{b}| + |4\vec{a} - 3\vec{b}| = 20$, find $|(\vec{a} \times \vec{b}) \times \vec{a}|$.
- **(R)** If $\vec{a}$ and $\vec{b}$ are non-zero, non-collinear vectors, find the value of $\alpha$ for which $\vec{v}_1 = (\alpha - 2)\vec{a} + \vec{b}$ and $\vec{v}_2 = (2\alpha + 3)\vec{a} - 3\vec{b}$ are collinear.

**Idea / Strategy:** For (P), cross with $\vec{A}$ to use $\vec{A} \cdot \vec{r} = 0$. For (Q), compute magnitudes using $\vec{a} \cdot \vec{b} = 0$ and expand the triple product. For (R), set $\vec{v}_1 = k\vec{v}_2$ and compare coefficients.

**Part (P):**

1. Cross $\vec{r} \times \vec{B} = \vec{C} \times \vec{B}$ with $\vec{A}$ on the left:

$$
\vec{A} \times (\vec{r} \times \vec{B}) = \vec{A} \times (\vec{C} \times \vec{B})
$$

$$
(\vec{A} \cdot \vec{B})\vec{r} - (\vec{A} \cdot \vec{r})\vec{B} = (\vec{A} \cdot \vec{B})\vec{C} - (\vec{A} \cdot \vec{C})\vec{B}
$$

2. Evaluate the dot products: $\vec{A} \cdot \vec{B} = 6 - 12 - 32 = -38$, $\vec{A} \cdot \vec{r} = 0$, and $\vec{A} \cdot \vec{C} = 5 - 6 + 20 = 19$:

$$
-38\vec{r} - 0 = -38\vec{C} - 19\vec{B} \implies -38(\vec{r} - \vec{C}) = -19\vec{B} \implies \vec{r} - \vec{C} = \frac{1}{2}\vec{B}
$$

3. Taking magnitudes gives $\frac{|\vec{B}|}{|\vec{r} - \vec{C}|} = 2$.

**Part (Q):**

1. Let $|\vec{a}| = |\vec{b}| = \lambda$. Since $\vec{a} \cdot \vec{b} = 0$:

$$
|3\vec{a} + 4\vec{b}| = \sqrt{9|\vec{a}|^2 + 16|\vec{b}|^2} = 5\lambda, \qquad |4\vec{a} - 3\vec{b}| = \sqrt{16|\vec{a}|^2 + 9|\vec{b}|^2} = 5\lambda
$$

2. From $5\lambda + 5\lambda = 20$, we get $\lambda = 2$ (so $|\vec{a}| = |\vec{b}| = 2$).
3. Expand $(\vec{a} \times \vec{b}) \times \vec{a} = (\vec{a} \cdot \vec{a})\vec{b} - (\vec{b} \cdot \vec{a})\vec{a} = |\vec{a}|^2\vec{b} - 0 = 4\vec{b}$.
4. Taking the magnitude gives $|(\vec{a} \times \vec{b}) \times \vec{a}| = 4|\vec{b}| = 4(2) = 8$.

**Part (R):**

1. For $\vec{v}_1$ and $\vec{v}_2$ to be collinear, there exists a scalar $k$ such that $\vec{v}_1 = k\vec{v}_2$:

$$
(\alpha - 2)\vec{a} + \vec{b} = k(2\alpha + 3)\vec{a} - 3k\vec{b}
$$

2. Since $\vec{a}$ and $\vec{b}$ are non-collinear, equate coefficients:

$$
1 = -3k \implies k = -\frac{1}{3}, \qquad \alpha - 2 = k(2\alpha + 3) = -\frac{1}{3}(2\alpha + 3)
$$

3. Multiply by $3$: $3\alpha - 6 = -2\alpha - 3 \implies 5\alpha = 3 \implies \alpha = \frac{3}{5}$.

---

## Quick Formula Summary

| Concept | Formula | Condition / Domain |
| :--- | :--- | :--- |
| Vector triple product (left) | $\vec{a} \times (\vec{b} \times \vec{c}) = (\vec{a} \cdot \vec{c})\vec{b} - (\vec{a} \cdot \vec{b})\vec{c}$ | Lies in plane of $\vec{b}, \vec{c}$ and $\perp \vec{a}$ |
| Vector triple product (right) | $(\vec{a} \times \vec{b}) \times \vec{c} = (\vec{a} \cdot \vec{c})\vec{b} - (\vec{b} \cdot \vec{c})\vec{a}$ | Lies in plane of $\vec{a}, \vec{b}$ and $\perp \vec{c}$ |
| Non-associativity | $(\vec{a} \times \vec{b}) \times \vec{c} \neq \vec{a} \times (\vec{b} \times \vec{c})$ | True in general |
| Scalar product of 4 vectors | $(\vec{a} \times \vec{b}) \cdot (\vec{c} \times \vec{d}) = (\vec{a} \cdot \vec{c})(\vec{b} \cdot \vec{d}) - (\vec{a} \cdot \vec{d})(\vec{b} \cdot \vec{c})$ | Equals $\begin{vmatrix} \vec{a}\cdot\vec{c} & \vec{a}\cdot\vec{d} \\ \vec{b}\cdot\vec{c} & \vec{b}\cdot\vec{d} \end{vmatrix}$ |
| Vector product of 4 vectors | $(\vec{a} \times \vec{b}) \times (\vec{c} \times \vec{d}) = [\vec{a}\ \vec{b}\ \vec{d}]\vec{c} - [\vec{a}\ \vec{b}\ \vec{c}]\vec{d}$ | Parallel to intersection of planes $(\vec{a},\vec{b})$ and $(\vec{c},\vec{d})$ |
| Linear combination of 4 vectors | $[\vec{a}\ \vec{b}\ \vec{d}]\vec{c} - [\vec{a}\ \vec{b}\ \vec{c}]\vec{d} = [\vec{a}\ \vec{c}\ \vec{d}]\vec{b} - [\vec{b}\ \vec{c}\ \vec{d}]\vec{a}$ | Expresses 4th vector when $[\vec{a}\ \vec{b}\ \vec{c}] \neq 0$ |
| Solving $\vec{A} \cdot \vec{x} = c$, $\vec{A} \times \vec{x} = \vec{B}$ | $\vec{x} = \frac{c\vec{A} - (\vec{A} \times \vec{B})}{|\vec{A}|^2}$ | $\vec{A} \neq \vec{0}$ and $\vec{A} \cdot \vec{B} = 0$ |

---

## Common Mistakes and JEE Traps

1. **Treating cross product as associative:**
   - **Wrong:** Assuming $\vec{a} \times (\vec{b} \times \vec{c}) = (\vec{a} \times \vec{b}) \times \vec{c}$.
   - **Right:** Always respect parentheses! $\vec{a} \times (\vec{b} \times \vec{c})$ is a linear combination of $\vec{b}$ and $\vec{c}$, while $(\vec{a} \times \vec{b}) \times \vec{c}$ is a linear combination of $\vec{a}$ and $\vec{b}$.
2. **Swapping the two terms in the BAC-CAB rule:**
   - **Wrong:** Writing $\vec{a} \times (\vec{b} \times \vec{c}) = (\vec{a} \cdot \vec{b})\vec{c} - (\vec{a} \cdot \vec{c})\vec{b}$ (which has the opposite sign).
   - **Right:** The *middle* vector $\vec{b}$ always gets the positive sign: $(\vec{a} \cdot \vec{c})\vec{b} - (\vec{a} \cdot \vec{b})\vec{c}$.
3. **Forgetting the arbitrary parallel component when solving $\vec{x} \times \vec{b} = \vec{a} \times \vec{b}$:**
   - **Wrong:** Cancelling $\times \vec{b}$ on both sides to conclude $\vec{x} = \vec{a}$.
   - **Right:** $(\vec{x} - \vec{a}) \times \vec{b} = \vec{0}$ only implies $\vec{x} = \vec{a} + \lambda\vec{b}$ for some scalar $\lambda \in \mathbb{R}$. You need a second condition (like $\vec{x} \cdot \vec{c} = k$) to pin down $\lambda$.

---

## Quick Check (Try It Yourself)

1. Simplify $\hat{i} \times (\vec{a} \times \hat{i}) + \hat{j} \times (\vec{a} \times \hat{j}) + \hat{k} \times (\vec{a} \times \hat{k})$ for any vector $\vec{a}$.

<details>
<summary>Show Answer & Explanation</summary>

Expand each term using $\vec{p} \times (\vec{a} \times \vec{p}) = |\vec{p}|^2\vec{a} - (\vec{p} \cdot \vec{a})\vec{p}$:

$$
\hat{i} \times (\vec{a} \times \hat{i}) = \vec{a} - (\hat{i} \cdot \vec{a})\hat{i}
$$

Summing over $\hat{i}, \hat{j}, \hat{k}$ gives:

$$
3\vec{a} - \big((\hat{i} \cdot \vec{a})\hat{i} + (\hat{j} \cdot \vec{a})\hat{j} + (\hat{k} \cdot \vec{a})\hat{k}\big) = 3\vec{a} - \vec{a} = 2\vec{a}
$$

</details>

2. If $\vec{a}$ and $\vec{b}$ are unit vectors inclined at $60^\circ$, find the value of $(\vec{a} \times \vec{b}) \cdot (\vec{a} \times \vec{b})$.

<details>
<summary>Show Answer & Explanation</summary>

Using the scalar product of four vectors with $\vec{c} = \vec{a}$ and $\vec{d} = \vec{b}$:

$$
(\vec{a} \times \vec{b}) \cdot (\vec{a} \times \vec{b}) = (\vec{a} \cdot \vec{a})(\vec{b} \cdot \vec{b}) - (\vec{a} \cdot \vec{b})^2 = (1)(1) - (\cos 60^\circ)^2 = 1 - \frac{1}{4} = \frac{3}{4}
$$

</details>

3. Find $\vec{x}$ if $\vec{x} \cdot \vec{a} = 0$, $\vec{x} \times \vec{a} = \vec{b}$, and $|\vec{a}| = 2$.

<details>
<summary>Show Answer & Explanation</summary>

Take the cross product of $\vec{x} \times \vec{a} = \vec{b}$ with $\vec{a}$ on the right (or $-\vec{a} \times \vec{x} = \vec{b}$ with $\vec{a}$ on the left):

$$
\vec{a} \times (\vec{a} \times \vec{x}) = \vec{a} \times (-\vec{b}) \implies (\vec{a} \cdot \vec{x})\vec{a} - |\vec{a}|^2\vec{x} = \vec{b} \times \vec{a}
$$

Since $\vec{a} \cdot \vec{x} = 0$ and $|\vec{a}|^2 = 4$:

$$
-4\vec{x} = \vec{b} \times \vec{a} \implies \vec{x} = \frac{\vec{a} \times \vec{b}}{4}
$$

</details>

