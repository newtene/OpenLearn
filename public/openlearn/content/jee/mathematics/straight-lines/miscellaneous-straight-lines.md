# Miscellaneous Straight Lines Problems

## Introduction

In JEE Mathematics, the toughest straight-line questions rarely test a single formula in isolation. Instead, they combine two or three ideas such as a family of lines with a midpoint locus, normal form with trigonometric simplification, or section formula with triangle area ratios into one multi-step problem. Think of this like solving a puzzle where you first translate the geometry into algebra (coordinates, slopes, or parameters), then simplify, and finally check whether any geometric constraints rule out an extraneous algebraic solution.

Before diving in, make sure you are comfortable with these prerequisites:
- **Intercept form** of a line: $\frac{x}{a} + \frac{y}{b} = 1$, where $a$ and $b$ are the $x$- and $y$-intercepts.
- **Normal form** of a line: $x\cos\theta + y\sin\theta = p$, where $p > 0$ is the perpendicular distance from the origin.
- **Family of lines**: $P + \lambda Q = 0$, representing lines through the intersection of $P = 0$ and $Q = 0$.
- **Locus method**, **section formula**, **triangle area**, and the **incentre formula**.

---

## 1. Family of Lines, Intercept Reciprocals, and Midpoint Loci

When a variable line always passes through the intersection of two fixed lines

![Three concurrent straight lines intersecting at a single point in the Cartesian plane](assets/concurrent-lines.webp)
*Figure: A family of lines passing through a common point of intersection.*

$$
P \equiv a_1 x + b_1 y + c_1 = 0 \quad \text{and} \quad Q \equiv a_2 x + b_2 y + c_2 = 0,
$$

you do **not** need to solve for the intersection point first. Instead, write the family of lines directly as:

$$
P + kQ = 0 \quad \text{or} \quad (a_1 x + b_1 y + c_1) + k(a_2 x + b_2 y + c_2) = 0,
$$

where $k$ is a real parameter (note that $k \in \mathbb{R}$ covers every line through the intersection except $Q = 0$ itself).

To find the intercepts on the coordinate axes, rearrange the equation into the intercept form $\frac{x}{A} + \frac{y}{B} = 1$:
- The $x$-intercept is $A$, so the line meets the $x$-axis at $(A, 0)$.
- The $y$-intercept is $B$, so the line meets the $y$-axis at $(0, B)$.
- The sum of the reciprocals of the intercepts is $\frac{1}{A} + \frac{1}{B}$, which is simply the sum of the coefficients of $x$ and $y$ once the constant term is normalized to $1$.

To find the **locus** of a moving point (such as the midpoint of $AB$):
1. Assign coordinates $(h, k_{\text{coord}})$ or $(x_1, y_1)$ to the moving point.
2. Express those coordinates in terms of the family parameter $k$.
3. Eliminate the parameter $k$.
4. Replace $(x_1, y_1)$ with $(x, y)$ to get the locus equation.

### Example 1: Constant Sum of Intercept Reciprocals

Prove that the sum of the reciprocals of the intercepts made on the coordinate axes by any line not passing through the origin and passing through the point of intersection of the lines $2x + 3y = 6$ and $3x + 2y = 6$ is constant.

**Idea / Strategy:** Write the family of lines through the intersection using a parameter $k$, convert to intercept form $\frac{x}{A} + \frac{y}{B} = 1$, and add $\frac{1}{A} + \frac{1}{B}$ while checking which value of $k$ makes the line pass through the origin.

**Step 1: Write the family of lines.**
Any line through the intersection of $2x + 3y - 6 = 0$ and $3x + 2y - 6 = 0$ has the equation:

$$
2x + 3y - 6 + k(3x + 2y - 6) = 0
$$

Group the $x$, $y$, and constant terms:

$$
(2 + 3k)x + (3 + 2k)y - 6(k + 1) = 0
$$

**Step 2: Check the origin condition.**
If $k = -1$, the constant term $-6(k + 1)$ vanishes and the equation becomes:

$$
-x + y = 0 \implies x = y
$$

