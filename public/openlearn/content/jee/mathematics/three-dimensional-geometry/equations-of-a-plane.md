# Equations of a Plane

## Introduction

In two-dimensional geometry, a straight line is completely described by a first-degree linear equation in $x$ and $y$. When we step into three-dimensional space, that same role of the simplest "flat" object is played by a **plane**. Whether you are finding the reflection of a point in 3D space, checking if four points are coplanar, or determining where a line pierces a flat surface, almost every problem in JEE 3D Geometry starts with writing down or interpreting the equation of a plane.

![Three-dimensional rectangular Cartesian coordinate system with x, y, and z axes](assets/coordinate-system-xyz.webp)
*Figure: Three-dimensional rectangular Cartesian coordinate system showing the mutually perpendicular x, y, and z axes.*

Think of a plane as an infinitely thin, perfectly flat sheet of glass extending endlessly in all directions. Because it is completely flat, if you pick any two points on the glass and stretch a tight string between them, the entire string lies flat against the glass.

Before diving in, make sure you are comfortable with:
- Rectangular Cartesian coordinates $(x, y, z)$ in 3D space
- Position vectors, dot products ($\vec{a} \cdot \vec{b}$), and cross products ($\vec{a} \times \vec{b}$)
- Direction ratios ($a, b, c$) and direction cosines ($\ell, m, n$) of a line

---

## Definition and General Equation of a Plane

A **plane** is a surface such that a line segment joining any two points on the surface lies wholly on it.

Algebraically, the equation of every plane is of the **first degree** in $x$, $y$, and $z$:

$$
ax + by + cz + d = 0
$$

where $a, b, c, d$ are constants, and $a, b, c$ are **not all zero simultaneously**. Here, $a, b, c$ are the **direction ratios of a normal** (a line perpendicular) to the plane.

---

## One-Point Normal Form

![Diagram showing a plane defined by a point on the plane and a normal vector](assets/plane-normal-form.webp)
*Figure: A plane determined by a fixed point on the plane and a normal vector perpendicular to the plane.*

### Intuition and Formula

How do you lock a flat sheet of glass into one exact position in 3D space? You need just two pieces of information:
1. **One anchor point** $A$ that the plane must pass through (so it cannot slide around).
2. **One perpendicular direction** $\vec{n}$ (the **normal vector**) that the plane must stay perpendicular to (so it cannot tilt).

Once both are fixed, only one unique plane can pass through $A$ while remaining perpendicular to $\vec{n}$.

**Vector Form:**
Let $\vec{a}$ be the position vector of a fixed point $A$ on the plane, $\vec{r}$ be the position vector of any general point $P$ on the plane, and $\vec{n}$ be a non-zero vector normal (perpendicular) to the plane.

**Derivation:**
Since both $A$ and $P$ lie on the plane, the vector $\overrightarrow{AP} = \vec{r} - \vec{a}$ lies wholly in the plane. Because $\vec{n}$ is perpendicular to the plane, it is perpendicular to every vector in the plane, including $\overrightarrow{AP}$. Therefore, their dot product must be zero:

$$
(\vec{r} - \vec{a}) \cdot \vec{n} = 0
$$

Expanding the dot product gives:

$$
\vec{r} \cdot \vec{n} - \vec{a} \cdot \vec{n} = 0 \implies \vec{r} \cdot \vec{n} = d
$$

where $d = \vec{a} \cdot \vec{n}$ is a constant.

**Cartesian Form:**
Let $A(x_1, y_1, z_1)$ be the given point on the plane, $P(x, y, z)$ be any point on the plane, and $\vec{n} = a\hat{i} + b\hat{j} + c\hat{k}$ be the normal vector (so the direction ratios of the normal are $a, b, c$). Then:

$$
\vec{r} - \vec{a} = (x - x_1)\hat{i} + (y - y_1)\hat{j} + (z - z_1)\hat{k}
$$

Taking the dot product with $\vec{n} = a\hat{i} + b\hat{j} + c\hat{k}$ and setting it to zero yields:

