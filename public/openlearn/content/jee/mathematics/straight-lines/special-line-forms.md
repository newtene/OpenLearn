# Parallel, Perpendicular, Normal, Parametric, and Determinant Forms

## Introduction

When you know the general equation of a straight line, $ax + by + c = 0$, you already have a universal way to describe any line on the coordinate plane. However, in JEE Mathematics, solving problems with just the general form or slope-intercept form ($y = mx + c$) can turn simple geometry into messy algebra. Imagine trying to find the points on a curve at a fixed distance $r$ from a given point, or writing the equation of a line when you only know its perpendicular distance from the origin.

This is where **special forms of a straight line** become essential. Each form is a specialized tool built for a specific geometric situation:

- **Parallel and Perpendicular Templates** let you write related lines in one step without solving for slopes and intercepts from scratch.
- **Normal Form** describes a line using its perpendicular distance $p$ from the origin and the angle $\alpha$ that perpendicular makes with the positive $x$-axis.
- **Parametric (Distance) Form** tracks points along a line using a starting point $(h, k)$, a direction angle $\theta$, and a signed distance $r$.
- **Determinant Form** expresses collinearity and two-point lines cleanly, making geometric properties like medians and parallel lines through a vertex effortless to write.

**Prerequisites:** Before diving in, you should be comfortable with the slope of a line ($m = \tan\theta = \frac{y_2 - y_1}{x_2 - x_1}$), the parallel and perpendicular slope conditions ($m_1 = m_2$ and $m_1 m_2 = -1$), the general linear equation $ax + by + c = 0$, and basic $3 \times 3$ determinant expansion.

---

## Lines Parallel and Perpendicular to a Given Line

When a line is given in general form $ax + by + c = 0$ (where $a$ and $b$ are not both zero), its slope is $m = -\frac{a}{b}$ (provided $b \ne 0$). Instead of converting to $y = mx + c$, finding the new slope, and converting back, we can write parallel and perpendicular lines directly by adjusting the coefficients of $x$ and $y$.

![Graph showing parallel lines with identical slopes and perpendicular lines with negative reciprocal slopes](assets/parallel-perpendicular-lines.webp)
*Figure: Parallel lines share identical slopes, while perpendicular lines have slopes that are negative reciprocals of each other.*

### Parallel Line Template

**Intuition:** Two non-vertical lines are parallel when they have the exact same steepness (slope). Since the slope of $ax + by + c = 0$ depends only on the ratio $-\frac{a}{b}$, keeping the $ax + by$ part identical and changing only the constant shifts the line without tilting it.

**Formula:** Any line parallel to $ax + by + c = 0$ has the form:

$$
ax + by + \lambda = 0
$$

where $\lambda$ is a real parameter determined by an extra condition (such as passing through a given point).

**Derivation:**
1. For $b \ne 0$, the slope of $ax + by + c = 0$ is $m_1 = -\frac{a}{b}$.
2. A parallel line must have slope $m_2 = m_1 = -\frac{a}{b}$, so its equation is $y = -\frac{a}{b}x + d$, which rearranges to $ax + by - bd = 0$. Setting $\lambda = -bd$ gives $ax + by + \lambda = 0$.
3. **Edge cases:** If $b = 0$ ($a \ne 0$), the line $ax + c = 0$ is vertical (parallel to the $y$-axis), and $ax + \lambda = 0$ is also vertical. If $a = 0$ ($b \ne 0$), the line $by + c = 0$ is horizontal (parallel to the $x$-axis), and $by + \lambda = 0$ is also horizontal.

### Perpendicular Line Template

**Intuition:** To rotate a line by $90^\circ$, its slope $m$ must become its negative reciprocal $-\frac{1}{m}$. In the general equation $ax + by + c = 0$, swapping the coefficients $a$ and $b$ and flipping the sign between them achieves this negative-reciprocal flip automatically.

**Formula:** Any line perpendicular to $ax + by + c = 0$ has the form:

$$
bx - ay + k = 0
$$

where $k$ is a real parameter determined by an extra condition.

