# Applications of Determinants in Geometry

## Introduction

In coordinate geometry, you often face questions like: *Do these three lines meet at a single point? Do these three points lie on the same straight line? What is the area of this triangle? Does this messy second-degree equation actually represent two straight lines?* Without determinants, answering these requires solving multiple simultaneous equations, computing slopes, or factoring quadratics in two variables by trial and error.

Determinants turn all of these geometric questions into **one systematic algebraic test**. Think of a $3 \times 3$ determinant as a geometric "flatness detector": it measures whether three lines share a common point, whether three points collapse onto a single line (zero triangle area), or whether a general conic equation degenerates into a pair of straight lines.

**Prerequisites:** Before starting this lesson, make sure you are comfortable with:
- Evaluating $2 \times 2$ and $3 \times 3$ determinants by cofactor expansion.
- Basic row and column operations on determinants ($R_i \to R_i + k R_j$ and $C_i \to C_i + k C_j$).
- The standard equation of a straight line $ax + by + c = 0$ in the $xy$-plane.

---

## 1. Concurrency or Parallelism of Three Lines

![Three straight lines A, B, and C intersecting at a single point of concurrency Y.](assets/concurrent-lines.webp)
*Figure: Three lines are concurrent when they all pass through a single common point, which requires the coefficient determinant to vanish.*

### Intuition and Formula

Consider three straight lines in the $xy$-plane:

$$
a_1 x + b_1 y + c_1 = 0
$$

$$
a_2 x + b_2 y + c_2 = 0
$$

$$
a_3 x + b_3 y + c_3 = 0
$$

If these three lines pass through a common point $(x_0, y_0)$ (that is, they are **concurrent**), then the system of three linear equations in two variables $x$ and $y$ has a common solution it is **consistent**.

The **necessary condition** for these three lines to be concurrent or all three parallel is:

$$
\Delta = \begin{vmatrix} a_1 & b_1 & c_1 \\ a_2 & b_2 & c_2 \\ a_3 & b_3 & c_3 \end{vmatrix} = 0
$$

### Step-by-Step Derivation

Suppose the three equations are satisfied by the same values of $x$ and $y$. Eliminating $x$ and $y$ from the system (for instance, solving the first two equations for $x$ and $y$ and substituting into the third, or treating $(x, y, 1)$ as a non-trivial solution of the homogeneous system $a_i x + b_i y + c_i z = 0$) gives:

$$
a_1(b_2 c_3 - b_3 c_2) + b_1(c_2 a_3 - c_3 a_2) + c_1(a_2 b_3 - a_3 b_2) = 0
$$

Rewriting the middle term as $-b_1(a_2 c_3 - a_3 c_2)$, we recognize the left-hand side as the expansion of the third-order determinant along its first row:

$$
\begin{vmatrix} a_1 & b_1 & c_1 \\ a_2 & b_2 & c_2 \\ a_3 & b_3 & c_3 \end{vmatrix} = 0
$$

**Important Condition / Caveat:** $\Delta = 0$ is a **necessary** condition for consistency of three simultaneous linear equations in two variables, **but it is not sufficient**. Why? Because $\Delta = 0$ also holds when **all three lines are parallel** to each other (in which case their slopes are equal and they have no common point of intersection, making the system inconsistent). Therefore, after finding parameter values from $\Delta = 0$, always check that the three lines are not all parallel and distinct.

### Example 1: Checking Concurrency of Three Given Lines (Easy)

Determine whether the three lines $2x + y - 3 = 0$, $x - y = 0$, and $3x + 2y - 5 = 0$ are concurrent.

**Idea / Strategy:** Form the $3 \times 3$ determinant $\Delta$ using the coefficients $(a_i, b_i, c_i)$ of each line. If $\Delta = 0$ and the lines are not all parallel, they are concurrent.

**Step 1:** Write down the determinant of coefficients:

$$
\Delta = \begin{vmatrix} 2 & 1 & -3 \\ 1 & -1 & 0 \\ 3 & 2 & -5 \end{vmatrix}
$$

**Step 2:** Expand $\Delta$ along the first row:

$$
\Delta = 2((-1)(-5) - (0)(2)) - 1((1)(-5) - (0)(3)) + (-3)((1)(2) - (-1)(3))
$$

$$
\Delta = 2(5 - 0) - 1(-5 - 0) - 3(2 + 3)
$$

$$
\Delta = 10 + 5 - 15 = 0
$$

**Step 3:** Check for parallelism (edge-case check).
The slopes of the three lines are $m_1 = -2$, $m_2 = 1$, and $m_3 = -\frac{3}{2}$, which are not equal. Since $\Delta = 0$ and the lines are not parallel, **the three lines are concurrent** (they intersect at $(1, 1)$).

### Example 2: Finding $\lambda$ for Consistency of Three Equations (Medium / JEE Level)

Find the values of $\lambda$ if the following equations are consistent:

$$
x + y - 3 = 0
$$

$$
(1 + \lambda)x + (2 + \lambda)y - 8 = 0
$$

$$
x - (1 + \lambda)y + (2 + \lambda) = 0
$$

**Idea / Strategy:** For three linear equations in two unknowns to be consistent, the determinant $\Delta$ of their coefficients must be zero. Use column operations to create two zeros in the first row before expanding, then verify that the resulting values of $\lambda$ do not produce parallel distinct lines.

**Step 1:** Set $\Delta = 0$:

$$
\Delta = \begin{vmatrix} 1 & 1 & -3 \\ 1 + \lambda & 2 + \lambda & -8 \\ 1 & -(1 + \lambda) & 2 + \lambda \end{vmatrix} = 0
$$

**Step 2:** Apply column operations $C_2 \to C_2 - C_1$ and $C_3 \to C_3 + 3C_1$ to simplify the first row:

$$
\begin{vmatrix} 1 & 0 & 0 \\ 1 + \lambda & 1 & 3\lambda - 5 \\ 1 & -2 - \lambda & 5 + \lambda \end{vmatrix} = 0
$$

**Step 3:** Expand along the first row $R_1$:

$$
1 \left[ 1(5 + \lambda) - (3\lambda - 5)(-2 - \lambda) \right] = 0
$$

$$
(5 + \lambda) - (-6\lambda - 3\lambda^2 + 10 + 5\lambda) = 0
$$

$$
(5 + \lambda) - (-3\lambda^2 - \lambda + 10) = 0
$$

$$
3\lambda^2 + 2\lambda - 5 = 0
$$

**Step 4:** Factor the quadratic equation:

$$
(3\lambda + 5)(\lambda - 1) = 0 \implies \lambda = 1, \quad \lambda = -\frac{5}{3}
$$

**Step 5:** Edge-case check for parallelism:
- When $\lambda = 1$, the lines are $x + y - 3 = 0$, $2x + 3y - 8 = 0$, and $x - 2y + 3 = 0$. Their slopes are $-1$, $-\frac{2}{3}$, and $\frac{1}{2}$ (not parallel), and they meet at $(1, 2)$.
- When $\lambda = -\frac{5}{3}$, the lines are $x + y - 3 = 0$, $-\frac{2}{3}x + \frac{1}{3}y - 8 = 0$, and $x + \frac{2}{3}y + \frac{1}{3} = 0$. Their slopes are $-1$, $2$, and $-\frac{3}{2}$ (not parallel), and they meet at $(-7, 10)$.

Hence, the equations are consistent for $\lambda = 1$ and $\lambda = -\frac{5}{3}$.

### Example 3: When $\Delta = 0$ Does Not Guarantee Consistency (JEE Level)

Find the value of $k$ for which the determinant of coefficients of the system $x + y - 1 = 0$, $2x + 2y - 5 = 0$, and $kx + 3y - 7 = 0$ vanishes, and determine whether the system is consistent for that value of $k$.

**Idea / Strategy:** Set $\Delta = 0$ to solve for $k$, then substitute $k$ back into the equations to check whether the lines are concurrent or parallel.

**Step 1:** Set $\Delta = 0$:

$$
\Delta = \begin{vmatrix} 1 & 1 & -1 \\ 2 & 2 & -5 \\ k & 3 & -7 \end{vmatrix} = 0
$$