$$
a(x - x_1) + b(y - y_1) + c(z - z_1) = 0
$$

Notice that expanding this gives $ax + by + cz - (ax_1 + by_1 + cz_1) = 0$, which matches the general first-degree equation $ax + by + cz + d = 0$.

### Example 1: Finding the Plane Passing Through a Point and Parallel to a Given Plane

Find the equation of the plane passing through the point $(1, 4, -2)$ and parallel to the plane $-2x + y - 3z = 7$.

**Idea / Strategy:** Parallel planes share the same normal vector, so they have the same coefficients of $x, y, z$ and differ only in the constant term.

**Step 1:** Write the family of planes parallel to $-2x + y - 3z = 7$:

$$
-2x + y - 3z + k = 0
$$

**Step 2:** Since the plane passes through $(1, 4, -2)$, substitute $x = 1, y = 4, z = -2$ to find $k$:

$$
(-2)(1) + 4 - 3(-2) + k = 0
$$

$$
-2 + 4 + 6 + k = 0 \implies 8 + k = 0 \implies k = -8
$$

**Step 3:** Substitute $k = -8$ back into the equation:

$$
-2x + y - 3z - 8 = 0 \quad \text{or} \quad 2x - y + 3z + 8 = 0
$$

### Example 2: Plane Passing Through a Point and Perpendicular to Two Given Planes

Find the equation of the plane passing through the point $(-1, 3, 2)$ and perpendicular to each of the planes $x + 2y + 3z = 5$ and $3x + 3y + z = 0$.

**Idea / Strategy:** Start with the one-point normal form using unknown direction ratios $(A, B, C)$ for the normal. Since the required plane is perpendicular to both given planes, its normal must be perpendicular to the normals of both planes, giving two linear equations in $A, B, C$ that we solve by cross-multiplication.

**Step 1:** Write the equation of the plane passing through $(-1, 3, 2)$ with normal direction ratios $(A, B, C)$ (not all zero):

$$
A(x + 1) + B(y - 3) + C(z - 2) = 0 \quad \dots(1)
$$

**Step 2:** Use the perpendicularity condition ($a_1a_2 + b_1b_2 + c_1c_2 = 0$) with each given plane:
- Perpendicular to $x + 2y + 3z = 5$ (normal direction ratios $1, 2, 3$):

$$
A + 2B + 3C = 0 \quad \dots(2)
$$

- Perpendicular to $3x + 3y + z = 0$ (normal direction ratios $3, 3, 1$):

$$
3A + 3B + C = 0 \quad \dots(3)
$$

**Step 3:** Solve $(2)$ and $(3)$ by cross-multiplication:

$$
\frac{A}{(2)(1) - (3)(3)} = \frac{B}{(3)(3) - (1)(1)} = \frac{C}{(1)(3) - (2)(3)}
$$

$$
\frac{A}{2 - 9} = \frac{B}{9 - 1} = \frac{C}{3 - 6}
$$

$$
\frac{A}{-7} = \frac{B}{8} = \frac{C}{-3} = K \quad (K \neq 0)
$$

So $A = -7K$, $B = 8K$, and $C = -3K$.

**Step 4:** Substitute $A, B, C$ into $(1)$ and divide by $-K$:

$$
-7K(x + 1) + 8K(y - 3) - 3K(z - 2) = 0
$$

$$
7(x + 1) - 8(y - 3) + 3(z - 2) = 0
$$

$$
7x + 7 - 8y + 24 + 3z - 6 = 0
$$

$$
7x - 8y + 3z + 25 = 0
$$

**Verification:** Plugging in $(-1, 3, 2)$ gives $7(-1) - 8(3) + 3(2) + 25 = -7 - 24 + 6 + 25 = 0$.

---

## Planes Parallel to the Coordinate Planes

### Intuition and Formulas

The three mutually perpendicular coordinate planes divide 3D space. On any of these coordinate planes, one coordinate is permanently locked to $0$:
- On the **$yz$-plane**, every point has $x = 0$.
- On the **$zx$-plane**, every point has $y = 0$.
- On the **$xy$-plane**, every point has $z = 0$.