This line passes through the origin $(0, 0)$, so it is excluded by the problem statement. Thus, $k \neq -1$.

**Step 3: Convert to intercept form.**
Since $k \neq -1$, we can divide by $6(k + 1)$:

$$
\frac{x}{\frac{6(k + 1)}{2 + 3k}} + \frac{y}{\frac{6(k + 1)}{3 + 2k}} = 1
$$

Here, the $x$-intercept is $A = \frac{6(k + 1)}{2 + 3k}$ and the $y$-intercept is $B = \frac{6(k + 1)}{3 + 2k}$ (assuming $2 + 3k \neq 0$ and $3 + 2k \neq 0$ so both intercepts exist).

**Step 4: Compute the sum of reciprocals.**

$$
\frac{1}{A} + \frac{1}{B} = \frac{2 + 3k}{6(k + 1)} + \frac{3 + 2k}{6(k + 1)} = \frac{5 + 5k}{6(k + 1)} = \frac{5(k + 1)}{6(k + 1)} = \frac{5}{6}
$$

Since $k \neq -1$, the factor $(k + 1)$ cancels cleanly, proving that the sum of the reciprocals of the intercepts is always the constant $\frac{5}{6}$.

### Example 2: Locus of the Midpoint of Coordinate Intercepts

A variable straight line drawn through the point of intersection of the lines $\frac{x}{a} + \frac{y}{b} = 1$ and $\frac{x}{b} + \frac{y}{a} = 1$ meets the coordinate axes at $A$ and $B$. Show that the locus of the midpoint of $AB$ is the curve $2xy(a + b) = ab(x + y)$.

**Idea / Strategy:** Express the variable line as $P + kQ = 0$, find the intercepts $A$ and $B$ in terms of $k$, write the midpoint $P(x_1, y_1)$, and eliminate $k$ by taking reciprocals $\frac{1}{x_1}$ and $\frac{1}{y_1}$.

**Step 1: Write the variable line.**

$$
\left(\frac{x}{a} + \frac{y}{b} - 1\right) + k\left(\frac{x}{b} + \frac{y}{a} - 1\right) = 0
$$

Combine like terms:

$$
\left(\frac{1}{a} + \frac{k}{b}\right)x + \left(\frac{1}{b} + \frac{k}{a}\right)y = 1 + k
$$

Multiply through by $ab$:

$$
(ak + b)x + (bk + a)y = ab(1 + k)
$$

**Step 2: Find the axis intercepts $A$ and $B$.**
For the line to meet both axes at distinct points $A$ and $B$, we require $k \neq -1$, $ak + b \neq 0$, and $bk + a \neq 0$. Setting $y = 0$ and $x = 0$ respectively gives:

$$
A = \left(\frac{ab(1 + k)}{ak + b},\; 0\right), \qquad B = \left(0,\; \frac{ab(1 + k)}{bk + a}\right)
$$

**Step 3: Express the midpoint $P(x_1, y_1)$ in terms of $k$.**

$$
x_1 = \frac{ab(1 + k)}{2(ak + b)}, \qquad y_1 = \frac{ab(1 + k)}{2(bk + a)}
$$

**Step 4: Eliminate $k$ by taking reciprocals.**
Invert both expressions:

$$
\frac{1}{x_1} = \frac{2(ak + b)}{ab(1 + k)}, \qquad \frac{1}{y_1} = \frac{2(bk + a)}{ab(1 + k)}
$$

Add them together:

$$
\frac{1}{x_1} + \frac{1}{y_1} = \frac{2(ak + b + bk + a)}{ab(1 + k)} = \frac{2(a + b)(1 + k)}{ab(1 + k)} = \frac{2(a + b)}{ab}
$$

Since $\frac{1}{x_1} + \frac{1}{y_1} = \frac{x_1 + y_1}{x_1 y_1}$, we get:

$$
\frac{x_1 + y_1}{x_1 y_1} = \frac{2(a + b)}{ab} \implies 2x_1 y_1(a + b) = ab(x_1 + y_1)
$$

Replacing $(x_1, y_1)$ with $(x, y)$, the required locus is:

$$
2xy(a + b) = ab(x + y)
$$