**Step 2:** Apply $C_2 \to C_2 - C_1$:

$$
\begin{vmatrix} 1 & 0 & -1 \\ 2 & 0 & -5 \\ k & 3 - k & -7 \end{vmatrix} = 0
$$

**Step 3:** Expand along $C_2$:

$$
-(3 - k)\begin{vmatrix} 1 & -1 \\ 2 & -5 \end{vmatrix} = -(3 - k)(-5 + 2) = 3(3 - k) = 0 \implies k = 3
$$

**Step 4:** Check consistency for $k = 3$:
The three equations become $x + y - 1 = 0$, $2x + 2y - 5 = 0$, and $3x + 3y - 7 = 0$. All three lines have the same slope $m = -1$, but different $y$-intercepts ($1$, $\frac{5}{2}$, and $\frac{7}{3}$). Thus, they are three distinct parallel lines and **the system is inconsistent** even though $\Delta = 0$.

---

## 2. Condition for a General Second-Degree Equation to Represent a Pair of Straight Lines

### Intuition and Formula

The general second-degree equation in $x$ and $y$ is:

$$
ax^2 + 2hxy + by^2 + 2gx + 2fy + c = 0
$$

Normally, this equation represents a curve (such as a circle, parabola, ellipse, or hyperbola). When does it degenerate into **two straight lines**? It represents a pair of straight lines if and only if the symmetric $3 \times 3$ determinant formed by its coefficients vanishes:

$$
\Delta = \begin{vmatrix} a & h & g \\ h & b & f \\ g & f & c \end{vmatrix} = abc + 2fgh - af^2 - bg^2 - ch^2 = 0
$$

### Step-by-Step Verification of the Expansion

Let us expand the symmetric determinant along the first row:

$$
\Delta = \begin{vmatrix} a & h & g \\ h & b & f \\ g & f & c \end{vmatrix} = a\begin{vmatrix} b & f \\ f & c \end{vmatrix} - h\begin{vmatrix} h & f \\ g & c \end{vmatrix} + g\begin{vmatrix} h & b \\ g & f \end{vmatrix}
$$

$$
\Delta = a(bc - f^2) - h(hc - fg) + g(hf - bg)
$$

$$
\Delta = abc - af^2 - ch^2 + fgh + fgh - bg^2
$$

$$
\Delta = abc + 2fgh - af^2 - bg^2 - ch^2
$$

Notice how easy the determinant is to construct: place $a, b, c$ on the main diagonal, and place $h, g, f$ symmetrically off the diagonal (matching the half-coefficients of $xy$, $x$, and $y$).

### Example 4: Testing Whether a Second-Degree Equation Represents a Pair of Lines (Easy)

Check whether $x^2 - 5xy + 6y^2 + x - 2y = 0$ represents a pair of straight lines.

**Idea / Strategy:** Compare the given equation with $ax^2 + 2hxy + by^2 + 2gx + 2fy + c = 0$ to extract $a, b, c, f, g, h$ (remembering to halve the coefficients of $xy$, $x$, and $y$), then evaluate $\Delta$.

**Step 1:** Identify the coefficients:
- $a = 1$, $b = 6$, $c = 0$
- $2h = -5 \implies h = -\frac{5}{2}$
- $2g = 1 \implies g = \frac{1}{2}$
- $2f = -2 \implies f = -1$

**Step 2:** Compute $\Delta$:

$$
\Delta = \begin{vmatrix} 1 & -\frac{5}{2} & \frac{1}{2} \\ -\frac{5}{2} & 6 & -1 \\ \frac{1}{2} & -1 & 0 \end{vmatrix}
$$

Expand along $R_1$:

$$
\Delta = 1(0 - 1) - \left(-\frac{5}{2}\right)\left(0 + \frac{1}{2}\right) + \frac{1}{2}\left(\frac{5}{2} - 3\right)
$$

$$
\Delta = -1 + \frac{5}{4} + \frac{1}{2}\left(-\frac{1}{2}\right) = -1 + \frac{5}{4} - \frac{1}{4} = 0
$$