If you shift one of these coordinate planes parallel to itself by a distance $c$ ($c \geq 0$), every point on the shifted plane stays at a constant signed distance from the coordinate plane:

| Plane | Equation | Parallel Plane at Distance $c$ |
| :--- | :--- | :--- |
| $yz$-plane | $x = 0$ | $x = c$ or $x = -c$ |
| $zx$-plane | $y = 0$ | $y = c$ or $y = -c$ |
| $xy$-plane | $z = 0$ | $z = c$ or $z = -c$ |

### Example 3: Plane Parallel to the $xy$-Plane with Given $z$-Intercept

Find the equation of the plane which is parallel to the $xy$-plane and cuts an intercept of length $3$ from the $z$-axis.

**Idea / Strategy:** A plane parallel to the $xy$-plane has a normal parallel to the $z$-axis, so its equation has the form $z = k$.

**Step 1:** Write the general equation of a plane parallel to the $xy$-plane:

$$
z = k
$$

**Step 2:** Since it cuts an intercept of length $3$ from the positive $z$-axis (passing through $(0, 0, 3)$), substitute $z = 3$:

$$
k = 3 \implies z = 3
$$

*(Note: If the intercept were on the negative $z$-axis at distance $3$, the equation would be $z = -3$.)*

---

## Planes Parallel to the Coordinate Axes

### Intuition and Formulas

When is a plane $ax + by + cz + d = 0$ parallel to the $x$-axis?
A line parallel to the $x$-axis has direction ratios $(1, 0, 0)$. For the plane to be parallel to the $x$-axis, its normal $(a, b, c)$ must be perpendicular to $(1, 0, 0)$:

$$
a(1) + b(0) + c(0) = 0 \implies a = 0
$$

So the $x$-term disappears completely! By the exact same logic:
- **Plane parallel to $x$-axis** ($a = 0$): $by + cz + d = 0$
- **Plane parallel to $y$-axis** ($b = 0$): $ax + cz + d = 0$
- **Plane parallel to $z$-axis** ($c = 0$): $ax + by + d = 0$

A quick memory rule: **if a plane is parallel to an axis, that variable is missing from its equation.**

### Example 4: Plane Parallel to the $y$-Axis with Given $x$ and $z$ Intercepts

Find the equation of the plane which is parallel to the $y$-axis and cuts off intercepts of length $2$ and $3$ from the $x$-axis and $z$-axis, respectively.

**Idea / Strategy:** Since the plane is parallel to the $y$-axis, the $y$-term is absent, so the equation has the form $ax + cz + 1 = 0$ (assuming it does not pass through the origin). Alternatively, use the intercept form directly with no $y$-term.

**Method 1 (Missing Variable Form):**
Let the plane parallel to the $y$-axis be:

$$
ax + bz + 1 = 0
$$

Since it cuts off intercepts $2$ on the $x$-axis and $3$ on the $z$-axis, it passes through $(2, 0, 0)$ and $(0, 0, 3)$:
- Putting $(2, 0, 0)$: $2a + 1 = 0 \implies a = -\frac{1}{2}$
- Putting $(0, 0, 3)$: $3b + 1 = 0 \implies b = -\frac{1}{3}$

Substituting $a$ and $b$ back:

$$
-\frac{1}{2}x - \frac{1}{3}z + 1 = 0 \implies 3x + 2z = 6
$$

**Method 2 (Direct Intercept Form):**
Since the plane is parallel to the $y$-axis, it does not meet the $y$-axis, so only the $x$ and $z$ intercepts appear:

$$
\frac{x}{2} + \frac{z}{3} = 1 \implies 3x + 2z = 6
$$

---

## Intercept Form of a Plane

### Intuition and Formula

Suppose a plane slices across all three coordinate axes at non-zero points: $A(a, 0, 0)$ on the $x$-axis, $B(0, b, 0)$ on the $y$-axis, and $C(0, 0, c)$ on the $z$-axis. Here, $a, b, c$ ($a, b, c \neq 0$) are called the **$x$-, $y$-, and $z$-intercepts** of the plane.

