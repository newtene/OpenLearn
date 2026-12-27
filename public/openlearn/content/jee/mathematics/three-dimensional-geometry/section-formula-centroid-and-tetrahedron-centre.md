## Introduction

Suppose you are tracking a drone flying in a straight line from a launchpad $P(x_1, y_1, z_1)$ to a landing zone $Q(x_2, y_2, z_2)$ in three-dimensional space. If you want to know its exact coordinates when it is one-third of the way there, or the exact point where its flight path pierces a tilted radar plane, you need a tool that splits a 3D line segment in a given ratio. That tool is the **section formula**.

Think of the section formula as a **weighted average** of two points: the closer a point $R$ is to $P$, the more "weight" $P$'s coordinates carry, and vice versa. Extending this same averaging idea to three points gives the **centroid of a triangle** (its balance point), and extending it to four non-coplanar points gives the **centre of a tetrahedron**. These concepts are foundational in JEE Main and Advanced because they frequently appear in coordinate-plane division problems, collinearity checks, image-of-a-point calculations, and 3D locus questions.

**Prerequisites:**
- Familiarity with 3D rectangular Cartesian coordinates $(x, y, z)$ of a point in space.
- The 3D distance formula: $AB = \sqrt{(x_2 - x_1)^2 + (y_2 - y_1)^2 + (z_2 - z_1)^2}$, and distance from the origin $OP = \sqrt{x^2 + y^2 + z^2}$.
- Equations of the coordinate planes: $xy$-plane ($z = 0$), $yz$-plane ($x = 0$), and $zx$-plane ($y = 0$), as well as the general equation of a plane $ax + by + cz = d$.

---

## Section Formula for Internal and External Division

In plain English, if a point $R(x, y, z)$ lies on the line joining $P(x_1, y_1, z_1)$ and $Q(x_2, y_2, z_2)$ and splits the segment $PQ$ in the ratio $m_1 : m_2$, then each coordinate of $R$ is the weighted average of the corresponding coordinates of $P$ and $Q$, where $m_1$ multiplies $Q$'s coordinate and $m_2$ multiplies $P$'s coordinate.

![Geometric diagram showing a line segment divided in a given m to n ratio](assets/dividing-segment.webp)
*Figure: Dividing a line segment in a given ratio m:n.*

### Formula

Let $P(x_1, y_1, z_1)$ and $Q(x_2, y_2, z_2)$ be two points, and let $R(x, y, z)$ divide $PQ$ in the ratio $m_1 : m_2$ (with $m_1 + m_2 \neq 0$). Then the coordinates of $R$ are:

$$
R(x, y, z) = \left(\frac{m_1 x_2 + m_2 x_1}{m_1 + m_2},\ \frac{m_1 y_2 + m_2 y_1}{m_1 + m_2},\ \frac{m_1 z_2 + m_2 z_1}{m_1 + m_2}\right)
$$

| Ratio Sign | Type of Division | Geometric Meaning |
| :--- | :--- | :--- |
| $\frac{m_1}{m_2} > 0$ | **Internal division** | $R$ lies **between** $P$ and $Q$ on the segment $PQ$. |
| $\frac{m_1}{m_2} < 0$ | **External division** | $R$ lies on the line $PQ$ **outside** the segment $PQ$. |

If $R$ divides $PQ$ externally in the positive ratio $m_1 : m_2$ (meaning we replace $m_2$ with $-m_2$, where $m_1 \neq m_2$), the formula becomes:

$$
R(x, y, z) = \left(\frac{m_1 x_2 - m_2 x_1}{m_1 - m_2},\ \frac{m_1 y_2 - m_2 y_1}{m_1 - m_2},\ \frac{m_1 z_2 - m_2 z_1}{m_1 - m_2}\right)
$$

### Step-by-Step Derivation

1. Drop perpendiculars $PL$, $RN$, and $QM$ from $P(x_1, y_1, z_1)$, $R(x, y, z)$, and $Q(x_2, y_2, z_2)$ onto the $xy$-plane. Their $z$-heights are $z_1$, $z$, and $z_2$, respectively.
2. Since $PL$, $RN$, and $QM$ are all perpendicular to the $xy$-plane, they are parallel to each other, so the points $L, N, M$ are collinear.
3. Draw a line through $R$ parallel to $LM$ meeting $PL$ (extended if needed) at $S$ and $QM$ at $T$.
4. Triangles $PSR$ and $QTR$ are similar (by AA similarity). Therefore, the ratio of their vertical sides equals the ratio of their hypotenuses:

$$
\frac{PR}{RQ} = \frac{PS}{QT} = \frac{z - z_1}{z_2 - z} = \frac{m_1}{m_2}
$$

5. Cross-multiplying gives:

$$
m_2(z - z_1) = m_1(z_2 - z) \implies (m_1 + m_2)z = m_1 z_2 + m_2 z_1 \implies z = \frac{m_1 z_2 + m_2 z_1}{m_1 + m_2}
$$

6. By dropping perpendiculars onto the $yz$-plane and $zx$-plane in the exact same way, we obtain:

$$
x = \frac{m_1 x_2 + m_2 x_1}{m_1 + m_2}, \qquad y = \frac{m_1 y_2 + m_2 y_1}{m_1 + m_2}
$$

**The $k : 1$ Shortcut:** When the ratio is unknown, write it as $k : 1$ (so $m_1 = k$ and $m_2 = 1$). Then the dividing point has coordinates:

$$
\left(\frac{k x_2 + x_1}{k + 1},\ \frac{k y_2 + y_1}{k + 1},\ \frac{k z_2 + z_1}{k + 1}\right), \qquad k \neq -1
$$

If you solve and get $k > 0$, the division is **internal**; if you get $k < 0$, the division is **external**.

---

### Example 1: Ratio in Which the xy-Plane Divides a Line Segment

Find the ratio in which the $xy$-plane divides the line joining the points $(2, 4, 5)$ and $(-4, 3, -2)$.

**Idea / Strategy:** Every point on the $xy$-plane has $z$-coordinate equal to $0$. Express the $z$-coordinate of the dividing point using the $k : 1$ section formula and set it to $0$.

**Step 1:** Let the $xy$-plane divide the segment joining $P(2, 4, 5)$ and $Q(-4, 3, -2)$ in the ratio $k : 1$.

**Step 2:** By the section formula, the coordinates of the point of division are:

$$
R = \left(\frac{-4k + 2}{k + 1},\ \frac{3k + 4}{k + 1},\ \frac{-2k + 5}{k + 1}\right)
$$

**Step 3:** Since $R$ lies on the $xy$-plane, its $z$-coordinate must be $0$:

$$
\frac{-2k + 5}{k + 1} = 0
$$

**Step 4:** Checking the domain $k \neq -1$, the numerator must be zero:

$$
-2k + 5 = 0 \implies k = \frac{5}{2}
$$

Since $k = \frac{5}{2} > 0$, the $xy$-plane divides the segment **internally** in the ratio $5 : 2$.

---

### Example 2: Finding an Unknown Coordinate Using Collinearity

If the points $(-1, 3, 2)$, $(-4, 2, -2)$, and $(5, 5, \lambda)$ are collinear, find the value of $\lambda$.

**Idea / Strategy:** Three points $A, B, C$ are collinear if and only if $B$ divides $AC$ in some ratio $k : 1$ (equivalently, the differences in corresponding coordinates are proportional). Comparing the $x$- and $y$-coordinates fixes the ratio, which then determines $\lambda$ from the $z$-coordinate.

**Step 1:** Let $A(-1, 3, 2)$, $B(-4, 2, -2)$, and $C(5, 5, \lambda)$. If they are collinear, the ratios of coordinate differences from $B$ to $A$ and from $C$ to $B$ must be equal:

$$
\frac{-4 - (-1)}{5 - (-4)} = \frac{2 - 3}{5 - 2} = \frac{-2 - 2}{\lambda - (-2)}
$$

**Step 2:** Simplify the first two ratios to check consistency:

$$
\frac{-3}{9} = \frac{-1}{3} \quad \text{and} \quad \frac{-1}{3} = \frac{-1}{3}
$$

Both the $x$- and $y$-ratios give $-\frac{1}{3}$, confirming collinearity in the $xy$-projection.

**Step 3:** Equate this common ratio to the $z$-coordinate ratio (noting the domain check $\lambda \neq -2$):

$$
\frac{-1}{3} = \frac{-4}{\lambda + 2}
$$

**Step 4:** Cross-multiply to solve for $\lambda$:

$$
-(\lambda + 2) = -12 \implies \lambda + 2 = 12 \implies \lambda = 10
$$

Therefore, $\lambda = 10$.

---

### Example 3: Ratio in Which a General Plane Divides a Line Segment