**Derivation:**
1. For $a \ne 0$ and $b \ne 0$, the slope of $ax + by + c = 0$ is $m_1 = -\frac{a}{b}$.
2. The slope of $bx - ay + k = 0$ is $m_2 = -\frac{b}{-a} = \frac{b}{a}$.
3. Multiplying the slopes gives $m_1 m_2 = \left(-\frac{a}{b}\right)\left(\frac{b}{a}\right) = -1$, confirming they are perpendicular.
4. **Edge cases:** If $b = 0$ (vertical line $ax + c = 0$), the template gives $-ay + k = 0$, a horizontal line. If $a = 0$ (horizontal line $by + c = 0$), the template gives $bx + k = 0$, a vertical line. The template works even when slopes are $0$ or undefined!

### Example 1: Finding an Unknown Coefficient for Perpendicular Lines (Easy)

If $x + 4y - 5 = 0$ and $4x + ky + 7 = 0$ are two perpendicular lines, find the value of $k$.

**Idea / Strategy:** Use the perpendicular slope condition $m_1 m_2 = -1$ (or match coefficients with the perpendicular template $bx - ay + c = 0$).

**Step 1: Find the slopes of both lines.**
For $x + 4y - 5 = 0$:

$$
m_1 = -\frac{1}{4}
$$

For $4x + ky + 7 = 0$ (noting $k \ne 0$, since if $k = 0$ the second line is vertical, $4x + 7 = 0$, which cannot be perpendicular to a slanted line):

$$
m_2 = -\frac{4}{k}
$$

**Step 2: Apply the perpendicularity condition.**
Since the two lines are perpendicular, $m_1 m_2 = -1$:

$$
\left(-\frac{1}{4}\right) \cdot \left(-\frac{4}{k}\right) = -1
$$

$$
\frac{1}{k} = -1 \implies k = -1
$$

*(Quick check using the template: A line perpendicular to $x + 4y - 5 = 0$ is $4x - y + c = 0$. Comparing the $y$-coefficient with $4x + ky + 7 = 0$ immediately gives $k = -1$.)*

### Example 2: Area of a Triangle Bounded by Perpendicular Lines and the $y$-Axis (Medium)

A line $L$ passes through the points $(1, 1)$ and $(0, 2)$, and another line $M$ which is perpendicular to $L$ passes through the point $\left(0, -\frac{1}{2}\right)$. Find the area of the triangle formed by these lines with the $y$-axis.

**Idea / Strategy:** Find the equations of $L$ and $M$, determine where each meets the $y$-axis to get the base of the triangle, and find the $x$-coordinate of their intersection point to get the height.

**Step 1: Find the equation of line $L$.**
The slope of $L$ passing through $(1, 1)$ and $(0, 2)$ is:

$$
m_L = \frac{2 - 1}{0 - 1} = -1
$$

Using point-slope form at $(1, 1)$:

$$
y - 1 = -1(x - 1) \implies y = -x + 2
$$

**Step 2: Find the equation of line $M$.**
Since $M \perp L$, its slope is $m_M = -\frac{1}{m_L} = 1$. Since $M$ passes through $P\left(0, -\frac{1}{2}\right)$ (its $y$-intercept is $-\frac{1}{2}$):

$$
y = x - \frac{1}{2}
$$

**Step 3: Find the vertices of the triangle.**
- Line $L$ meets the $y$-axis ($x = 0$) at $Q(0, 2)$.
- Line $M$ meets the $y$-axis ($x = 0$) at $P\left(0, -\frac{1}{2}\right)$.
- To find their intersection point $R$, equate $y$ from both equations:

$$
-x + 2 = x - \frac{1}{2} \implies 2x = \frac{5}{2} \implies x = \frac{5}{4}
$$

Substituting $x = \frac{5}{4}$ into $y = -x + 2$ gives $y = \frac{3}{4}$, so $R = \left(\frac{5}{4}, \frac{3}{4}\right)$.

**Step 4: Compute the area of $\triangle PQR$.**
The base $PQ$ lies along the $y$-axis, so its length is:

$$
PQ = 2 - \left(-\frac{1}{2}\right) = \frac{5}{2}
$$