---

## 2. Iterative Perpendicular Projections onto Lines

When a point is projected perpendicularly back and forth between two fixed lines through the origin, each step scales the distance from the origin by a fixed trigonometric factor (because all the right triangles formed are similar). Writing the Pythagorean theorem on two consecutive right triangles gives a simple recurrence relation $p_n = r \cdot p_{n-1}$, turning a geometric chain into a geometric progression.

### Example 3: Repeated Perpendicular Feet on Axes and Line $y = x$

The line $x + y = 1$ meets the $x$-axis at $A$ and the $y$-axis at $B$. $P$ is the midpoint of $AB$. $P_1$ is the foot of the perpendicular from $P$ to $OA$; $M_1$ is the foot of the perpendicular from $P_1$ to $OP$; $P_2$ is the foot of the perpendicular from $M_1$ to $OA$; $M_2$ is the foot of the perpendicular from $P_2$ to $OP$; and so on. If $P_n$ denotes the $n$-th foot of the perpendicular on $OA$ from $M_{n-1}$, find $OP_n$.

**Idea / Strategy:** Find the coordinates of $P$ and the equation of $OP$, set $p_n = OP_n$, and relate $p_n$ to $p_{n-1}$ using the right-angled triangles $\triangle OM_{n-1}P_n$ and $\triangle OP_{n-1}M_{n-1}$.

**Step 1: Find the initial points and the line $OP$.**
The line $x + y = 1$ meets the $x$-axis at $A(1, 0)$ and the $y$-axis at $B(0, 1)$.
Since $P$ is the midpoint of $AB$:

$$
P = \left(\frac{1 + 0}{2}, \frac{0 + 1}{2}\right) = \left(\frac{1}{2}, \frac{1}{2}\right)
$$

Since $P_1$ is the foot of the perpendicular from $P$ to $OA$ (the $x$-axis), $P_1 = \left(\frac{1}{2}, 0\right)$, so:

$$
p_1 = OP_1 = \frac{1}{2} \quad \text{and} \quad P_1 P = \frac{1}{2}
$$

Also, the line $OP$ joins $(0, 0)$ and $\left(\frac{1}{2}, \frac{1}{2}\right)$, so its equation is $y = x$, which makes a $45^\circ$ angle with $OA$.

**Step 2: Relate $OM_{n-1}$ to $p_n = OP_n$.**
Because $M_{n-1}$ lies on $OP$ ($y = x$) and $P_n$ is the foot of the perpendicular from $M_{n-1}$ to $OA$, $\triangle OM_{n-1}P_n$ is an isosceles right-angled triangle with $\angle M_{n-1}OP_n = 45^\circ$ and $\angle OP_n M_{n-1} = 90^\circ$. Therefore, $P_n M_{n-1} = OP_n = p_n$, and:

$$
OM_{n-1}^2 = OP_n^2 + P_n M_{n-1}^2 = 2p_n^2
$$

**Step 3: Relate $p_{n-1} = OP_{n-1}$ to $p_n$.**
Similarly, $M_{n-1}$ is the foot of the perpendicular from $P_{n-1}$ to $OP$, so $\triangle OP_{n-1}M_{n-1}$ is also an isosceles right-angled triangle with $\angle OM_{n-1}P_{n-1} = 90^\circ$ and $\angle P_{n-1}OM_{n-1} = 45^\circ$. Hence $OM_{n-1} = P_{n-1}M_{n-1} = \frac{1}{\sqrt{2}} p_{n-1}$, so $P_{n-1}M_{n-1}^2 = \frac{1}{2}p_{n-1}^2$.

Applying the Pythagorean theorem to $\triangle OP_{n-1}M_{n-1}$:

$$
OP_{n-1}^2 = OM_{n-1}^2 + P_{n-1}M_{n-1}^2
$$

Substitute $OP_{n-1} = p_{n-1}$, $OM_{n-1}^2 = 2p_n^2$, and $P_{n-1}M_{n-1}^2 = \frac{1}{2}p_{n-1}^2$:

$$
p_{n-1}^2 = 2p_n^2 + \frac{1}{2}p_{n-1}^2
$$

