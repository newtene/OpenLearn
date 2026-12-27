---
deckId: "jee-mathematics-three-dimensional-geometry-equations-of-a-plane-deck-01"
lessonId: "jee-mathematics-three-dimensional-geometry-equations-of-a-plane"
title: "Equations of a Plane Deck 1: Fundamentals, Normal & Intercept Forms"
subject: "Mathematics"
chapter: "Three Dimensional Geometry"
description: "Master the definition of a plane in 3D, general first-degree equations, one-point normal form (vector & Cartesian), intercept form, and normal form with perpendicular distance from origin."
cardCount: 20
---

## Card 1
- **Type:** definition
- **Difficulty:** easy
- **Tags:** [plane, 3d-geometry, basic-definition]
- **Source:** equations-of-a-plane.md

**Front:** What is the geometric definition of a plane in three-dimensional space, and what is the general degree of its algebraic equation in Cartesian coordinates?
**Hint:** Think about how any two points on a flat sheet relate to the surface, and recall what degree equations represent lines in 2D versus planes in 3D.
**Solution:**
**Answer:** A plane is a surface such that a line segment joining any two points on the surface lies wholly on it. Its algebraic equation is always a first-degree linear equation in $x, y,$ and $z$ of the form $ax + by + cz + d = 0$, where $a, b, c$ are not all zero.

## Card 2
- **Type:** formula
- **Difficulty:** easy
- **Tags:** [plane, normal-form, vector-form]
- **Source:** equations-of-a-plane.md

**Front:** What is the vector equation of a plane passing through a given point with position vector $\vec{a}$ and perpendicular to a normal vector $\vec{n}$?
**Hint:** Use the fact that any vector connecting the fixed point $\vec{a}$ to a general point $\vec{r}$ on the plane is perpendicular to $\vec{n}$.
**Solution:**
**Answer:** $(\vec{r} - \vec{a}) \cdot \vec{n} = 0$, which can also be written in dot product form as $\vec{r} \cdot \vec{n} = d$, where $d = \vec{a} \cdot \vec{n}$ is a constant.

## Card 3
- **Type:** formula
- **Difficulty:** easy
- **Tags:** [plane, cartesian-form, normal-form]
- **Source:** equations-of-a-plane.md

**Front:** What is the Cartesian equation of a plane passing through a specific point $(x_1, y_1, z_1)$ with normal direction ratios $(a, b, c)$?
**Hint:** Substitute coordinates into the scalar equivalent of the vector dot product equation.
**Solution:**
**Answer:** $a(x - x_1) + b(y - y_1) + c(z - z_1) = 0$. When expanded, this yields $ax + by + cz + d = 0$ where $d = -(ax_1 + by_1 + cz_1)$.

## Card 4
- **Type:** derivation
- **Difficulty:** medium
- **Tags:** [plane, vector-form, derivation]
- **Source:** equations-of-a-plane.md

**Front:** Derive the vector equation $(\vec{r} - \vec{a}) \cdot \vec{n} = 0$ for a plane passing through point $A(\vec{a})$ with normal $\vec{n}$.
**Hint:** Let $P(\vec{r})$ be any arbitrary point on the plane. Consider the vector $\overrightarrow{AP}$ and its geometric relationship with the normal vector $\vec{n}$.
**Solution:**
**Answer:** 
1. Let $P(\vec{r})$ be any general point on the plane. The position vector of $P$ is $\vec{r}$ and point $A$ is $\vec{a}$.
2. The vector joining $A$ to $P$ is $\overrightarrow{AP} = \vec{r} - \vec{a}$, which lies entirely in the plane.
3. Since $\vec{n}$ is normal to the plane, it is perpendicular to every vector lying in the plane, so $\overrightarrow{AP} \perp \vec{n}$.
4. Therefore, their dot product is zero: $(\vec{r} - \vec{a}) \cdot \vec{n} = 0$.

## Card 5
- **Type:** application
- **Difficulty:** medium
- **Tags:** [plane, parallel-planes, problem-solving]
- **Source:** equations-of-a-plane.md

**Front:** Find the equation of the plane passing through $(1, 4, -2)$ and parallel to the plane $-2x + y - 3z = 7$.
**Hint:** Parallel planes share identical coefficients for $x, y,$ and $z$. Only the constant term differs.
**Solution:**
**Answer:** 
1. Write the family of parallel planes as $-2x + y - 3z + k = 0$.
2. Substitute the given point $(1, 4, -2)$ to find $k$: $-2(1) + 4 - 3(-2) + k = 0 \implies -2 + 4 + 6 + k = 0 \implies k = -8$.
3. The required equation is $-2x + y - 3z - 8 = 0$, or multiplying by $-1$, $2x - y + 3z + 8 = 0$.