The height from $R\left(\frac{5}{4}, \frac{3}{4}\right)$ perpendicular to the $y$-axis is $|x_R| = \frac{5}{4}$. Therefore:

$$
\text{Area of } \triangle PQR = \frac{1}{2} \times PQ \times |x_R| = \frac{1}{2} \times \frac{5}{2} \times \frac{5}{4} = \frac{25}{16}\text{ sq. units}
$$

### Example 3: Condition for a Family Line to be Parallel to the $y$-Axis (Easy-Medium)

If the straight line $3x + 4y + 5 - k(x + y + 3) = 0$ is parallel to the $y$-axis, find the value of $k$.

**Idea / Strategy:** Collect the coefficients of $x$ and $y$. A line $Ax + By + C = 0$ is parallel to the $y$-axis if and only if the coefficient of $y$ is zero ($B = 0$) while the coefficient of $x$ is non-zero ($A \ne 0$).

**Step 1: Rewrite in standard general form $Ax + By + C = 0$.**

$$
(3 - k)x + (4 - k)y + (5 - 3k) = 0
$$

**Step 2: Apply the vertical-line condition.**
For the line to be parallel to the $y$-axis, the coefficient of $y$ must be $0$:

$$
4 - k = 0 \implies k = 4
$$

**Step 3: Verify the non-degeneracy condition.**
At $k = 4$, the coefficient of $x$ is $3 - 4 = -1 \ne 0$, and the equation becomes $-x - 7 = 0$, or $x = -7$, which is a valid line parallel to the $y$-axis.

---

## Normal Form

Suppose you drop a perpendicular from the origin $O(0, 0)$ onto a straight line, hitting the line at point $N$. Instead of knowing two points or a slope, you are given two geometric facts about this perpendicular segment $ON$:
1. Its length is $p > 0$.
2. It makes an angle $\alpha$ ($0 \le \alpha < 2\pi$) measured counterclockwise from the positive $x$-axis.

![Diagram illustrating the normal form of a line using the perpendicular distance from the origin and its angle](assets/normal-form-line.webp)
*Figure: Geometric representation of the normal form of a line using the perpendicular from the origin.*

**Formula:** The equation of the line in **Normal Form** is:

$$
x\cos\alpha + y\sin\alpha = p \quad (p > 0,\ 0 \le \alpha < 2\pi)
$$

**Derivation:**
1. Let the line intersect the $x$-axis at $A(a, 0)$ and the $y$-axis at $B(0, b)$ (assuming it is not parallel to either axis).
2. In right-angled $\triangle ONA$ (right-angled at $N$), $\cos\alpha = \frac{ON}{OA} = \frac{p}{a}$, so $a = \frac{p}{\cos\alpha}$.
3. In right-angled $\triangle ONB$, the angle $\angle NOB = 90^\circ - \alpha$, so $\cos(90^\circ - \alpha) = \sin\alpha = \frac{ON}{OB} = \frac{p}{b}$, which gives $b = \frac{p}{\sin\alpha}$.
4. Substituting these intercepts into the intercept form $\frac{x}{a} + \frac{y}{b} = 1$:

$$
\frac{x}{p / \cos\alpha} + \frac{y}{p / \sin\alpha} = 1 \implies x\cos\alpha + y\sin\alpha = p
$$

**Converting General Form to Normal Form:**
Given $ax + by + c = 0$:
1. Move the constant $c$ to the right-hand side: $ax + by = -c$.
2. Make the right-hand side **positive** (multiply the entire equation by $-1$ if $-c < 0$).
3. Divide every term by $\sqrt{a^2 + b^2}$. The resulting coefficients of $x$ and $y$ are $\cos\alpha$ and $\sin\alpha$, and the positive right-hand side is $p = \frac{|c|}{\sqrt{a^2 + b^2}}$.

### Example 4: Normal Form with Triangle Area Constraint (Medium)

Find the equation of the straight line on which the perpendicular from the origin makes an angle of $30^\circ$ with the positive $x$-axis and which forms a triangle of area $\frac{50}{\sqrt{3}}$ sq. units with the coordinate axes.