$$
\frac{1}{2}p_{n-1}^2 = 2p_n^2 \implies p_n^2 = \frac{1}{4}p_{n-1}^2 \implies p_n = \frac{1}{2}p_{n-1}
$$

**Step 4: Find the general term $OP_n$.**
Since $p_n = \frac{1}{2}p_{n-1}$ for every $n \ge 2$ and $p_1 = \frac{1}{2}$:

$$
OP_n = p_n = \frac{1}{2}p_{n-1} = \frac{1}{2^2}p_{n-2} = \dots = \frac{1}{2^{n-1}}p_1 = \frac{1}{2^n}
$$

---

## 3. Triangle Area Ratios and Section Formula Synthesis

When a point $N$ divides a segment $AB$ in the ratio $\lambda : 1$ ($\frac{AN}{BN} = \lambda$), the section formula gives $N$'s coordinates directly in terms of $\lambda$:

$$
N = \left(\frac{\lambda x_B + x_A}{\lambda + 1},\; \frac{\lambda y_B + y_A}{\lambda + 1}\right).
$$

If another point $M$ is constrained by perpendicularity ($MN \perp AB$) and lies on a coordinate axis, we can express $M$'s coordinates in terms of $\lambda$ as well, compute the triangle area in terms of $\lambda$, and solve the resulting quadratic. **Always check** whether all algebraic solutions keep $M$ and $N$ inside the required segments!

### Example 4: Inscribed Right-Angled Triangle with Given Area Ratio

The line $x + y = a$ meets the $x$-axis at $A$ and the $y$-axis at $B$. A triangle $AMN$ is inscribed in $\triangle OAB$ ($O$ being the origin) with a right angle at $N$. $M$ and $N$ lie respectively on $OB$ and $AB$. If the area of $\triangle AMN$ is $\frac{3}{8}$ of the area of $\triangle OAB$, find $\frac{AN}{BN}$.

**Idea / Strategy:** Let $\frac{AN}{BN} = \lambda > 0$. Find $N$ by the section formula, write the equation of $MN \perp AB$ to locate $M$ on $OB$, compute $\text{Area}(\triangle AMN)$ in terms of $\lambda$ and $a$, and equate it to $\frac{3}{8}\text{Area}(\triangle OAB)$.

**Step 1: Find $A$, $B$, and $N$ in terms of $\lambda$.**
The line $x + y = a$ meets the axes at $A(a, 0)$ and $B(0, a)$ (taking $a > 0$, or symmetrically $a \neq 0$).
Since $N$ divides $AB$ in the ratio $AN : BN = \lambda : 1$:

$$
N = \left(\frac{\lambda(0) + 1(a)}{1 + \lambda},\; \frac{\lambda(a) + 1(0)}{1 + \lambda}\right) = \left(\frac{a}{1 + \lambda},\; \frac{a\lambda}{1 + \lambda}\right)
$$

**Step 2: Find the equation of $MN$ and the coordinates of $M$.**
The line $AB$ has equation $x + y = a$ (slope $-1$). Since $MN \perp AB$, the slope of $MN$ is $1$. Using point-slope form through $N$:

$$
y - \frac{a\lambda}{1 + \lambda} = 1\left(x - \frac{a}{1 + \lambda}\right)
$$

$$
x - y = \frac{1 - \lambda}{1 + \lambda}a
$$

Since $M$ lies on $OB$ (the $y$-axis, $x = 0$), substitute $x = 0$:

$$
-y = \frac{1 - \lambda}{1 + \lambda}a \implies y = \frac{\lambda - 1}{\lambda + 1}a
$$

So $M = \left(0,\; \frac{\lambda - 1}{\lambda + 1}a\right)$.

**Step 3: Compute the area of $\triangle AMN$ and equate to $\frac{3}{8}\text{Area}(\triangle OAB)$.**
The area of $\triangle OAB$ is $\frac{1}{2}a^2$.
For $\triangle AMN$, which is right-angled at $N$, we can use the vertex determinant formula with $A(a, 0)$, $M\left(0, \frac{\lambda - 1}{\lambda + 1}a\right)$, and $N\left(\frac{a}{1 + \lambda}, \frac{a\lambda}{1 + \lambda}\right)$:

$$
\text{Area}(\triangle AMN) = \frac{1}{2}\left| a\left(\frac{\lambda - 1}{\lambda + 1}a - \frac{a\lambda}{1 + \lambda}\right) + 0 + \frac{a}{1 + \lambda}\left(0 - \frac{\lambda - 1}{\lambda + 1}a\right) \right|
$$

Simplify inside the absolute value:

$$
\frac{1}{2}\left| \frac{-a^2}{1 + \lambda} - \frac{(\lambda - 1)a^2}{(1 + \lambda)^2} \right| = \frac{1}{2}\left| \frac{-a^2(1 + \lambda) - (\lambda - 1)a^2}{(1 + \lambda)^2} \right| = \frac{1}{2} \cdot \frac{2\lambda a^2}{(1 + \lambda)^2} = \frac{\lambda a^2}{(1 + \lambda)^2}
$$

Equate this to $\frac{3}{8}\text{Area}(\triangle OAB) = \frac{3}{8} \cdot \frac{1}{2}a^2$:

$$
\frac{\lambda a^2}{(1 + \lambda)^2} = \frac{3}{8} \cdot \frac{a^2}{2}
$$

Cancel $a^2$ and cross-multiply:

$$
16\lambda = 3(1 + \lambda)^2 \implies 3\lambda^2 - 10\lambda + 3 = 0
$$

Factor the quadratic:

$$
(3\lambda - 1)(\lambda - 3) = 0 \implies \lambda = 3 \quad \text{or} \quad \lambda = \frac{1}{3}
$$

**Step 4: Domain check on segment $OB$.**
Since $M$ must lie on the segment $OB$, its $y$-coordinate $\frac{\lambda - 1}{\lambda + 1}a$ must lie between $0$ and $a$, which requires $\lambda - 1 \ge 0 \implies \lambda \ge 1$.
- For $\lambda = \frac{1}{3}$, $\frac{\lambda - 1}{\lambda + 1}a = -\frac{1}{2}a$, so $M$ lies **outside** the segment $OB$ (on the negative $y$-axis).
- For $\lambda = 3$, $\frac{\lambda - 1}{\lambda + 1}a = \frac{1}{2}a$, so $M$ lies on segment $OB$.

Therefore, the required value is $\frac{AN}{BN} = 3$.

---

## 4. Normal Form Geometry and Axis Parallels

In the **normal form** of a straight line,

![Diagram showing a straight line in normal form with perpendicular distance p from the origin and angle theta](assets/line-normal-form.webp)
*Figure: Normal form of a straight line defined by its perpendicular distance from the origin and normal angle.*

$$
x\cos\theta + y\sin\theta = p \qquad (p > 0),
$$

the normal from the origin $O(0, 0)$ to the line has length $p$ and makes an angle $\theta$ with the positive $x$-axis.
- The slope of the normal through the origin is $\tan\theta$, so the equation of the perpendicular from the origin to the line is:
  

$$
x\sin\theta - y\cos\theta = 0
$$

- Assuming $\sin(2\theta) \neq 0$ (so the line is not parallel to either axis), the line meets the coordinate axes at:
  

$$
A\left(\frac{p}{\cos\theta}, 0\right) \quad \text{and} \quad B\left(0, \frac{p}{\sin\theta}\right).
$$

### Example 5: Segment Cut Out on the Normal by Axis Parallels

The line $x\cos\theta + y\sin\theta = p$ meets the axes of coordinates at $A$ and $B$ respectively. Through $A$ and $B$, lines are drawn parallel to the axes so as to meet the perpendicular drawn from the origin to the given line at $P$ and $Q$ respectively. Show that:

$$
|PQ| = \frac{4p|\cos(2\theta)|}{\sin^2(2\theta)}.
$$