**Derivation:**
Start with the general equation of a plane (assuming $d \neq 0$, since it does not pass through the origin):

$$
Ax + By + Cz + D = 0 \implies Ax + By + Cz = -D
$$

Divide both sides by $-D$:

$$
\frac{x}{-D/A} + \frac{y}{-D/B} + \frac{z}{-D/C} = 1
$$

Since the plane passes through $A(a, 0, 0)$, substituting gives $\frac{a}{-D/A} = 1 \implies a = -\frac{D}{A}$. Similarly, $b = -\frac{D}{B}$ and $c = -\frac{D}{C}$. Thus, the **intercept form** of the plane is:

$$
\frac{x}{a} + \frac{y}{b} + \frac{z}{c} = 1
$$

### Example 5: Locus / Equation Using the Centroid of Intercept Triangle

A plane meets the coordinate axes in $A, B, C$ such that the centroid of $\triangle ABC$ is the point $(p, q, r)$. Show that the equation of the plane is $\frac{x}{p} + \frac{y}{q} + \frac{z}{r} = 3$.

**Idea / Strategy:** Write the plane in intercept form so the coordinates of $A, B, C$ are immediately $(a, 0, 0)$, $(0, b, 0)$, and $(0, 0, c)$, then equate the centroid of $\triangle ABC$ to $(p, q, r)$.

**Step 1:** Let the equation of the plane be:

$$
\frac{x}{a} + \frac{y}{b} + \frac{z}{c} = 1 \quad \dots(1)
$$

*(Domain check: Since the plane meets all three axes to form a triangle $ABC$ with centroid $(p, q, r)$, $a, b, c \neq 0$ and $p, q, r \neq 0$.)*

**Step 2:** The coordinates of the intersection points with the axes are $A(a, 0, 0)$, $B(0, b, 0)$, and $C(0, 0, c)$.

**Step 3:** The centroid of $\triangle ABC$ is:

$$
\left(\frac{a + 0 + 0}{3}, \frac{0 + b + 0}{3}, \frac{0 + 0 + c}{3}\right) = \left(\frac{a}{3}, \frac{b}{3}, \frac{c}{3}\right)
$$

Equating this to $(p, q, r)$:

$$
\frac{a}{3} = p \implies a = 3p, \qquad \frac{b}{3} = q \implies b = 3q, \qquad \frac{c}{3} = r \implies c = 3r
$$

**Step 4:** Substitute $a = 3p$, $b = 3q$, $c = 3r$ into $(1)$:

$$
\frac{x}{3p} + \frac{y}{3q} + \frac{z}{3r} = 1
$$

Multiply both sides by $3$:

$$
\frac{x}{p} + \frac{y}{q} + \frac{z}{r} = 3
$$

### Example 6: Perpendicular Distance from Origin Given Intercepts

If a plane cuts off intercepts $-6, 3, 4$ from the coordinate axes, find the length of the perpendicular from the origin to the plane.

**Idea / Strategy:** Write the plane in intercept form, clear the fractions to get $Ax + By + Cz + D = 0$, and compute the perpendicular distance from $(0, 0, 0)$ using $\frac{|D|}{\sqrt{A^2 + B^2 + C^2}}$.

**Step 1:** Write the equation of the plane in intercept form with $a = -6$, $b = 3$, $c = 4$:

$$
\frac{x}{-6} + \frac{y}{3} + \frac{z}{4} = 1
$$

**Step 2:** Multiply through by $12$ (the LCM of $6, 3, 4$) to clear denominators:

$$
-2x + 4y + 3z = 12 \implies -2x + 4y + 3z - 12 = 0
$$

**Step 3:** Find the perpendicular distance from the origin $(0, 0, 0)$:

$$
p = \frac{|-2(0) + 4(0) + 3(0) - 12|}{\sqrt{(-2)^2 + 4^2 + 3^2}} = \frac{12}{\sqrt{4 + 16 + 9}} = \frac{12}{\sqrt{29}}
$$