**Idea / Strategy:** Express the $x$- and $y$-intercepts in terms of the perpendicular distance $p$, write the triangle area in terms of $p$, solve for $p > 0$, and substitute into $x\cos\alpha + y\sin\alpha = p$.

**Step 1: Express the intercepts $a$ and $b$ in terms of $p$.**
Let $ON = p > 0$, $OA = a$, and $OB = b$, where $N$ is the foot of the perpendicular from the origin $O$ to the line. Given $\angle NOA = 30^\circ$, we have $\angle NOB = 90^\circ - 30^\circ = 60^\circ$.
- In right $\triangle ONA$:

$$
\cos 30^\circ = \frac{ON}{OA} = \frac{p}{a} \implies \frac{\sqrt{3}}{2} = \frac{p}{a} \implies a = \frac{2p}{\sqrt{3}}
$$

- In right $\triangle ONB$:

$$
\cos 60^\circ = \frac{ON}{OB} = \frac{p}{b} \implies \frac{1}{2} = \frac{p}{b} \implies b = 2p
$$

**Step 2: Use the area of $\triangle OAB$ to find $p$.**

$$
\text{Area of } \triangle OAB = \frac{1}{2}ab = \frac{1}{2}\left(\frac{2p}{\sqrt{3}}\right)(2p) = \frac{2p^2}{\sqrt{3}}
$$

Equating this to the given area $\frac{50}{\sqrt{3}}$:

$$
\frac{2p^2}{\sqrt{3}} = \frac{50}{\sqrt{3}} \implies p^2 = 25 \implies p = 5 \quad (\text{since } p > 0)
$$

**Step 3: Write the equation of the line.**
Using $x\cos\alpha + y\sin\alpha = p$ with $\alpha = 30^\circ$ and $p = 5$:

$$
x\cos 30^\circ + y\sin 30^\circ = 5
$$

$$
x\left(\frac{\sqrt{3}}{2}\right) + y\left(\frac{1}{2}\right) = 5 \implies \sqrt{3}x + y = 10
$$

---

## Parametric Form (Distance Form)

Suppose a straight line passes through a fixed point $A(h, k)$ and makes an angle $\theta$ ($0 \le \theta < \pi$) with the positive $x$-axis. If you want to move along this line by a specific distance to reach another point $P(x, y)$, parametric form is the cleanest tool in coordinate geometry.

**Formula:** The equation of the line in **Parametric Form** is:

$$
\frac{x - h}{\cos\theta} = \frac{y - k}{\sin\theta} = r
$$

where any point $P$ on the line has coordinates:

$$
P = (h + r\cos\theta,\ k + r\sin\theta)
$$

and $|r|$ is the **distance** of $P$ from the fixed point $A(h, k)$.

**Derivation:**
1. Draw horizontal and vertical lines through $A(h, k)$ and $P(x, y)$ to form a right-angled triangle with hypotenuse $AP = |r|$.
2. Let $r$ be the signed distance from $A$ to $P$ ($r > 0$ in the direction of increasing angle $\theta$, and $r < 0$ in the opposite direction).
3. Then the horizontal displacement is $x - h = r\cos\theta$ and the vertical displacement is $y - k = r\sin\theta$.
4. Dividing by $\cos\theta$ and $\sin\theta$ respectively (assuming $\theta \ne 0, 90^\circ$) gives $\frac{x - h}{\cos\theta} = \frac{y - k}{\sin\theta} = r$.
5. **Edge cases:** Even when $\theta = 0^\circ$ ($\sin\theta = 0$) or $\theta = 90^\circ$ ($\cos\theta = 0$), the coordinate form $(h + r\cos\theta, k + r\sin\theta)$ remains valid without division by zero!

### Example 5: Distance Along a Line to Another Line (Medium)

A line passes through the point $A(2, 3)$ and makes an angle of $45^\circ$ with the positive $x$-axis. If this line meets the line $x + y + 1 = 0$ at point $P$, find the distance $AP$.