Since $\Delta = 0$, the equation represents a pair of straight lines. (Indeed, it factors as $(x - 2y)(x - 3y + 1) = 0$.)

### Example 5: Finding an Unknown Constant for a Pair of Straight Lines (Medium / JEE Level)

Find the value of $\lambda$ so that the equation $2x^2 + xy - y^2 + 3x + 6y + \lambda = 0$ represents a pair of straight lines.

**Idea / Strategy:** Extract $a, b, c, f, g, h$ carefully and set $\Delta = abc + 2fgh - af^2 - bg^2 - ch^2 = 0$ to solve for $\lambda$.

**Step 1:** Identify the coefficients:
- $a = 2$, $b = -1$, $c = \lambda$
- $2h = 1 \implies h = \frac{1}{2}$
- $2g = 3 \implies g = \frac{3}{2}$
- $2f = 6 \implies f = 3$

**Step 2:** Substitute into $\Delta = abc + 2fgh - af^2 - bg^2 - ch^2 = 0$:

$$
2(-1)(\lambda) + 2(3)\left(\frac{3}{2}\right)\left(\frac{1}{2}\right) - 2(3)^2 - (-1)\left(\frac{3}{2}\right)^2 - \lambda\left(\frac{1}{2}\right)^2 = 0
$$

**Step 3:** Simplify each term:

$$
-2\lambda + \frac{9}{2} - 18 + \frac{9}{4} - \frac{\lambda}{4} = 0
$$

Combine the $\lambda$ terms and the constant terms:

$$
-\frac{9\lambda}{4} + \frac{18 - 72 + 9}{4} = 0
$$

$$
-\frac{9\lambda}{4} - \frac{45}{4} = 0 \implies -9\lambda = 45 \implies \lambda = -5
$$

Thus, $\lambda = -5$ makes the equation represent a pair of straight lines (namely $(2x - y + 5)(x + y - 1) = 0$).

---

## 3. Area of a Triangle and Collinearity of Three Points

### Intuition and Formula

Given three vertices $(x_1, y_1)$, $(x_2, y_2)$, and $(x_3, y_3)$ in the $xy$-plane, the signed area $D$ of the triangle formed by them is:

$$
D = \frac{1}{2} \begin{vmatrix} x_1 & y_1 & 1 \\ x_2 & y_2 & 1 \\ x_3 & y_3 & 1 \end{vmatrix}
$$

Since geometric area is always non-negative, the actual area of the triangle is $|D|$.

**Collinearity Condition:** Three points $(x_1, y_1)$, $(x_2, y_2)$, and $(x_3, y_3)$ are **collinear** (lie on the same straight line) if and only if the triangle they form has zero area:

$$
D = 0 \iff \begin{vmatrix} x_1 & y_1 & 1 \\ x_2 & y_2 & 1 \\ x_3 & y_3 & 1 \end{vmatrix} = 0
$$

### Step-by-Step Verification

Expanding the determinant along the third column (or first row) gives:

$$
\frac{1}{2}\left[ x_1(y_2 - y_3) - y_1(x_2 - x_3) + 1(x_2 y_3 - x_3 y_2) \right] = \frac{1}{2}\left[ x_1(y_2 - y_3) + x_2(y_3 - y_1) + x_3(y_1 - y_2) \right]
$$

which is the familiar coordinate geometry formula for the area of a triangle. Using row operations like $R_2 \to R_2 - R_1$ and $R_3 \to R_3 - R_1$ turns two entries in the third column into $0$, reducing the $3 \times 3$ determinant immediately to a $2 \times 2$ determinant.

### Example 6: Area of a Triangle Using Row Operations (Easy)

Find the area of the triangle whose vertices are $A(1, 2)$, $B(4, 6)$, and $C(-2, 3)$.

**Idea / Strategy:** Plug the coordinates into $D = \frac{1}{2}\begin{vmatrix} x_1 & y_1 & 1 \\ x_2 & y_2 & 1 \\ x_3 & y_3 & 1 \end{vmatrix}$, use $R_2 \to R_2 - R_1$ and $R_3 \to R_3 - R_1$ to create zeros in Column 3, and take $|D|$.