## Card 6
- **Type:** formula
- **Difficulty:** easy
- **Tags:** [plane, intercept-form]
- **Source:** equations-of-a-plane.md

**Front:** What is the intercept form of the equation of a plane that cuts off non-zero intercepts $a, b,$ and $c$ on the $x, y,$ and $z$ axes respectively?
**Hint:** Analogous to the 2D intercept line equation $\frac{x}{a} + \frac{y}{b} = 1$.
**Solution:**
**Answer:** $\frac{x}{a} + \frac{y}{b} + \frac{z}{c} = 1$, where $a, b,$ and $c$ are the $x, y,$ and $z$ intercepts respectively.

## Card 7
- **Type:** application
- **Difficulty:** medium
- **Tags:** [plane, intercept-form, distance]
- **Source:** equations-of-a-plane.md (Example 3 / quiz-pln-3)

**Front:** A plane cuts off intercepts $-6, 3,$ and $4$ from the coordinate axes. Find the perpendicular distance from the origin to this plane.
**Hint:** First write the plane in intercept form, convert it to general Cartesian form, and apply the origin-to-plane distance formula $\frac{|d|}{\sqrt{a^2 + b^2 + c^2}}$.
**Solution:**
**Answer:** 
1. Intercept form: $\frac{x}{-6} + \frac{y}{3} + \frac{z}{4} = 1$.
2. Multiply by $12$ to clear denominators: $-2x + 4y + 3z = 12 \implies -2x + 4y + 3z - 12 = 0$.
3. Perpendicular distance from origin $(0,0,0)$ is $\frac{|-12|}{\sqrt{(-2)^2 + 4^2 + 3^2}} = \frac{12}{\sqrt{4 + 16 + 9}} = \frac{12}{\sqrt{29}}$.

## Card 8
- **Type:** formula
- **Difficulty:** easy
- **Tags:** [plane, normal-form, direction-cosines]
- **Source:** equations-of-a-plane.md

**Front:** What is the normal form (or perpendicular form) of the equation of a plane in terms of the direction cosines $(\ell, m, n)$ of the normal from the origin and the perpendicular distance $p$ from the origin?
**Hint:** Each coordinate multiplied by its corresponding directional cosine of the normal sums to the perpendicular distance $p$.
**Solution:**
**Answer:** $\ell x + my + nz = p$, where $\ell, m, n$ are the direction cosines of the perpendicular from the origin to the plane, and $p$ is the length of that perpendicular ($p > 0$).

## Card 9
- **Type:** application
- **Difficulty:** medium
- **Tags:** [plane, normal-form, origin-perpendicular]
- **Source:** equations-of-a-plane.md (Example 4 / quiz-pln-4)

**Front:** If $P$ is the point $(2, 6, 3)$, find the equation of the plane passing through $P$ and at right angles to $OP$, where $O$ is the origin.
**Hint:** The position vector $\vec{OP}$ acts as the normal to the plane. Compute the length $OP$ and its direction cosines.
**Solution:**
**Answer:** 
1. Distance $OP = \sqrt{2^2 + 6^2 + 3^2} = \sqrt{4 + 36 + 9} = \sqrt{49} = 7$.
2. Direction cosines of $OP$ are $\ell = \frac{2}{7}, m = \frac{6}{7}, n = \frac{3}{7}$.
3. Using normal form $\ell x + my + nz = p$: $\frac{2}{7}x + \frac{6}{7}y + \frac{3}{7}z = 7 \implies 2x + 6y + 3z = 49$.

## Card 10
- **Type:** comparison
- **Difficulty:** medium
- **Tags:** [plane, coordinate-planes, parallel-planes]
- **Source:** equations-of-a-plane.md

**Front:** Compare the equations and characteristics of planes parallel to the $xy$-plane versus planes parallel to the $yz$-plane.
**Hint:** Consider which coordinate remains constant in each case and what the normal vector is directed along.
**Solution:**
**Answer:** 
- Planes parallel to the $xy$-plane have equations of the form $z = k$ (constant $z$), with normal parallel to the $z$-axis ($0\hat{i} + 0\hat{j} + 1\hat{k}$).
- Planes parallel to the $yz$-plane have equations of the form $x = k$ (constant $x$), with normal parallel to the $x$-axis ($1\hat{i} + 0\hat{j} + 0\hat{k}$).