**Idea / Strategy:** Write the coordinates of $P$ in parametric form $(2 + r\cos 45^\circ, 3 + r\sin 45^\circ)$, substitute them into $x + y + 1 = 0$ to solve for $r$, and take $|r|$ for the distance $AP$.

**Step 1: Write the parametric coordinates of $P$.**
Here $(h, k) = (2, 3)$ and $\theta = 45^\circ$:

$$
\frac{x - 2}{\cos 45^\circ} = \frac{y - 3}{\sin 45^\circ} = r
$$

So any point $P$ at signed distance $r$ from $A(2, 3)$ is:

$$
P = \left(2 + \frac{r}{\sqrt{2}},\ 3 + \frac{r}{\sqrt{2}}\right)
$$

**Step 2: Substitute $P$ into $x + y + 1 = 0$.**

$$
\left(2 + \frac{r}{\sqrt{2}}\right) + \left(3 + \frac{r}{\sqrt{2}}\right) + 1 = 0
$$

$$
6 + \frac{2r}{\sqrt{2}} = 0 \implies 6 + \sqrt{2}\,r = 0
$$

$$
r = -\frac{6}{\sqrt{2}} = -3\sqrt{2}
$$

**Step 3: Find the distance $AP$.**
The negative sign simply means $P$ lies on the opposite side of $A$ relative to the $45^\circ$ ray. The distance is:

$$
AP = |r| = 3\sqrt{2}
$$

### Example 6: Product of Intercepted Segments on a Pair of Lines (JEE Level)

A straight line through $P(-2, -3)$ cuts the pair of straight lines $x^2 + 3y^2 + 4xy - 8x - 6y - 9 = 0$ in $Q$ and $R$. Find the equations of the line if $PQ \cdot PR = 20$.

**Idea / Strategy:** Whenever a problem asks for $PQ \cdot PR$, $PQ + PR$, or $\frac{1}{PQ} + \frac{1}{PR}$ from a fixed point $P$, substitute the parametric coordinates $(h + r\cos\theta, k + r\sin\theta)$ into the curve equation. This produces a quadratic in $r$ whose roots $r_1, r_2$ are the signed distances $PQ$ and $PR$, allowing you to use Vieta's formulas ($r_1 r_2 = \frac{c}{a}$) directly.

**Step 1: Write the parametric equation of the line through $P(-2, -3)$.**

$$
\frac{x + 2}{\cos\theta} = \frac{y + 3}{\sin\theta} = r \implies x = r\cos\theta - 2,\quad y = r\sin\theta - 3
$$

**Step 2: Substitute into $x^2 + 3y^2 + 4xy - 8x - 6y - 9 = 0$.**
We only need the coefficient of $r^2$ and the constant term (since $PQ \cdot PR = |r_1 r_2|$):
- From $x^2$: $r^2\cos^2\theta + (\text{linear in } r) + 4$
- From $3y^2$: $3r^2\sin^2\theta + (\text{linear in } r) + 27$
- From $4xy$: $4r^2\sin\theta\cos\theta + (\text{linear in } r) + 24$
- From $-8x$: $(\text{linear in } r) + 16$
- From $-6y$: $(\text{linear in } r) + 18$
- Constant term: $-9$

Summing the $r^2$ coefficients and constant terms:

$$
r^2(\cos^2\theta + 4\sin\theta\cos\theta + 3\sin^2\theta) + (\text{linear term in } r) + (4 + 27 + 24 + 16 + 18 - 9) = 0
$$

$$
r^2(\cos^2\theta + 4\sin\theta\cos\theta + 3\sin^2\theta) + (\text{linear term in } r) + 80 = 0
$$

**Step 3: Use the product of roots $r_1 r_2 = PQ \cdot PR = 20$.**
By Vieta's formulas, the product of the roots is:

$$
r_1 r_2 = \frac{80}{\cos^2\theta + 4\sin\theta\cos\theta + 3\sin^2\theta}
$$

Setting $r_1 r_2 = 20$:

$$
\frac{80}{\cos^2\theta + 4\sin\theta\cos\theta + 3\sin^2\theta} = 20 \implies \cos^2\theta + 4\sin\theta\cos\theta + 3\sin^2\theta = 4
$$