---

## Normal Form of a Plane

![Diagram illustrating the Hesse normal form of a plane with unit normal vector and distance from origin](assets/plane-hesse-normal-form.webp)
*Figure: Normal form of a plane using the unit normal vector from the origin and the perpendicular distance to the plane.*

### Intuition and Formulas

Suppose you drop a perpendicular from the origin $O(0, 0, 0)$ onto a plane, meeting it at foot $N$. If you know two things:
1. The **length** $d$ (or $p$) of this perpendicular from the origin ($d \geq 0$).
2. The **unit normal vector** $\hat{n}$ pointing from the origin toward the plane (with direction cosines $\ell, m, n$).

Then for any point $P$ on the plane with position vector $\vec{r}$, the projection of $\vec{r}$ onto $\hat{n}$ must equal the perpendicular distance $d$!

**Vector Form:**

$$
\vec{r} \cdot \hat{n} = d
$$

where $\hat{n}$ is a **unit vector** normal to the plane from the origin and $d$ is the perpendicular distance of the plane from the origin.

**Cartesian Form:**
If the length of the perpendicular from the origin to the plane is $p$ ($p \geq 0$) and the direction cosines of this perpendicular are $(\ell, m, n)$ (so $\hat{n} = \ell\hat{i} + m\hat{j} + n\hat{k}$ with $\ell^2 + m^2 + n^2 = 1$), then substituting $\vec{r} = x\hat{i} + y\hat{j} + z\hat{k}$ gives:

$$
\ell x + my + nz = p
$$

**How to convert $ax + by + cz + d = 0$ to Normal Form:**
1. Move the constant to the right-hand side and make it positive: if $d > 0$, write $-ax - by - cz = d$.
2. Divide the entire equation by $\sqrt{a^2 + b^2 + c^2}$. The coefficients of $x, y, z$ become $(\ell, m, n)$, and the right-hand side becomes $p$.

### Example 7: Plane Through a Point $P$ at Right Angles to $OP$

If $P$ be the point $(2, 6, 3)$, find the equation of the plane through $P$ at right angles to $OP$, where $O$ is the origin.

**Idea / Strategy:** Because $OP$ is perpendicular to the plane and $P$ lies on the plane, $OP$ is the perpendicular from the origin to the plane! Thus $p = OP$ and the direction cosines of the normal are the direction cosines of $OP$.

**Step 1:** Calculate the distance $OP$ from the origin $O(0, 0, 0)$ to $P(2, 6, 3)$:

$$
OP = \sqrt{(2 - 0)^2 + (6 - 0)^2 + (3 - 0)^2} = \sqrt{4 + 36 + 9} = \sqrt{49} = 7
$$

**Step 2:** Find the direction ratios and direction cosines of $OP$:
- Direction ratios of $OP$: $2 - 0, 6 - 0, 3 - 0$, i.e., $(2, 6, 3)$.
- Direction cosines of $OP$:

$$
\ell = \frac{2}{7}, \qquad m = \frac{6}{7}, \qquad n = \frac{3}{7}
$$

**Step 3:** Apply the normal form $\ell x + my + nz = p$ with $p = OP = 7$:

$$
\frac{2}{7}x + \frac{6}{7}y + \frac{3}{7}z = 7
$$

Multiply both sides by $7$:

$$
2x + 6y + 3z = 49
$$

**Verification:** Check that $P(2, 6, 3)$ satisfies the equation: $2(2) + 6(6) + 3(3) = 4 + 36 + 9 = 49$.

---

## Equation of a Plane Through Three Non-Collinear Points

### Intuition and Formulas

Just as two distinct points determine a unique straight line, **three non-collinear points** $A, B, C$ determine a unique plane (think of a three-legged stool it never wobbles!).

**Vector Form:**
Let $A, B, C$ be three non-collinear points with position vectors $\vec{a}, \vec{b}, \vec{c}$, and let $P(\vec{r})$ be any point on the plane.