**Idea / Strategy:** Find the intercepts $A$ and $B$, write the axis-parallel lines through $A$ and $B$, intersect them with the normal through the origin ($x\sin\theta - y\cos\theta = 0$) to get $P$ and $Q$, and simplify $PQ^2$ using $\sin(2\theta) = 2\sin\theta\cos\theta$ and $\cos(2\theta) = \cos^2\theta - \sin^2\theta$.

**Step 1: Find $A$, $B$, and the axis-parallel lines.**
Setting $y = 0$ and $x = 0$ in $x\cos\theta + y\sin\theta = p$ gives:

$$
A\left(\frac{p}{\cos\theta},\; 0\right), \qquad B\left(0,\; \frac{p}{\sin\theta}\right)
$$

(Here $\cos\theta \neq 0$ and $\sin\theta \neq 0$, i.e., $\sin(2\theta) \neq 0$.)
The line through $A$ parallel to the $y$-axis is $x = \frac{p}{\cos\theta}$, and the line through $B$ parallel to the $x$-axis is $y = \frac{p}{\sin\theta}$.

**Step 2: Find the coordinates of $P$ and $Q$.**
The perpendicular from the origin $O(0, 0)$ to $x\cos\theta + y\sin\theta = p$ has equation:

$$
x\sin\theta - y\cos\theta = 0
$$

- Intersecting $x = \frac{p}{\cos\theta}$ with $x\sin\theta - y\cos\theta = 0$:

$$
y = x\frac{\sin\theta}{\cos\theta} = \frac{p\sin\theta}{\cos^2\theta} \implies P = \left(\frac{p}{\cos\theta},\; \frac{p\sin\theta}{\cos^2\theta}\right)
$$

- Intersecting $y = \frac{p}{\sin\theta}$ with $x\sin\theta - y\cos\theta = 0$:

$$
x = y\frac{\cos\theta}{\sin\theta} = \frac{p\cos\theta}{\sin^2\theta} \implies Q = \left(\frac{p\cos\theta}{\sin^2\theta},\; \frac{p}{\sin\theta}\right)
$$

**Step 3: Compute $PQ^2$ using the distance formula.**

$$
PQ^2 = \left(\frac{p}{\cos\theta} - \frac{p\cos\theta}{\sin^2\theta}\right)^2 + \left(\frac{p\sin\theta}{\cos^2\theta} - \frac{p}{\sin\theta}\right)^2
$$

Factor each difference over a common denominator:

$$
PQ^2 = p^2\left(\frac{\sin^2\theta - \cos^2\theta}{\cos\theta\sin^2\theta}\right)^2 + p^2\left(\frac{\sin^2\theta - \cos^2\theta}{\cos^2\theta\sin\theta}\right)^2
$$

Since $\sin^2\theta - \cos^2\theta = -\cos(2\theta)$, its square is $\cos^2(2\theta)$:

$$
PQ^2 = p^2\cos^2(2\theta)\left(\frac{1}{\cos^2\theta\sin^4\theta} + \frac{1}{\cos^4\theta\sin^2\theta}\right)
$$

Combine the fractions inside the parentheses:

$$
PQ^2 = p^2\cos^2(2\theta)\left(\frac{\cos^2\theta + \sin^2\theta}{\cos^4\theta\sin^4\theta}\right) = \frac{p^2\cos^2(2\theta)}{(\sin\theta\cos\theta)^4}
$$

Using $\sin\theta\cos\theta = \frac{\sin(2\theta)}{2}$, we have $(\sin\theta\cos\theta)^4 = \frac{\sin^4(2\theta)}{16}$:

$$
PQ^2 = \frac{16p^2\cos^2(2\theta)}{\sin^4(2\theta)}
$$

Taking the square root gives:

$$
|PQ| = \frac{4p|\cos(2\theta)|}{\sin^2(2\theta)}
$$

---

## 5. Finding the Incentre from Side Equations

The **incentre** $I$ of $\triangle ABC$ is the intersection of the internal angle bisectors and the centre of the inscribed circle. If the vertices are $A(x_1, y_1)$, $B(x_2, y_2)$, $C(x_3, y_3)$ and the opposite side lengths are $a = BC$, $b = CA$, $c = AB$, then:
$$I = \left(\frac{ax_1 + bx_2 + cx_3}{a + b + c},\; \frac{ay_1 + by_2 + cy_3}{a + b + c}\right).$$
When the triangle is specified by the **equations of its three sides**, solve the equations pairwise to find $A$, $B$, and $C$, calculate $a, b, c$ with the distance formula, and substitute into the incentre formula.