Find the ratio in which the plane $x - 2y + 3z = 17$ divides the line joining the points $(-2, 4, 7)$ and $(3, -5, 8)$.

**Idea / Strategy:** Write the coordinates of a general point dividing the segment in the ratio $k : 1$, substitute those coordinates into the plane equation $x - 2y + 3z - 17 = 0$, and solve for $k$.

**Step 1:** Let the required ratio be $k : 1$ ($k \neq -1$). The coordinates of the point dividing the join of $(-2, 4, 7)$ and $(3, -5, 8)$ in the ratio $k : 1$ are:

$$
\left(\frac{3k - 2}{k + 1},\ \frac{-5k + 4}{k + 1},\ \frac{8k + 7}{k + 1}\right)
$$

**Step 2:** Since this point lies on the plane $x - 2y + 3z - 17 = 0$, substitute its coordinates into the plane equation:

$$
\left(\frac{3k - 2}{k + 1}\right) - 2\left(\frac{-5k + 4}{k + 1}\right) + 3\left(\frac{8k + 7}{k + 1}\right) - 17 = 0
$$

**Step 3:** Multiply throughout by $(k + 1)$ (valid since $k \neq -1$):

$$
(3k - 2) - 2(-5k + 4) + 3(8k + 7) = 17(k + 1)
$$

**Step 4:** Expand and collect like terms:

$$
3k - 2 + 10k - 8 + 24k + 21 = 17k + 17
$$

$$
37k + 11 = 17k + 17
$$

$$
20k = 6 \implies k = \frac{6}{20} = \frac{3}{10}
$$

**Step 5:** Since $k = \frac{3}{10} > 0$, the plane divides the segment **internally** in the ratio:

$$
k : 1 = \frac{3}{10} : 1 = 3 : 10
$$

---

## Mid-Point Formula

When a point $R$ sits dead-center between $P(x_1, y_1, z_1)$ and $Q(x_2, y_2, z_2)$, both endpoints carry equal weight.

### Formula and Derivation

Setting $m_1 = m_2 = 1$ in the internal section formula gives the **Mid-Point** of $PQ$:

$$
M(x, y, z) = \left(\frac{x_1 + x_2}{2},\ \frac{y_1 + y_2}{2},\ \frac{z_1 + z_2}{2}\right)
$$

Because $m_1 + m_2 = 1 + 1 = 2 \neq 0$, this formula is valid for any two points $P$ and $Q$ in space.

---

### Example 4: Verifying the Mid-Point of a Point and Its Reflection

Check whether the mid-point of $P(1, 3, 4)$ and $Q(-3, 5, 2)$ lies on the plane $2x - y + z + 3 = 0$.

**Idea / Strategy:** Compute the mid-point $R$ using the Mid-Point Formula, then substitute $R$'s coordinates into the plane equation to see if it equals $0$.

**Step 1:** Find the mid-point $R$ of $P(1, 3, 4)$ and $Q(-3, 5, 2)$:

$$
R = \left(\frac{1 + (-3)}{2},\ \frac{3 + 5}{2},\ \frac{4 + 2}{2}\right) = \left(\frac{-2}{2},\ \frac{8}{2},\ \frac{6}{2}\right) = (-1, 4, 3)
$$

**Step 2:** Substitute $R(-1, 4, 3)$ into the left-hand side of $2x - y + z + 3 = 0$:

$$
2(-1) - (4) + (3) + 3 = -2 - 4 + 3 + 3 = 0
$$

Since the equation is satisfied, the mid-point $(-1, 4, 3)$ lies on the plane.

---

### Example 5: Finding the Image of a Point in a Plane Using the Mid-Point Formula

Find the image of the point $P(1, 3, 4)$ in the plane $2x - y + z + 3 = 0$.