**Derivation:**
Since $P, A, B, C$ all lie on the same plane, the three vectors $\overrightarrow{AP} = \vec{r} - \vec{a}$, $\overrightarrow{AB} = \vec{b} - \vec{a}$, and $\overrightarrow{AC} = \vec{c} - \vec{a}$ are coplanar. Therefore, their scalar triple product is zero:

$$
[\vec{r} - \vec{a} \quad \vec{b} - \vec{a} \quad \vec{c} - \vec{a}] = 0
$$

Expanding $(\vec{r} - \vec{a}) \cdot ((\vec{b} - \vec{a}) \times (\vec{c} - \vec{a})) = 0$:

$$
(\vec{r} - \vec{a}) \cdot (\vec{b} \times \vec{c} - \vec{b} \times \vec{a} - \vec{a} \times \vec{c} + \vec{a} \times \vec{a}) = 0
$$

Since $\vec{a} \times \vec{a} = \vec{0}$, $-\vec{b} \times \vec{a} = \vec{a} \times \vec{b}$, and $-\vec{a} \times \vec{c} = \vec{c} \times \vec{a}$, this becomes:

$$
(\vec{r} - \vec{a}) \cdot (\vec{a} \times \vec{b} + \vec{b} \times \vec{c} + \vec{c} \times \vec{a}) = 0
$$

Using $\vec{a} \cdot (\vec{a} \times \vec{b}) = 0$ and $\vec{a} \cdot (\vec{c} \times \vec{a}) = 0$, we obtain:

$$
[\vec{r}\ \vec{a}\ \vec{b}] + [\vec{r}\ \vec{b}\ \vec{c}] + [\vec{r}\ \vec{c}\ \vec{a}] = [\vec{a}\ \vec{b}\ \vec{c}]
$$

**Cartesian Form:**
If the three non-collinear points are $(x_1, y_1, z_1)$, $(x_2, y_2, z_2)$, and $(x_3, y_3, z_3)$, the coplanarity condition $[\vec{r} - \vec{a} \quad \vec{b} - \vec{a} \quad \vec{c} - \vec{a}] = 0$ becomes the determinant equation:

$$
\begin{vmatrix} x - x_1 & y - y_1 & z - z_1 \\ x_2 - x_1 & y_2 - y_1 & z_2 - z_1 \\ x_3 - x_1 & y_3 - y_1 & z_3 - z_1 \end{vmatrix} = 0
$$

*(Edge case: If the three points are collinear, the second and third rows of the determinant become proportional, so the determinant vanishes identically for all $(x, y, z)$ and does not define a unique plane.)*

### Example 8: Plane Through Three Given Points

Find the equation of the plane through the points $A(2, 2, -1)$, $B(3, 4, 2)$, and $C(7, 0, 6)$.

**Idea / Strategy:** We can either use the one-point form through $A$ and plug in $B$ and $C$ to solve for the normal direction ratios $(a, b, c)$, or expand the $3 \times 3$ determinant directly. Both methods are shown below.

**Method 1 (One-Point Form + Cross-Multiplication):**
**Step 1:** The general equation of a plane passing through $A(2, 2, -1)$ is:

$$
a(x - 2) + b(y - 2) + c(z + 1) = 0 \quad \dots(1)
$$

**Step 2:** Since it passes through $B(3, 4, 2)$ and $C(7, 0, 6)$:
- Substituting $B(3, 4, 2)$:

$$
a(3 - 2) + b(4 - 2) + c(2 + 1) = 0 \implies a + 2b + 3c = 0 \quad \dots(2)
$$

- Substituting $C(7, 0, 6)$:

$$
a(7 - 2) + b(0 - 2) + c(6 + 1) = 0 \implies 5a - 2b + 7c = 0 \quad \dots(3)
$$

**Step 3:** Solve $(2)$ and $(3)$ by cross-multiplication:

$$
\frac{a}{(2)(7) - (3)(-2)} = \frac{b}{(3)(5) - (1)(7)} = \frac{c}{(1)(-2) - (2)(5)}
$$