## Card 11
- **Type:** trap
- **Difficulty:** hard
- **Tags:** [plane, normal-form, conversion-trap]
- **Source:** equations-of-a-plane.md

**Front:** When converting a general Cartesian equation $ax + by + cz + d = 0$ into the standard normal form $\ell x + my + nz = p$, why must $p$ always be positive, and how do you adjust the equation if the constant term after transposition is negative?
**Hint:** Perpendicular distance $p$ from the origin is a physical length, so $p$ cannot be negative.
**Solution:**
**Answer:** 
1. By definition, perpendicular distance $p$ is strictly positive ($p > 0$).
2. If you rewrite $ax + by + cz = -d$ and $-d < 0$, you must multiply the entire equation by $-1$ so that the right-hand side becomes positive ($-ax - by - cz = d$).
3. Failure to ensure a positive right-hand side leads to a negative distance $p$, which is geometrically invalid.

## Card 12
- **Type:** diagram
- **Difficulty:** easy
- **Tags:** [plane, coordinate-system, assets]
- **Source:** equations-of-a-plane.md (Figure reference)

**Front:** What does the asset image `assets/coordinate-system-xyz.webp` illustrate in the context of 3D geometry foundations for planes?
**Hint:** Think about the three mutually perpendicular axes defining 3D Cartesian space.
**Asset:** assets/coordinate-system-xyz.webp
**Solution:**
**Answer:** It illustrates the three-dimensional rectangular Cartesian coordinate system showing the mutually perpendicular $x, y,$ and $z$ axes meeting at the origin $O(0,0,0)$, which serves as the reference framework for all plane equations.

## Card 13
- **Type:** diagram
- **Difficulty:** medium
- **Tags:** [plane, normal-form, assets]
- **Source:** equations-of-a-plane.md (Figure reference)

**Front:** What core geometric elements does the asset image `assets/plane-normal-form.webp` depict for constructing a plane?
**Hint:** Relates to the one-point normal form requirement of an anchor point and a perpendicular direction.
**Asset:** assets/plane-normal-form.webp
**Solution:**
**Answer:** It depicts a plane determined by a fixed anchor point on the plane and a normal vector perpendicular to the plane, visually demonstrating how the normal restricts all possible tilts of the flat surface.

## Card 14
- **Type:** derivation
- **Difficulty:** hard
- **Tags:** [plane, cartesian-form, derivation]
- **Source:** equations-of-a-plane.md

**Front:** Starting from the vector equation $(\vec{r} - \vec{a}) \cdot \vec{n} = 0$, explicitly derive the Cartesian equation $a(x - x_1) + b(y - y_1) + c(z - z_1) = 0$.
**Hint:** Substitute coordinate expansions for $\vec{r}$, $\vec{a}$, and $\vec{n} = a\hat{i} + b\hat{j} + c\hat{k}$ and compute the dot product.
**Solution:**
**Answer:** 
1. Let position vector of point $A$ be $\vec{a} = x_1\hat{i} + y_1\hat{j} + z_1\hat{k}$ and general point $P$ be $\vec{r} = x\hat{i} + y\hat{j} + z\hat{k}$.
2. Vector $\vec{r} - \vec{a} = (x - x_1)\hat{i} + (y - y_1)\hat{j} + (z - z_1)\hat{k}$.
3. Let normal vector be $\vec{n} = a\hat{i} + b\hat{j} + c\hat{k}$.
4. Taking dot product $(\vec{r} - \vec{a}) \cdot \vec{n} = 0$ yields component-wise product sum: $a(x - x_1) + b(y - y_1) + c(z - z_1) = 0$.

## Card 15
- **Type:** application
- **Difficulty:** medium
- **Tags:** [plane, parallel-planes, coordinate-intercepts]
- **Source:** equations-of-a-plane.md (Example 3)

**Front:** Find the equation of the plane parallel to the $xy$-plane that cuts an intercept of length $3$ on the positive $z$-axis.
**Hint:** Parallel to $xy$-plane means constant $z$ value.
**Solution:**
**Answer:** 
1. A plane parallel to the $xy$-plane has the general form $z = k$.
2. Since it cuts an intercept of length $3$ on the positive $z$-axis, it passes through $(0, 0, 3)$, so $k = 3$.
3. The required equation is $z = 3$.