**Idea / Strategy:** Treat the plane as a mirror. If $Q$ is the image of $P$, then the line $PQ$ is perpendicular to the plane (so its direction ratios match the plane's normal $2, -1, 1$), and the **mid-point** $R$ of $PQ$ must lie on the plane.

**Step 1:** The normal to the plane $2x - y + z + 3 = 0$ has direction ratios $2, -1, 1$. The line $PQ$ passes through $P(1, 3, 4)$ with these direction ratios, so its symmetric equation is:

$$
\frac{x - 1}{2} = \frac{y - 3}{-1} = \frac{z - 4}{1} = r
$$

**Step 2:** Any point $Q$ on this line has coordinates:

$$
Q = (2r + 1,\ -r + 3,\ r + 4)
$$

**Step 3:** Let $R$ be the mid-point of $P(1, 3, 4)$ and $Q(2r + 1, -r + 3, r + 4)$. By the Mid-Point Formula:

$$
R = \left(\frac{(2r + 1) + 1}{2},\ \frac{(-r + 3) + 3}{2},\ \frac{(r + 4) + 4}{2}\right) = \left(r + 1,\ \frac{-r + 6}{2},\ \frac{r + 8}{2}\right)
$$

**Step 4:** Since $R$ lies on the plane $2x - y + z + 3 = 0$, substitute $R$ into the plane equation:

$$
2(r + 1) - \left(\frac{-r + 6}{2}\right) + \left(\frac{r + 8}{2}\right) + 3 = 0
$$

**Step 5:** Simplify and solve for $r$:

$$
2r + 2 + \frac{r - 6 + r + 8}{2} + 3 = 0
$$

$$
2r + 5 + \frac{2r + 2}{2} = 0 \implies 2r + 5 + r + 1 = 0 \implies 3r = -6 \implies r = -2
$$

**Step 6:** Substitute $r = -2$ back into $Q$:

$$
Q = (2(-2) + 1,\ -(-2) + 3,\ -2 + 4) = (-3, 5, 2)
$$

The image of $(1, 3, 4)$ in the plane is $(-3, 5, 2)$.

---

## Centroid of a Triangle

The **centroid** $G$ of a triangle $ABC$ is the point where its three medians intersect physically, it is the triangle's center of balance.

![Medians of a triangle intersecting at the centroid G](assets/triangle-centroid-median.webp)
*Figure: The three medians of a triangle concur at the centroid, dividing each median in a 2:1 ratio from the vertex.*

### Formula and Step-by-Step Proof

Let $A(x_1, y_1, z_1)$, $B(x_2, y_2, z_2)$, and $C(x_3, y_3, z_3)$ be the vertices of $\triangle ABC$. Then its centroid $G$ is:

$$
G = \left(\frac{x_1 + x_2 + x_3}{3},\ \frac{y_1 + y_2 + y_3}{3},\ \frac{z_1 + z_2 + z_3}{3}\right)
$$

**Proof:**
1. Let $D$ be the mid-point of side $BC$. By the Mid-Point Formula:

$$
D = \left(\frac{x_2 + x_3}{2},\ \frac{y_2 + y_3}{2},\ \frac{z_2 + z_3}{2}\right)
$$

2. The centroid $G$ lies on the median $AD$ and divides $AD$ internally in the ratio $2 : 1$ (with $AG : GD = 2 : 1$).
3. Applying the internal section formula to $A$ and $D$ with $m_1 = 2$ and $m_2 = 1$, the $x$-coordinate of $G$ is:

$$
x_G = \frac{2\left(\frac{x_2 + x_3}{2}\right) + 1(x_1)}{2 + 1} = \frac{x_1 + x_2 + x_3}{3}
$$

4. Similarly, the $y$- and $z$-coordinates are $\frac{y_1 + y_2 + y_3}{3}$ and $\frac{z_1 + z_2 + z_3}{3}$, which proves the formula.

---

### Example 6: Equation of a Plane from the Centroid of Its Intercept Triangle

A plane meets the coordinate axes in $A$, $B$, and $C$ such that the centroid of $\triangle ABC$ is the point $(p, q, r)$. Show that the equation of the plane is $\frac{x}{p} + \frac{y}{q} + \frac{z}{r} = 3$.

**Idea / Strategy:** Write the plane in intercept form $\frac{x}{a} + \frac{y}{b} + \frac{z}{c} = 1$, identify the three axis-intercept points $A, B, C$, compute their centroid in terms of $a, b, c$, and equate it to $(p, q, r)$.

**Step 1:** Let the equation of the plane in intercept form be (with non-zero intercepts $a, b, c$):

$$
\frac{x}{a} + \frac{y}{b} + \frac{z}{c} = 1
$$

**Step 2:** The plane meets the $x$-, $y$-, and $z$-axes at:

$$
A(a, 0, 0), \qquad B(0, b, 0), \qquad C(0, 0, c)
$$

**Step 3:** Using the Centroid Formula, the centroid of $\triangle ABC$ is:

$$
G = \left(\frac{a + 0 + 0}{3},\ \frac{0 + b + 0}{3},\ \frac{0 + 0 + c}{3}\right) = \left(\frac{a}{3},\ \frac{b}{3},\ \frac{c}{3}\right)
$$

**Step 4:** Since the centroid is given as $(p, q, r)$ (so $p, q, r \neq 0$):

$$
\frac{a}{3} = p \implies a = 3p, \qquad \frac{b}{3} = q \implies b = 3q, \qquad \frac{c}{3} = r \implies c = 3r
$$

**Step 5:** Substitute $a = 3p$, $b = 3q$, and $c = 3r$ back into the intercept equation of the plane:

$$
\frac{x}{3p} + \frac{y}{3q} + \frac{z}{3r} = 1 \implies \frac{x}{p} + \frac{y}{q} + \frac{z}{r} = 3
$$

---

## Centre of a Tetrahedron

A **tetrahedron** is a 3D pyramid with four triangular faces and four non-coplanar vertices. Just as a triangle's centroid averages its 3 vertices, the **centre (centroid) of a tetrahedron** averages its 4 vertices.

![Centroid of a tetrahedron from vertex to opposite face centroids](assets/tetrahedron-centroid.webp)
*Figure: The medians of a tetrahedron join each vertex to the centroid of the opposite triangular face and meet at the centroid.*

### Formula and Step-by-Step Proof

Let $A_1(x_1, y_1, z_1)$, $A_2(x_2, y_2, z_2)$, $A_3(x_3, y_3, z_3)$, and $A_4(x_4, y_4, z_4)$ be the four vertices of a tetrahedron. Then its centre $G$ is:

$$
G = \left(\frac{1}{4}\sum x,\ \frac{1}{4}\sum y,\ \frac{1}{4}\sum z\right) = \left(\frac{x_1 + x_2 + x_3 + x_4}{4},\ \frac{y_1 + y_2 + y_3 + y_4}{4},\ \frac{z_1 + z_2 + z_3 + z_4}{4}\right)
$$

**Proof:**
1. Let $G_1$ be the centroid of the opposite triangular face $\triangle A_2 A_3 A_4$:

$$
G_1 = \left(\frac{x_2 + x_3 + x_4}{3},\ \frac{y_2 + y_3 + y_4}{3},\ \frac{z_2 + z_3 + z_4}{3}\right)
$$

2. The centre $G$ of the tetrahedron lies on the segment $A_1 G_1$ and divides $A_1 G_1$ internally in the ratio $3 : 1$ (with $A_1 G : G G_1 = 3 : 1$).
3. Applying the internal section formula to $A_1$ and $G_1$ with $m_1 = 3$ and $m_2 = 1$, the $x$-coordinate of $G$ is:

$$
x_G = \frac{3\left(\frac{x_2 + x_3 + x_4}{3}\right) + 1(x_1)}{3 + 1} = \frac{x_1 + x_2 + x_3 + x_4}{4}
$$

4. Repeating for $y$ and $z$ gives $\left(\frac{1}{4}\sum x,\ \frac{1}{4}\sum y,\ \frac{1}{4}\sum z\right)$.

---

### Example 7: Finding Distance from Origin Given the Centre of a Tetrahedron

If the centre of a tetrahedron $OABC$, where $A$, $B$, $C$ are given by $(a, 2, 3)$, $(1, b, 2)$, and $(2, 1, c)$ respectively, is $(1, 2, -1)$, find the distance of $P(a, b, c)$ from the origin.

**Idea / Strategy:** Remember that the fourth vertex $O$ is the origin $(0, 0, 0)$. Use the tetrahedron centre formula $\left(\frac{1}{4}\sum x, \frac{1}{4}\sum y, \frac{1}{4}\sum z\right)$ to solve for $a, b, c$, then apply $OP = \sqrt{a^2 + b^2 + c^2}$.

**Step 1:** List all four vertices of tetrahedron $OABC$:

$$
O(0, 0, 0), \quad A(a, 2, 3), \quad B(1, b, 2), \quad C(2, 1, c)
$$

**Step 2:** Set the centre formula equal to $(1, 2, -1)$:

$$
\frac{a + 1 + 2 + 0}{4} = 1, \qquad \frac{2 + b + 1 + 0}{4} = 2, \qquad \frac{3 + 2 + c + 0}{4} = -1
$$

**Step 3:** Solve each equation for $a$, $b$, and $c$:

$$
a + 3 = 4 \implies a = 1
$$

$$
b + 3 = 8 \implies b = 5
$$

$$
c + 5 = -4 \implies c = -9
$$

**Step 4:** Compute the distance of $P(a, b, c) = P(1, 5, -9)$ from the origin $O$:

$$
OP = \sqrt{a^2 + b^2 + c^2} = \sqrt{1^2 + 5^2 + (-9)^2} = \sqrt{1 + 25 + 81} = \sqrt{107}
$$

---

### Example 8: Locus of the Centre of a Tetrahedron at Constant Distance from Origin

If a variable plane cuts the coordinate axes in $A$, $B$, and $C$ and is at a constant distance $p$ from the origin, find the locus of the centre of the tetrahedron $OABC$.

**Idea / Strategy:** Write the variable plane in intercept form $\frac{x}{a} + \frac{y}{b} + \frac{z}{c} = 1$, express the constant perpendicular distance $p$ from the origin in terms of $a, b, c$, and then eliminate $a, b, c$ using the coordinates $(\alpha, \beta, \gamma)$ of the tetrahedron's centre.

**Step 1:** Let $A(a, 0, 0)$, $B(0, b, 0)$, and $C(0, 0, c)$ be the intercepts on the axes ($a, b, c \neq 0$). The equation of plane $ABC$ is:

$$
\frac{x}{a} + \frac{y}{b} + \frac{z}{c} = 1
$$

**Step 2:** The perpendicular distance $p$ from the origin $O(0, 0, 0)$ to this plane is:

$$
p = \frac{1}{\sqrt{\frac{1}{a^2} + \frac{1}{b^2} + \frac{1}{c^2}}} \implies \frac{1}{a^2} + \frac{1}{b^2} + \frac{1}{c^2} = \frac{1}{p^2}
$$

**Step 3:** Let $G(\alpha, \beta, \gamma)$ be the centre of tetrahedron $OABC$. Using the tetrahedron centre formula with $O(0, 0, 0)$:

$$
\alpha = \frac{a + 0 + 0 + 0}{4} = \frac{a}{4}, \qquad \beta = \frac{b}{4}, \qquad \gamma = \frac{c}{4}
$$

Thus, $a = 4\alpha$, $b = 4\beta$, and $c = 4\gamma$ (with $\alpha, \beta, \gamma \neq 0$).

**Step 4:** Substitute $a, b, c$ into the distance relation:

$$
\frac{1}{(4\alpha)^2} + \frac{1}{(4\beta)^2} + \frac{1}{(4\gamma)^2} = \frac{1}{p^2}
$$

$$
\frac{1}{16\alpha^2} + \frac{1}{16\beta^2} + \frac{1}{16\gamma^2} = \frac{1}{p^2} \implies \frac{1}{\alpha^2} + \frac{1}{\beta^2} + \frac{1}{\gamma^2} = \frac{16}{p^2}
$$

**Step 5:** Replace $(\alpha, \beta, \gamma)$ with $(x, y, z)$ to write the required locus:

$$
x^{-2} + y^{-2} + z^{-2} = 16 p^{-2}
$$

---

## Quick Formula Summary

| Concept | Formula | Condition / Domain |
| :--- | :--- | :--- |
| **Section Formula (General)** | $\left(\frac{m_1 x_2 + m_2 x_1}{m_1 + m_2},\ \frac{m_1 y_2 + m_2 y_1}{m_1 + m_2},\ \frac{m_1 z_2 + m_2 z_1}{m_1 + m_2}\right)$ | $m_1 + m_2 \neq 0$; internal if $\frac{m_1}{m_2} > 0$, external if $\frac{m_1}{m_2} < 0$ |
| **Section Formula ($k : 1$ form)** | $\left(\frac{k x_2 + x_1}{k + 1},\ \frac{k y_2 + y_1}{k + 1},\ \frac{k z_2 + z_1}{k + 1}\right)$ | $k \neq -1$; internal if $k > 0$, external if $k < 0$ |
| **Mid-Point Formula** | $\left(\frac{x_1 + x_2}{2},\ \frac{y_1 + y_2}{2},\ \frac{z_1 + z_2}{2}\right)$ | Valid for all $P(x_1, y_1, z_1)$ and $Q(x_2, y_2, z_2)$ |
| **Centroid of $\triangle ABC$** | $\left(\frac{x_1 + x_2 + x_3}{3},\ \frac{y_1 + y_2 + y_3}{3},\ \frac{z_1 + z_2 + z_3}{3}\right)$ | Divides each median in ratio $2 : 1$ from the vertex |
| **Centre of a Tetrahedron** | $\left(\frac{1}{4}\sum_{i=1}^{4} x_i,\ \frac{1}{4}\sum_{i=1}^{4} y_i,\ \frac{1}{4}\sum_{i=1}^{4} z_i\right)$ | 4 non-coplanar vertices; divides each median in ratio $3 : 1$ |

---

## Common Mistakes and JEE Traps

1. **Swapping $m_1$ and $m_2$ in the Section Formula:**
   - **Wrong:** Writing $\frac{m_1 x_1 + m_2 x_2}{m_1 + m_2}$ when $R$ divides $PQ$ in the ratio $m_1 : m_2$.
   - **Right:** Cross-multiply! $m_1$ always multiplies the coordinates of the **second** point $Q(x_2, y_2, z_2)$, and $m_2$ multiplies the **first** point $P(x_1, y_1, z_1)$: $\frac{m_1 x_2 + m_2 x_1}{m_1 + m_2}$.

2. **Misinterpreting a Negative Ratio $k$:**
   - **Wrong:** Concluding "no division exists" or dropping the minus sign without explanation when solving $k : 1$ gives $k = -\frac{3}{5}$.
   - **Right:** A negative $k$ simply means the plane or point divides the segment **externally** in the ratio $|k| : 1$ (here, $3 : 5$ externally).

3. **Dividing by $3$ or Forgetting $O(0, 0, 0)$ in Tetrahedron $OABC$:**
   - **Wrong:** Averaging only $A, B, C$ and dividing by $3$ when asked for the centre of tetrahedron $OABC$.
   - **Right:** A tetrahedron has **4** vertices, and $O(0, 0, 0)$ is one of them. Always add all four vertices (including $0$ for $O$) and divide by $4$.

---

## Quick Check (Try It Yourself)

**Question 1:** Find the ratio in which the $yz$-plane divides the line segment joining $A(-2, 4, 7)$ and $B(3, -5, 8)$, and state whether the division is internal or external.

<details>
<summary>Show Answer & Explanation</summary>

Let the $yz$-plane ($x = 0$) divide $AB$ in the ratio $k : 1$ ($k \neq -1$). The $x$-coordinate of the dividing point is:

$$x = \frac{3k + (-2)}{k + 1} = 0 \implies 3k - 2 = 0 \implies k = \frac{2}{3}$$

Since $k = \frac{2}{3} > 0$, the $yz$-plane divides $AB$ **internally** in the ratio $2 : 3$.

</details>

**Question 2:** Find the coordinates of the point that divides the join of $P(1, -2, 3)$ and $Q(4, 1, -3)$ externally in the ratio $2 : 1$.

<details>
<summary>Show Answer & Explanation</summary>

For external division in the ratio $m_1 : m_2 = 2 : 1$, use $\left(\frac{m_1 x_2 - m_2 x_1}{m_1 - m_2},\ \frac{m_1 y_2 - m_2 y_1}{m_1 - m_2},\ \frac{m_1 z_2 - m_2 z_1}{m_1 - m_2}\right)$:

$$x = \frac{2(4) - 1(1)}{2 - 1} = 7$$

$$y = \frac{2(1) - 1(-2)}{2 - 1} = 4$$

$$z = \frac{2(-3) - 1(3)}{2 - 1} = -9$$

So the point is $(7, 4, -9)$.

</details>

**Question 3:** Three vertices of a tetrahedron are $(1, 2, -1)$, $(3, -1, 2)$, and $(0, 5, 4)$. If the centre of the tetrahedron is $(2, 1, 2)$, find the fourth vertex.

<details>
<summary>Show Answer & Explanation</summary>

Let the fourth vertex be $(x_4, y_4, z_4)$. Using the tetrahedron centre formula:

$$\frac{1 + 3 + 0 + x_4}{4} = 2 \implies 4 + x_4 = 8 \implies x_4 = 4$$

$$\frac{2 + (-1) + 5 + y_4}{4} = 1 \implies 6 + y_4 = 4 \implies y_4 = -2$$

$$\frac{-1 + 2 + 4 + z_4}{4} = 2 \implies 5 + z_4 = 8 \implies z_4 = 3$$

Thus, the fourth vertex is $(4, -2, 3)$.

</details>