**Step 4: Solve the homogeneous trigonometric equation for $\tan\theta$.**
Replace $4$ with $4(\cos^2\theta + \sin^2\theta)$:

$$
\cos^2\theta + 4\sin\theta\cos\theta + 3\sin^2\theta = 4\cos^2\theta + 4\sin^2\theta
$$

$$
\sin^2\theta - 4\sin\theta\cos\theta + 3\cos^2\theta = 0
$$

Factoring:

$$
(\sin\theta - \cos\theta)(\sin\theta - 3\cos\theta) = 0
$$

Check if $\cos\theta = 0$ is possible: if $\cos\theta = 0$, then $\sin^2\theta = 1$, which gives $1 = 0$ (impossible). Thus $\cos\theta \ne 0$, and we get:

$$
\tan\theta = 1 \quad \text{or} \quad \tan\theta = 3
$$

**Step 5: Write the equations of the lines through $P(-2, -3)$.**
- For $\tan\theta = 1$: $y + 3 = 1(x + 2) \implies x - y = 1$.
- For $\tan\theta = 3$: $y + 3 = 3(x + 2) \implies 3x - y + 3 = 0$.

---

## Lines in Determinant Form

Three points $(x, y)$, $(x_1, y_1)$, and $(x_2, y_2)$ lie on the same straight line if and only if the triangle they form has zero area. Using the determinant formula for the area of a triangle, we immediately get the **Determinant Form** of a straight line.

**Formula:** The equation of the straight line passing through two distinct points $(x_1, y_1)$ and $(x_2, y_2)$ is:

$$
\begin{vmatrix} x & y & 1 \\ x_1 & y_1 & 1 \\ x_2 & y_2 & 1 \end{vmatrix} = 0
$$

**Derivation:**
The area of the triangle with vertices $(x, y)$, $(x_1, y_1)$, and $(x_2, y_2)$ is $\frac{1}{2}\left|\det\begin{pmatrix} x & y & 1 \\ x_1 & y_1 & 1 \\ x_2 & y_2 & 1 \end{pmatrix}\right|$. A point $(x, y)$ lies on the line joining $(x_1, y_1)$ and $(x_2, y_2)$ if and only if this area is zero, which gives the determinant equation directly. Expanding along the first row yields $(y_1 - y_2)x - (x_1 - x_2)y + (x_1 y_2 - x_2 y_1) = 0$, a linear equation in $x$ and $y$.

**Why use it?** Determinant properties (like splitting a row or subtracting one row from another) allow you to express geometric lines in a triangle such as medians or lines parallel to a side in terms of the vertices' determinants without expanding anything!

### Example 7: Equation of a Median in Determinant Form (Medium)

In $\triangle ABC$ with vertices $A(x_1, y_1)$, $B(x_2, y_2)$, and $C(x_3, y_3)$, find the equation of the median through $A(x_1, y_1)$ in determinant form.

**Idea / Strategy:** The median through $A$ passes through $A(x_1, y_1)$ and the midpoint $M$ of $BC$. Write the two-point determinant for $AM$, then use row-splitting properties of determinants to express it cleanly.

**Step 1: Find the midpoint $M$ of side $BC$.**

$$M = \left(\frac{x_2 + x_3}{2},\ \frac{y_2 + y_3}{2}\right)$$

**Step 2: Write the determinant form of line $AM$.**
For any point $P(x, y)$ on the median $AM$:

$$\begin{vmatrix} x & y & 1 \\ x_1 & y_1 & 1 \\ \frac{x_2 + x_3}{2} & \frac{y_2 + y_3}{2} & 1 \end{vmatrix} = 0$$

**Step 3: Simplify using determinant properties.**
Multiply the third row by $2$ (which multiplies the determinant by $2$, leaving the $= 0$ equation unchanged):

$$\begin{vmatrix} x & y & 1 \\ x_1 & y_1 & 1 \\ x_2 + x_3 & y_2 + y_3 & 2 \end{vmatrix} = 0$$

Now split the third row as $(x_2, y_2, 1) + (x_3, y_3, 1)$:

$$\begin{vmatrix} x & y & 1 \\ x_1 & y_1 & 1 \\ x_2 & y_2 & 1 \end{vmatrix} + \begin{vmatrix} x & y & 1 \\ x_1 & y_1 & 1 \\ x_3 & y_3 & 1 \end{vmatrix} = 0$$

### Example 8: Line Through a Vertex Parallel to the Opposite Base in Determinant Form (JEE Level)

In $\triangle ABC$ with vertices $A(x_1, y_1)$, $B(x_2, y_2)$, and $C(x_3, y_3)$, find the equation of the line through $A$ and parallel to the base $BC$, where $D(a, b)$ is a point on the line such that $ABCD$ forms a parallelogram.

**Idea / Strategy:** Use the parallelogram property that diagonals $AC$ and $BD$ bisect each other to find $(a, b)$ in terms of the triangle's vertices, write the determinant for line $AD$, and simplify using row operations.

**Step 1: Find the coordinates of $D(a, b)$.**
Since $ABCD$ is a parallelogram (with $AD \parallel BC$ and $AB \parallel DC$), the midpoint of diagonal $BD$ coincides with the midpoint of diagonal $AC$:

$$\left(\frac{a + x_2}{2},\ \frac{b + y_2}{2}\right) = \left(\frac{x_1 + x_3}{2},\ \frac{y_1 + y_3}{2}\right)$$

Equating coordinates gives:

$$a = x_1 + x_3 - x_2, \qquad b = y_1 + y_3 - y_2$$

**Step 2: Write the determinant form of line $AD$.**

$$\begin{vmatrix} x & y & 1 \\ x_1 & y_1 & 1 \\ x_1 + x_3 - x_2 & y_1 + y_3 - y_2 & 1 \end{vmatrix} = 0$$

**Step 3: Simplify using row operations.**
Apply $R_3 \to R_3 - R_2$:

$$\begin{vmatrix} x & y & 1 \\ x_1 & y_1 & 1 \\ x_3 - x_2 & y_3 - y_2 & 0 \end{vmatrix} = 0$$

Since $(x_3 - x_2, y_3 - y_2, 0) = (x_3, y_3, 1) - (x_2, y_2, 1)$, splitting the third row gives:

$$\begin{vmatrix} x & y & 1 \\ x_1 & y_1 & 1 \\ x_3 & y_3 & 1 \end{vmatrix} - \begin{vmatrix} x & y & 1 \\ x_1 & y_1 & 1 \\ x_2 & y_2 & 1 \end{vmatrix} = 0$$

---

## Quick Formula Summary

| Concept | Formula | Condition / Domain |
| :--- | :--- | :--- |
| **Line Parallel to $ax + by + c = 0$** | $ax + by + \lambda = 0$ | $\lambda \in \mathbb{R}$, $(a, b) \ne (0, 0)$ |
| **Line Perpendicular to $ax + by + c = 0$** | $bx - ay + k = 0$ | $k \in \mathbb{R}$, $(a, b) \ne (0, 0)$ |
| **Normal Form** | $x\cos\alpha + y\sin\alpha = p$ | $p > 0$, $0 \le \alpha < 2\pi$ |
| **Parametric (Distance) Form** | $\frac{x - h}{\cos\theta} = \frac{y - k}{\sin\theta} = r$ | Point $(h + r\cos\theta, k + r\sin\theta)$ at distance $\|r\|$ from $(h, k)$ |
| **Determinant Form (Two Points)** | $\begin{vmatrix} x & y & 1 \\ x_1 & y_1 & 1 \\ x_2 & y_2 & 1 \end{vmatrix} = 0$ | $(x_1, y_1) \ne (x_2, y_2)$ |

---

## Common Mistakes and JEE Traps