## Card 16
- **Type:** quiz
- **Difficulty:** easy
- **Tags:** [plane, quiz-derived, normal-form]
- **Source:** equations-of-a-plane.quiz.json (pln-1)

**Front:** (Practice MCQ) Determine the equation of a plane parallel to the $xy$-plane that cuts an intercept of length $3$ on the positive $z$-axis.
**Options:** (A) $x = 3$ (B) $y = 3$ (C) $z = 3$ (D) $x + y + z = 3$
**Hint:** A plane parallel to the $xy$-plane has no $x$ or $y$ dependence.
**Solution:**
**Answer:** Option (C) $z = 3$. A plane parallel to the $xy$-plane has the form $z = k$. Since it cuts an intercept of $3$ on the positive $z$-axis, $k = 3$.

## Card 17
- **Type:** quiz
- **Difficulty:** medium
- **Tags:** [plane, quiz-derived, intercept-form]
- **Source:** equations-of-a-plane.quiz.json (pln-2)

**Front:** (Practice MCQ) Which equation represents a plane parallel to the $y$-axis that cuts off intercepts $2$ and $3$ on the $x$-axis and $z$-axis respectively?
**Options:** (A) $3x + 2z = 1$ (B) $3x + 2z = 6$ (C) $2x + 3z = 6$ (D) $3x + 2z = 0$
**Hint:** Parallel to the $y$-axis means the coefficient of $y$ is $0$ (no $y$-intercept). Set up the intercept form for $x$ and $z$.
**Solution:**
**Answer:** Option (B) $3x + 2z = 6$. 
1. A plane parallel to the $y$-axis has no $y$-term. 
2. Using the intercept form with $x$-intercept $2$ and $z$-intercept $3$: $\frac{x}{2} + \frac{z}{3} = 1$.
3. Multiplying by $6$ gives $3x + 2z = 6$.

## Card 18
- **Type:** definition
- **Difficulty:** medium
- **Tags:** [plane, direction-ratios, normal]
- **Source:** equations-of-a-plane.md

**Front:** In the general equation of a plane $ax + by + cz + d = 0$, what do the coefficients $a, b,$ and $c$ geometrically represent with respect to the plane?
**Hint:** Think about perpendicularity and vectors associated with linear equations in 3D space.
**Solution:**
**Answer:** The coefficients $a, b,$ and $c$ represent the direction ratios of a normal vector $\vec{n} = a\hat{i} + b\hat{j} + c\hat{k}$ that is perpendicular to the plane.

## Card 19
- **Type:** trap
- **Difficulty:** medium
- **Tags:** [plane, equation-interpretation, common-mistake]
- **Source:** equations-of-a-plane.md

**Front:** If a plane equation has no $y$-term, such as $2x + 3z = 6$, what does this imply about the orientation of the plane relative to the coordinate axes or coordinate planes?
**Hint:** Consider which axis or plane has no restriction placed upon its coordinate values.
**Solution:**
**Answer:** The absence of the $y$-term means that for any given point $(x, y, z)$ on the plane, the $y$-coordinate can take any real value without violating the equation. Geometrically, this means the plane is **parallel to the $y$-axis**.

## Card 20
- **Type:** application
- **Difficulty:** hard
- **Tags:** [plane, three-point-form, determinant]
- **Source:** equations-of-a-plane.md (Example 6 / quiz-pln-6)

**Front:** Set up the determinant condition for finding the equation of a plane passing through three non-collinear points $(x_1, y_1, z_1)$, $(x_2, y_2, z_2)$, and $(x_3, y_3, z_3)$.
**Hint:** Express coplanarity of a general point $(x, y, z)$ with the three given points using a $4 \times 4$ determinant or by finding two vectors in the plane and taking their cross product as normal.
**Solution:**
**Answer:** 
The equation of the plane passing through three non-collinear points is given by the vanishing determinant:
$$
\begin{vmatrix}
x & y & z & 1 \\
x_1 & y_1 & z_1 & 1 \\
x_2 & y_2 & z_2 & 1 \\
x_3 & y_3 & z_3 & 1
\end{vmatrix} = 0
$$
Alternatively, find two vectors lying in the plane (e.g., $\vec{AB}$ and $\vec{AC}$), compute their cross product to get the normal $\vec{n} = \vec{AB} \times \vec{AC}$, and use the one-point normal form with point $A$.