### Example 6: Incentre of a Triangle Given by Three Lines

Find the incentre of the triangle whose sides are $x + y = 1$, $x - y + 1 = 0$, and $7x - y = 6$.

**Idea / Strategy:** Label the three lines as $AB$, $BC$, and $CA$, solve them pairwise to get vertices $A$, $B$, $C$, compute the side lengths $a, b, c$ (and simplify their ratio if possible), and apply the incentre formula.

**Step 1: Find the vertices $A$, $B$, and $C$.**
Let the sides of $\triangle ABC$ be:
- $AB$: $x + y - 1 = 0$
- $BC$: $7x - y - 6 = 0$
- $CA$: $x - y + 1 = 0$

Solve pairwise:
- **Vertex $A$ ($AB \cap CA$):** Add $x + y = 1$ and $x - y = -1$ to get $2x = 0 \implies x = 0$, $y = 1$. Thus $A = (0, 1)$.
- **Vertex $B$ ($AB \cap BC$):** Add $x + y = 1$ and $7x - y = 6$ to get $8x = 7 \implies x = \frac{7}{8}$, $y = 1 - \frac{7}{8} = \frac{1}{8}$. Thus $B = \left(\frac{7}{8}, \frac{1}{8}\right)$.
- **Vertex $C$ ($BC \cap CA$):** Subtract $x - y = -1$ from $7x - y = 6$ to get $6x = 7 \implies x = \frac{7}{6}$, $y = \frac{7}{6} + 1 = \frac{13}{6}$. Thus $C = \left(\frac{7}{6}, \frac{13}{6}\right)$.

**Step 2: Calculate the side lengths $a$, $b$, and $c$.**

$$a = BC = \sqrt{\left(\frac{7}{6} - \frac{7}{8}\right)^2 + \left(\frac{13}{6} - \frac{1}{8}\right)^2} = \sqrt{\left(\frac{7}{24}\right)^2 + \left(\frac{49}{24}\right)^2} = \frac{7}{24}\sqrt{1 + 49} = \frac{35\sqrt{2}}{24}$$

$$b = CA = \sqrt{\left(\frac{7}{6} - 0\right)^2 + \left(\frac{13}{6} - 1\right)^2} = \sqrt{\left(\frac{7}{6}\right)^2 + \left(\frac{7}{6}\right)^2} = \frac{7\sqrt{2}}{6} = \frac{28\sqrt{2}}{24}$$

$$c = AB = \sqrt{\left(\frac{7}{8} - 0\right)^2 + \left(\frac{1}{8} - 1\right)^2} = \sqrt{\left(\frac{7}{8}\right)^2 + \left(-\frac{7}{8}\right)^2} = \frac{7\sqrt{2}}{8} = \frac{21\sqrt{2}}{24}$$

Notice the clean ratio $a : b : c = 35 : 28 : 21 = 5 : 4 : 3$ (a $3$-$4$-$5$ right triangle, with right angle at $A$).

**Step 3: Apply the incentre formula.**
Since $a, b, c$ appear homogeneously in both numerator and denominator, we can use the ratio $5 : 4 : 3$ directly:

$$x_I = \frac{5(0) + 4\left(\frac{7}{8}\right) + 3\left(\frac{7}{6}\right)}{5 + 4 + 3} = \frac{0 + \frac{7}{2} + \frac{7}{2}}{12} = \frac{7}{12}$$

$$y_I = \frac{5(1) + 4\left(\frac{1}{8}\right) + 3\left(\frac{13}{6}\right)}{5 + 4 + 3} = \frac{5 + \frac{1}{2} + \frac{13}{2}}{12} = \frac{12}{12} = 1$$

Hence, the incentre of the triangle is $I\left(\frac{7}{12}, 1\right)$.

---

## Quick Formula Summary