$$
\frac{a}{14 + 6} = \frac{b}{15 - 7} = \frac{c}{-2 - 10}
$$

$$
\frac{a}{20} = \frac{b}{8} = \frac{c}{-12} \implies \frac{a}{5} = \frac{b}{2} = \frac{c}{-3} = \lambda \quad (\lambda \neq 0)
$$

Thus $a = 5\lambda$, $b = 2\lambda$, and $c = -3\lambda$.

**Step 4:** Substitute into $(1)$ and divide by $\lambda$:

$$
5\lambda(x - 2) + 2\lambda(y - 2) - 3\lambda(z + 1) = 0
$$

$$
5(x - 2) + 2(y - 2) - 3(z + 1) = 0
$$

$$
5x - 10 + 2y - 4 - 3z - 3 = 0 \implies 5x + 2y - 3z = 17
$$

**Method 2 (Determinant Form):**

$$
\begin{vmatrix} x - 2 & y - 2 & z + 1 \\ 3 - 2 & 4 - 2 & 2 - (-1) \\ 7 - 2 & 0 - 2 & 6 - (-1) \end{vmatrix} = \begin{vmatrix} x - 2 & y - 2 & z + 1 \\ 1 & 2 & 3 \\ 5 & -2 & 7 \end{vmatrix} = 0
$$

Expanding along the first row:

$$
(x - 2)(14 + 6) - (y - 2)(7 - 15) + (z + 1)(-2 - 10) = 0
$$

$$
20(x - 2) + 8(y - 2) - 12(z + 1) = 0
$$

Dividing by $4$:

$$
5(x - 2) + 2(y - 2) - 3(z + 1) = 0 \implies 5x + 2y - 3z = 17
$$

---

## Quick Formula Summary

| Concept | Formula | Condition / Domain |
| :--- | :--- | :--- |
| General Equation | $ax + by + cz + d = 0$ | $a, b, c$ not all zero |
| One-Point Normal (Vector) | $(\vec{r} - \vec{a}) \cdot \vec{n} = 0$ or $\vec{r} \cdot \vec{n} = d$ | $\vec{n} \neq \vec{0}$, $d = \vec{a} \cdot \vec{n}$ |
| One-Point Normal (Cartesian) | $a(x - x_1) + b(y - y_1) + c(z - z_1) = 0$ | $(a, b, c) \neq (0, 0, 0)$ |
| Coordinate Planes | $x = 0$ ($yz$), $y = 0$ ($zx$), $z = 0$ ($xy$) | Parallel at distance $c$: $x = \pm c$, $y = \pm c$, $z = \pm c$ |
| Parallel to Axes | $by + cz + d = 0$ ($x$-axis), $ax + cz + d = 0$ ($y$-axis), $ax + by + d = 0$ ($z$-axis) | Corresponding coefficient is $0$ |
| Intercept Form | $\frac{x}{a} + \frac{y}{b} + \frac{z}{c} = 1$ | $a, b, c \neq 0$ |
| Normal Form (Vector) | $\vec{r} \cdot \hat{n} = d$ | $\hat{n}$ is a unit vector, $d \geq 0$ |
| Normal Form (Cartesian) | $\ell x + my + nz = p$ | $\ell^2 + m^2 + n^2 = 1$, $p \geq 0$ |
| Three-Point Form (Vector) | $[\vec{r}\ \vec{a}\ \vec{b}] + [\vec{r}\ \vec{b}\ \vec{c}] + [\vec{r}\ \vec{c}\ \vec{a}] = [\vec{a}\ \vec{b}\ \vec{c}]$ | $A, B, C$ non-collinear |
| Three-Point Form (Cartesian) | $\begin{vmatrix} x - x_1 & y - y_1 & z - z_1 \\ x_2 - x_1 & y_2 - y_1 & z_2 - z_1 \\ x_3 - x_1 & y_3 - y_1 & z_3 - z_1 \end{vmatrix} = 0$ | Points $(x_1,y_1,z_1), (x_2,y_2,z_2), (x_3,y_3,z_3)$ non-collinear |