| Common Mistake (Wrong) | Correct Approach (Right) |
| :--- | :--- |
| **1. Negative $p$ in Normal Form:** Writing $3x + 4y = -10 \implies \frac{3}{5}x + \frac{4}{5}y = -2$ and calling $p = -2$. | **Always make the RHS positive first:** Multiply by $-1$ to get $-3x - 4y = 10$, then divide by $5$ to get $-\frac{3}{5}x - \frac{4}{5}y = 2$, so $p = 2 > 0$. |
| **2. Treating $r$ as always positive in Parametric Form:** Assuming $r > 0$ when solving for an intersection point. | **$r$ is a signed distance:** $r$ can be positive or negative depending on which side of $(h, k)$ the point lies. The actual distance is $\|r\|$. |
| **3. Using $m_1 m_2 = -1$ blindly when a line is vertical:** Concluding no perpendicular exists when a slope is undefined. | **Use the general perpendicular template $bx - ay + k = 0$:** It handles vertical lines ($b = 0$) and horizontal lines ($a = 0$) seamlessly without division by zero. |
| **4. Forgetting $A \ne 0$ when making a line parallel to the $y$-axis:** Only setting the $y$-coefficient to $0$ without checking if the $x$-coefficient also vanishes. | **Check both coefficients:** For $Ax + By + C = 0$ to be parallel to the $y$-axis, you need $B = 0$ **and** $A \ne 0$. |

---

## Quick Check (Try It Yourself)

**Question 1:** Find the equation of the line perpendicular to $3x - 5y + 8 = 0$ and passing through $(2, -1)$.

<details>
<summary>Show Answer & Explanation</summary>

Any line perpendicular to $3x - 5y + 8 = 0$ has the form:

$$-5x - 3y + k = 0 \quad \text{or} \quad 5x + 3y + k' = 0$$

Since it passes through $(2, -1)$:

$$5(2) + 3(-1) + k' = 0 \implies 10 - 3 + k' = 0 \implies k' = -7$$

Hence, the required equation is **$5x + 3y - 7 = 0$**.

</details>

**Question 2:** Convert the line $\sqrt{3}x + y + 6 = 0$ into normal form and state the values of $p$ and $\alpha$.

<details>
<summary>Show Answer & Explanation</summary>

First move the constant to the right-hand side and make it positive:

$$\sqrt{3}x + y = -6 \implies -\sqrt{3}x - y = 6$$

Divide both sides by $\sqrt{(-\sqrt{3})^2 + (-1)^2} = \sqrt{3 + 1} = 2$:

$$-\frac{\sqrt{3}}{2}x - \frac{1}{2}y = 3$$

Comparing with $x\cos\alpha + y\sin\alpha = p$, we get $p = 3$, $\cos\alpha = -\frac{\sqrt{3}}{2}$, and $\sin\alpha = -\frac{1}{2}$. Since both $\cos\alpha$ and $\sin\alpha$ are negative, $\alpha$ lies in the third quadrant:

$$\alpha = 180^\circ + 30^\circ = 210^\circ \quad \left(\text{or } \frac{7\pi}{6}\right)$$

So the normal form is **$x\cos 210^\circ + y\sin 210^\circ = 3$**, with **$p = 3$** and **$\alpha = 210^\circ$**.

</details>

**Question 3:** A line through $A(1, 2)$ makes an angle of $60^\circ$ with the positive $x$-axis. Find the coordinates of the two points on this line at a distance of $4$ units from $A$.

<details>
<summary>Show Answer & Explanation</summary>

Using the parametric form with $(h, k) = (1, 2)$ and $\theta = 60^\circ$, any point at distance $|r| = 4$ from $A$ corresponds to $r = \pm 4$:

$$(x, y) = (1 + r\cos 60^\circ,\ 2 + r\sin 60^\circ) = \left(1 + \frac{r}{2},\ 2 + \frac{\sqrt{3}\,r}{2}\right)$$

- For $r = +4$: $\left(1 + 2,\ 2 + 2\sqrt{3}\right) = (3,\ 2 + 2\sqrt{3})$.
- For $r = -4$: $\left(1 - 2,\ 2 - 2\sqrt{3}\right) = (-1,\ 2 - 2\sqrt{3})$.

The two points are **$(3,\ 2 + 2\sqrt{3})$** and **$(-1,\ 2 - 2\sqrt{3})$**.

</details>