| Concept | Formula | Condition / Domain |
| :--- | :--- | :--- |
| Family of lines through $P=0, Q=0$ | $P + kQ = 0$ | $k \in \mathbb{R}$; excludes $Q = 0$ |
| Intercept form | $\frac{x}{A} + \frac{y}{B} = 1$ | Line does not pass through origin ($A, B \neq 0$) |
| Normal form | $x\cos\theta + y\sin\theta = p$ | $p > 0$ is distance from origin |
| Normal through origin | $x\sin\theta - y\cos\theta = 0$ | Perpendicular to $x\cos\theta + y\sin\theta = p$ |
| Section formula ($\lambda : 1$) | $\left(\frac{\lambda x_2 + x_1}{\lambda + 1}, \frac{\lambda y_2 + y_1}{\lambda + 1}\right)$ | $\lambda \neq -1$; $\lambda > 0$ for internal division |
| Incentre of $\triangle ABC$ | $\left(\frac{ax_1 + bx_2 + cx_3}{a + b + c}, \frac{ay_1 + by_2 + cy_3}{a + b + c}\right)$ | $a = BC, b = CA, c = AB$ |

---

## Common Mistakes and JEE Traps

| Trap | Wrong Approach | Right Approach |
| :--- | :--- | :--- |
| Dividing by zero in intercept form | Converting $P + kQ = 0$ to $\frac{x}{A} + \frac{y}{B} = 1$ for all $k \in \mathbb{R}$ | Check if any $k$ makes the constant term $0$ (line through origin) or an axis coefficient $0$ |
| Extraneous ratio in segment problems | Accepting both $\lambda = 3$ and $\lambda = \frac{1}{3}$ from the area quadratic | Verify that all constructed points lie on the specified **segments** (e.g., $M$ on $OB$ requires $\lambda \ge 1$) |
| Missing absolute value in distance | Writing $\sqrt{\cos^2(2\theta)} = \cos(2\theta)$ | Always write $\sqrt{\cos^2(2\theta)} = \|\cos(2\theta)\|$ since $\cos(2\theta)$ can be negative |

---

## Quick Check (Try It Yourself)

1. A line passes through the intersection of $x + 2y = 4$ and $2x + y = 4$ and does not pass through the origin. What is the constant value of $\frac{1}{A} + \frac{1}{B}$, where $A$ and $B$ are its $x$- and $y$-intercepts?

<details>
<summary>Show Answer & Explanation</summary>

Write the family of lines as $(x + 2y - 4) + k(2x + y - 4) = 0$, which simplifies to:

$$(1 + 2k)x + (2 + k)y = 4(1 + k)$$

For $k \neq -1$, dividing by $4(1 + k)$ gives $\frac{1}{A} = \frac{1 + 2k}{4(1 + k)}$ and $\frac{1}{B} = \frac{2 + k}{4(1 + k)}$. Adding them:

$$\frac{1}{A} + \frac{1}{B} = \frac{3 + 3k}{4(1 + k)} = \frac{3}{4}$$

</details>

2. In Example 3 ($x + y = 1$, $P$ midpoint of $AB$, repeated perpendicular feet $P_n$ on $OA$ and $M_n$ on $OP$), what is the distance $OM_3$?

<details>
<summary>Show Answer & Explanation</summary>

From Example 3, $OP_n = \frac{1}{2^n}$, so $OP_3 = \frac{1}{8}$. Since $\triangle OP_3 M_3$ is an isosceles right-angled triangle with hypotenuse $OP_3$:

$$OM_3 = \frac{OP_3}{\sqrt{2}} = \frac{1}{8\sqrt{2}}$$

</details>

3. What are the $x$- and $y$-intercepts of the normal-form line $x\cos\theta + y\sin\theta = p$ when $\theta = 30^\circ$ and $p = 6$?

<details>
<summary>Show Answer & Explanation</summary>

The $x$-intercept is $\frac{p}{\cos 30^\circ} = \frac{6}{\sqrt{3}/2} = 4\sqrt{3}$ and the $y$-intercept is $\frac{p}{\sin 30^\circ} = \frac{6}{1/2} = 12$.

</details>