---

## Common Mistakes and JEE Traps

1. **Confusing $\vec{r} \cdot \vec{n} = d$ with $\vec{r} \cdot \hat{n} = d$:**
   - **Wrong:** Reading $d = 12$ in $2x - 4y - 3z = 12$ as the perpendicular distance from the origin.
   - **Right:** The right-hand side is the perpendicular distance from the origin **only** when the normal is a **unit vector** ($\ell^2 + m^2 + n^2 = 1$). Here you must divide by $\sqrt{2^2 + (-4)^2 + (-3)^2} = \sqrt{29}$ to get $p = \frac{12}{\sqrt{29}}$.

2. **Negative right-hand side in Normal Form:**
   - **Wrong:** Writing $-\frac{1}{3}x + \frac{2}{3}y + \frac{2}{3}z = -5$ and saying the distance from the origin is $-5$.
   - **Right:** Distance $p$ is always non-negative ($p \geq 0$). Multiply by $-1$ first so the right-hand side is $+5$; the unit normal from the origin is then $\left(\frac{1}{3}, -\frac{2}{3}, -\frac{2}{3}\right)$.

3. **Mixing up "parallel to a coordinate plane" with "parallel to a coordinate axis":**
   - **Wrong:** Writing $y = c$ for a plane parallel to the $y$-axis.
   - **Right:** $y = c$ is parallel to the **$zx$-plane** (perpendicular to the $y$-axis). A plane parallel to the $y$-axis has no $y$-term, so its equation is $ax + cz + d = 0$.

4. **Using Intercept Form when the plane passes through the origin:**
   - **Wrong:** Trying to write $\frac{x}{a} + \frac{y}{b} + \frac{z}{c} = 1$ for a plane passing through $(0, 0, 0)$.
   - **Right:** A plane through the origin has $a = b = c = 0$, so intercept form does not exist; use $ax + by + cz = 0$ instead.

---

## Quick Check (Try It Yourself)

1. Find the equation of the plane passing through $(1, -2, 3)$ and having normal vector $2\hat{i} - 3\hat{j} + 4\hat{k}$.

<details>
<summary>Show Answer & Explanation</summary>

Using the one-point normal form $a(x - x_1) + b(y - y_1) + c(z - z_1) = 0$ with $(x_1, y_1, z_1) = (1, -2, 3)$ and $(a, b, c) = (2, -3, 4)$:

$$2(x - 1) - 3(y + 2) + 4(z - 3) = 0$$

$$2x - 2 - 3y - 6 + 4z - 12 = 0$$

$$2x - 3y + 4z - 20 = 0$$

</details>

2. Find the perpendicular distance from the origin to the plane $6x - 3y + 2z + 14 = 0$, and find the direction cosines of the normal from the origin.

<details>
<summary>Show Answer & Explanation</summary>

Rewrite the equation with a positive constant on the right-hand side:

$$-6x + 3y - 2z = 14$$

Divide by $\sqrt{(-6)^2 + 3^2 + (-2)^2} = \sqrt{36 + 9 + 4} = \sqrt{49} = 7$:

$$-\frac{6}{7}x + \frac{3}{7}y - \frac{2}{7}z = 2$$

Comparing with $\ell x + my + nz = p$:
- Perpendicular distance from the origin: $p = 2$.
- Direction cosines of the normal from the origin: $\left(-\frac{6}{7}, \frac{3}{7}, -\frac{2}{7}\right)$.

</details>

3. A plane meets the coordinate axes in $A, B, C$ such that the centroid of $\triangle ABC$ is $(1, -2, 4)$. Find the equation of the plane.

<details>
<summary>Show Answer & Explanation</summary>

From the centroid-intercept relation $\frac{x}{p} + \frac{y}{q} + \frac{z}{r} = 3$ with $(p, q, r) = (1, -2, 4)$:

$$\frac{x}{1} + \frac{y}{-2} + \frac{z}{4} = 3$$

Multiply through by $4$:

$$4x - 2y + z = 12$$

</details>