**Step 1:** Set up the determinant:

$$
D = \frac{1}{2} \begin{vmatrix} 1 & 2 & 1 \\ 4 & 6 & 1 \\ -2 & 3 & 1 \end{vmatrix}
$$

**Step 2:** Apply $R_2 \to R_2 - R_1$ and $R_3 \to R_3 - R_1$:

$$
D = \frac{1}{2} \begin{vmatrix} 1 & 2 & 1 \\ 3 & 4 & 0 \\ -3 & 1 & 0 \end{vmatrix}
$$

**Step 3:** Expand along Column 3:

$$
D = \frac{1}{2} \cdot 1 \begin{vmatrix} 3 & 4 \\ -3 & 1 \end{vmatrix} = \frac{1}{2} [3(1) - 4(-3)] = \frac{1}{2}(3 + 12) = \frac{15}{2}
$$

The area of the triangle is $|D| = \frac{15}{2}$ square units.

### Example 7: Finding an Unknown Coordinate Given the Area (Medium)

Find the values of $k$ if the area of the triangle with vertices $(k, 0)$, $(4, 0)$, and $(0, 2)$ is $4$ square units.

**Idea / Strategy:** Because the determinant formula gives a *signed* area, a given geometric area of $4$ means $D = \pm 4$. Solving only $D = +4$ will miss one valid answer!

**Step 1:** Set $D = \pm 4$:

$$
\frac{1}{2} \begin{vmatrix} k & 0 & 1 \\ 4 & 0 & 1 \\ 0 & 2 & 1 \end{vmatrix} = \pm 4
$$

**Step 2:** Expand along Column 2 (which already has two zeros):

$$
\frac{1}{2} \left[ -2 \begin{vmatrix} k & 1 \\ 4 & 1 \end{vmatrix} \right] = \pm 4
$$

$$
-(k - 4) = \pm 4
$$

**Step 3:** Solve both cases:
- **Case 1:** $-(k - 4) = 4 \implies k - 4 = -4 \implies k = 0$.
- **Case 2:** $-(k - 4) = -4 \implies k - 4 = 4 \implies k = 8$.

Check: Both $(0, 0)$ and $(8, 0)$ are at distance $4$ from $(4, 0)$ along the $x$-axis, giving a base of length $4$ and height $2$, so $\text{Area} = \frac{1}{2}(4)(2) = 4$. Thus, $k = 0$ or $k = 8$.

### Example 8: Proving a Collinearity Condition (JEE Level)

If the three points $(a, b)$, $(a', b')$, and $(a - a', b - b')$ are collinear, prove that $ab' = a'b$.

**Idea / Strategy:** Set the collinearity determinant equal to $0$ and use row operations to eliminate the first two entries of Row 3.

**Step 1:** Write the collinearity condition:

$$
\begin{vmatrix} a & b & 1 \\ a' & b' & 1 \\ a - a' & b - b' & 1 \end{vmatrix} = 0
$$

**Step 2:** Apply $R_3 \to R_3 - R_1 + R_2$:

$$
\begin{vmatrix} a & b & 1 \\ a' & b' & 1 \\ (a - a') - a + a' & (b - b') - b + b' & 1 - 1 + 1 \end{vmatrix} = \begin{vmatrix} a & b & 1 \\ a' & b' & 1 \\ 0 & 0 & 1 \end{vmatrix} = 0
$$

**Step 3:** Expand along Row 3:

$$
1 \cdot (ab' - a'b) = 0 \implies ab' = a'b
$$

Hence proved.

---

## 4. Equation of a Straight Line Passing Through Two Points

![A straight line g passing through two distinct points P and Q.](assets/two-points-line.webp)
*Figure: A unique straight line is determined by two distinct points, and any third point on the line satisfies the zero-area determinant equation.*

### Intuition and Formula

Suppose we want the equation of the straight line passing through two distinct points $(x_1, y_1)$ and $(x_2, y_2)$. Any arbitrary point $(x, y)$ lies on this line if and only if $(x, y)$, $(x_1, y_1)$, and $(x_2, y_2)$ are collinear. Setting the collinearity determinant equal to zero immediately gives the equation of the line:

$$
\begin{vmatrix} x & y & 1 \\ x_1 & y_1 & 1 \\ x_2 & y_2 & 1 \end{vmatrix} = 0
$$

**Edge-case check:** The two given points must be distinct, i.e., $(x_1, y_1) \neq (x_2, y_2)$. If they were identical, Row 2 and Row 3 would be identical and the determinant would be $0$ for every $(x, y)$ in the plane.

### Example 9: Equation of a Line Through Two Given Points (Easy)

Find the equation of the straight line passing through $(1, 3)$ and $(4, -2)$ using determinants.

**Idea / Strategy:** Substitute $(x_1, y_1) = (1, 3)$ and $(x_2, y_2) = (4, -2)$ into the two-point determinant equation and expand along Row 1.

**Step 1:** Set up the determinant equation:

$$
\begin{vmatrix} x & y & 1 \\ 1 & 3 & 1 \\ 4 & -2 & 1 \end{vmatrix} = 0
$$

**Step 2:** Expand along Row 1:

$$
x(3 - (-2)) - y(1 - 4) + 1(-2 - 12) = 0
$$

$$
5x + 3y - 14 = 0
$$

Check: Substituting $(1, 3)$ gives $5(1) + 3(3) - 14 = 0$, and substituting $(4, -2)$ gives $5(4) + 3(-2) - 14 = 0$.

### Example 10: Finding the Line Equation and Testing a Third Point (Medium)

Using determinants, find the equation of the line joining $A(2, -1)$ and $B(5, 8)$, and find $k$ if the point $C(k, 2)$ lies on this line.

**Idea / Strategy:** First obtain the linear equation in $x$ and $y$ by expanding $\begin{vmatrix} x & y & 1 \\ 2 & -1 & 1 \\ 5 & 8 & 1 \end{vmatrix} = 0$, then substitute $(x, y) = (k, 2)$.

**Step 1:** Write the determinant equation:

$$
\begin{vmatrix} x & y & 1 \\ 2 & -1 & 1 \\ 5 & 8 & 1 \end{vmatrix} = 0
$$

**Step 2:** Expand along Row 1:

$$
x(-1 - 8) - y(2 - 5) + 1(16 - (-5)) = 0
$$

$$
-9x + 3y + 21 = 0
$$

Divide by $-3$:

$$
3x - y - 7 = 0
$$

**Step 3:** Substitute $C(k, 2)$ into $3x - y - 7 = 0$:

$$
3k - 2 - 7 = 0 \implies 3k = 9 \implies k = 3
$$

Thus, the equation of the line is $3x - y - 7 = 0$ and $k = 3$.

---

## Quick Formula Summary

| Concept | Formula | Condition / Domain |
| :--- | :--- | :--- |
| Concurrency or parallelism of three lines $a_i x + b_i y + c_i = 0$ | $\begin{vmatrix} a_1 & b_1 & c_1 \\ a_2 & b_2 & c_2 \\ a_3 & b_3 & c_3 \end{vmatrix} = 0$ | Necessary condition for consistency; not sufficient if all three lines are parallel |
| Pair of straight lines $ax^2 + 2hxy + by^2 + 2gx + 2fy + c = 0$ | $\begin{vmatrix} a & h & g \\ h & b & f \\ g & f & c \end{vmatrix} = abc + 2fgh - af^2 - bg^2 - ch^2 = 0$ | $h, g, f$ are half the coefficients of $xy, x, y$ respectively |
| Area of triangle with vertices $(x_r, y_r)$ ($r = 1, 2, 3$) | $D = \frac{1}{2} \begin{vmatrix} x_1 & y_1 & 1 \\ x_2 & y_2 & 1 \\ x_3 & y_3 & 1 \end{vmatrix}$ | Geometric area is $\lvert D \rvert$; set $D = \pm A$ when solving for unknown coordinates |
| Collinearity of three points $(x_r, y_r)$ ($r = 1, 2, 3$) | $\begin{vmatrix} x_1 & y_1 & 1 \\ x_2 & y_2 & 1 \\ x_3 & y_3 & 1 \end{vmatrix} = 0$ | Equivalent to $D = 0$ |
| Line passing through $(x_1, y_1)$ and $(x_2, y_2)$ | $\begin{vmatrix} x & y & 1 \\ x_1 & y_1 & 1 \\ x_2 & y_2 & 1 \end{vmatrix} = 0$ | $(x_1, y_1) \neq (x_2, y_2)$ |

---

## Common Mistakes and JEE Traps

1. **Treating $\Delta = 0$ as sufficient for concurrency of three lines:**
   - **Wrong:** "Since $\Delta = 0$, the three lines must intersect at a single point."
   - **Right:** $\Delta = 0$ means the three lines are **either concurrent or all three parallel**. Always verify that the lines are not all parallel and distinct before concluding the system is consistent.

2. **Forgetting the factor of $2$ in $2h$, $2g$, $2f$ for a pair of straight lines:**
   - **Wrong:** Using $h = 6$, $g = 4$, $f = -2$ directly from $ax^2 + 6xy + by^2 + 4x - 2y + c = 0$.
   - **Right:** The general equation has $2hxy + 2gx + 2fy$, so you must divide those coefficients by $2$ ($h = 3$, $g = 2$, $f = -1$) before placing them into $\begin{vmatrix} a & h & g \\ h & b & f \\ g & f & c \end{vmatrix} = 0$.

3. **Dropping the $\pm$ sign in triangle area problems:**
   - **Wrong:** Setting $D = A$ only when finding an unknown coordinate from a given area $A$.
   - **Right:** The determinant $D$ can be positive or negative depending on the orientation (clockwise vs. counterclockwise) of the vertices, so always solve $D = \pm A$.

---

## Quick Check (Try It Yourself)

**Question 1:** Find the value of $m$ so that the lines $x - y + 1 = 0$, $2x + y - 4 = 0$, and $mx - 2y + 5 = 0$ are concurrent.

<details>
<summary>Show Answer & Explanation</summary>

Set the determinant of coefficients equal to $0$:

$$\begin{vmatrix} 1 & -1 & 1 \\ 2 & 1 & -4 \\ m & -2 & 5 \end{vmatrix} = 0$$

Expanding along Row 1:

$$1(5 - 8) - (-1)(10 + 4m) + 1(-4 - m) = 0$$

$$-3 + 10 + 4m - 4 - m = 0 \implies 3m + 3 = 0 \implies m = -1$$

Since the first two lines have slopes $1$ and $-2$, they are not parallel. Hence $m = -1$.

</details>

**Question 2:** Find $c$ if $x^2 - 3xy + 2y^2 + 2x - 3y + c = 0$ represents a pair of straight lines.

<details>
<summary>Show Answer & Explanation</summary>

Here $a = 1$, $h = -\frac{3}{2}$, $b = 2$, $g = 1$, $f = -\frac{3}{2}$, and $c = c$.

Using $abc + 2fgh - af^2 - bg^2 - ch^2 = 0$:

$$1(2)(c) + 2\left(-\frac{3}{2}\right)(1)\left(-\frac{3}{2}\right) - 1\left(-\frac{3}{2}\right)^2 - 2(1)^2 - c\left(-\frac{3}{2}\right)^2 = 0$$

$$2c + \frac{9}{2} - \frac{9}{4} - 2 - \frac{9c}{4} = 0$$

$$-\frac{c}{4} + \frac{1}{4} = 0 \implies c = 1$$

</details>

**Question 3:** Using determinants, find the equation of the straight line passing through $(0, 4)$ and $(-2, 0)$.

<details>
<summary>Show Answer & Explanation</summary>

Set up the two-point determinant equation:

$$\begin{vmatrix} x & y & 1 \\ 0 & 4 & 1 \\ -2 & 0 & 1 \end{vmatrix} = 0$$

Expanding along Row 1:

$$x(4 - 0) - y(0 + 2) + 1(0 + 8) = 0$$

$$4x - 2y + 8 = 0 \implies 2x - y + 4 = 0$$

</details>

